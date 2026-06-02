import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { generateChannelName } from '@/lib/agora'
import { nanoid } from 'nanoid' // ou utiliser cuid

// GET: liste des lives actifs
export async function GET() {
  const lives = await prisma.live.findMany({
    where: { status: 'LIVE' },
    include: {
      host: {
        select: { id: true, username: true, name: true, avatar: true },
      },
    },
    orderBy: { viewerCount: 'desc' },
  })
  return NextResponse.json(lives)
}

// POST: créer un nouveau live
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 })

  const { title, thumbnail } = await req.json()
  if (!title) return NextResponse.json({ error: 'Titre requis' }, { status: 400 })

  // Terminer les anciens lives de cet hôte
  await prisma.live.updateMany({
    where: { hostId: session.user.id, status: { in: ['PENDING', 'LIVE'] } },
    data: { status: 'ENDED', endedAt: new Date() },
  })

  const id = Math.random().toString(36).substr(2, 9)
  const live = await prisma.live.create({
    data: {
      id,
      hostId: session.user.id,
      title,
      thumbnail,
      agoraChannel: generateChannelName(id),
      status: 'PENDING',
    },
    include: {
      host: { select: { id: true, username: true, name: true, avatar: true } },
    },
  })

  return NextResponse.json(live)
}
