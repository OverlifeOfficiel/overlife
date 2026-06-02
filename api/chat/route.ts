import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET: récupérer les messages d'un live (polling avec cursor)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const liveId = searchParams.get('liveId')
  const after = searchParams.get('after') // ISO timestamp pour ne charger que les nouveaux

  if (!liveId) return NextResponse.json({ error: 'liveId manquant' }, { status: 400 })

  const messages = await prisma.chatMessage.findMany({
    where: {
      liveId,
      ...(after ? { createdAt: { gt: new Date(after) } } : {}),
    },
    include: {
      user: { select: { username: true, avatar: true } },
    },
    orderBy: { createdAt: 'asc' },
    take: 50,
  })

  return NextResponse.json(messages)
}

// POST: envoyer un message
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 })

  const { liveId, content, type = 'text' } = await req.json()
  if (!liveId || !content?.trim()) {
    return NextResponse.json({ error: 'Données manquantes' }, { status: 400 })
  }

  const live = await prisma.live.findUnique({ where: { id: liveId } })
  if (!live || live.status === 'ENDED') {
    return NextResponse.json({ error: 'Live terminé' }, { status: 400 })
  }

  const message = await prisma.chatMessage.create({
    data: {
      liveId,
      userId: session.user.id,
      content: content.trim().slice(0, 200),
      type,
    },
    include: {
      user: { select: { username: true, avatar: true } },
    },
  })

  return NextResponse.json(message)
}
