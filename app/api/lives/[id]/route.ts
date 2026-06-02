import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET: détail d'un live
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const live = await prisma.live.findUnique({
    where: { id: params.id },
    include: {
      host: { select: { id: true, username: true, name: true, avatar: true } },
      gifts: {
        include: {
          sender: { select: { username: true, avatar: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
      },
    },
  })
  if (!live) return NextResponse.json({ error: 'Live introuvable' }, { status: 404 })
  return NextResponse.json(live)
}

// PATCH: mettre à jour le statut (démarrer / terminer)
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 })

  const { status } = await req.json()
  const live = await prisma.live.findUnique({ where: { id: params.id } })
  if (!live) return NextResponse.json({ error: 'Live introuvable' }, { status: 404 })
  if (live.hostId !== session.user.id)
    return NextResponse.json({ error: 'Non autorisé' }, { status: 403 })

  const updated = await prisma.live.update({
    where: { id: params.id },
    data: {
      status,
      startedAt: status === 'LIVE' ? new Date() : undefined,
      endedAt: status === 'ENDED' ? new Date() : undefined,
    },
  })
  return NextResponse.json(updated)
}
