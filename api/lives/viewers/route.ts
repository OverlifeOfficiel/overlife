import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// POST: rejoindre ou quitter un live (action: "join" | "leave")
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  const { liveId, action } = await req.json()

  if (!liveId || !['join', 'leave'].includes(action)) {
    return NextResponse.json({ error: 'Paramètres invalides' }, { status: 400 })
  }

  const live = await prisma.live.findUnique({ where: { id: liveId } })
  if (!live) return NextResponse.json({ error: 'Live introuvable' }, { status: 404 })

  const updated = await prisma.live.update({
    where: { id: liveId },
    data: {
      viewerCount: {
        increment: action === 'join' ? 1 : -1,
      },
    },
  })

  // Message de bienvenue dans le chat si connecté et action join
  if (action === 'join' && session) {
    await prisma.chatMessage.create({
      data: {
        liveId,
        userId: session.user.id,
        content: `${session.user.username} a rejoint le live 👋`,
        type: 'join',
      },
    }).catch(() => {}) // silencieux si erreur
  }

  return NextResponse.json({ viewerCount: Math.max(0, updated.viewerCount) })
}
