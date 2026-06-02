import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getGift } from '@/lib/gifts'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 })

  const { liveId, giftId, quantity = 1 } = await req.json()

  const gift = getGift(giftId)
  if (!gift) return NextResponse.json({ error: 'Cadeau invalide' }, { status: 400 })

  const live = await prisma.live.findUnique({
    where: { id: liveId },
    include: { host: true },
  })
  if (!live || live.status !== 'LIVE') {
    return NextResponse.json({ error: 'Live introuvable ou terminé' }, { status: 400 })
  }

  // Empêcher d'envoyer à soi-même
  if (live.hostId === session.user.id) {
    return NextResponse.json({ error: 'Vous ne pouvez pas vous envoyer des cadeaux' }, { status: 400 })
  }

  const totalCost = gift.cost * quantity

  // Vérifier le solde
  const wallet = await prisma.wallet.findUnique({ where: { userId: session.user.id } })
  if (!wallet || wallet.tokens < totalCost) {
    return NextResponse.json({ error: 'Solde de jetons insuffisant' }, { status: 400 })
  }

  // Transaction atomique : débit expéditeur + crédit créateur + enregistrement
  await prisma.$transaction([
    // Débiter l'expéditeur
    prisma.wallet.update({
      where: { userId: session.user.id },
      data: { tokens: { decrement: totalCost } },
    }),
    // Créditer le créateur (earnings)
    prisma.wallet.update({
      where: { userId: live.hostId },
      data: { earnings: { increment: totalCost } },
    }),
    // Enregistrer le cadeau
    prisma.gift.create({
      data: {
        liveId,
        senderId: session.user.id,
        receiverId: live.hostId,
        giftType: giftId,
        tokenCost: gift.cost,
        quantity,
      },
    }),
    // Mettre à jour le total du live
    prisma.live.update({
      where: { id: liveId },
      data: { totalGifts: { increment: totalCost } },
    }),
    // Transactions
    prisma.transaction.create({
      data: {
        userId: session.user.id,
        type: 'GIFT_SENT',
        amount: -totalCost,
        description: `${quantity}x ${gift.label} → ${live.host.username}`,
      },
    }),
    prisma.transaction.create({
      data: {
        userId: live.hostId,
        type: 'GIFT_RECEIVED',
        amount: totalCost,
        description: `${quantity}x ${gift.label} de @${session.user.username}`,
      },
    }),
  ])

  return NextResponse.json({ success: true, cost: totalCost, gift })
}
