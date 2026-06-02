import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { generateAgoraToken } from '@/lib/agora'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 })

  const { liveId, role } = await req.json()

  const live = await prisma.live.findUnique({ where: { id: liveId } })
  if (!live) return NextResponse.json({ error: 'Live introuvable' }, { status: 404 })

  // Vérifier que si role=host, c'est bien le créateur du live
  if (role === 'host' && live.hostId !== session.user.id) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })
  }

  // uid numérique basé sur hash du userId
  const uid = Math.abs(hashCode(session.user.id)) % 100000

  const token = generateAgoraToken(live.agoraChannel, uid, role)

  return NextResponse.json({
    token,
    channel: live.agoraChannel,
    uid,
    appId: process.env.AGORA_APP_ID,
  })
}

function hashCode(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash
  }
  return hash
}
