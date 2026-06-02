import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { stripe, tokensToEuros } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'

const MIN_TOKENS = 1000 // minimum 1000 jetons = 5€ (à 50%)

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 })

  const { tokensToWithdraw } = await req.json()

  if (!tokensToWithdraw || tokensToWithdraw < MIN_TOKENS) {
    return NextResponse.json(
      { error: `Minimum ${MIN_TOKENS} jetons requis pour un retrait` },
      { status: 400 }
    )
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { wallet: true },
  })

  if (!user?.stripeAccountId || !user.stripeOnboarded) {
    return NextResponse.json(
      { error: 'Compte Stripe non configuré. Complète ton onboarding.' },
      { status: 400 }
    )
  }

  if (!user.wallet || user.wallet.earnings < tokensToWithdraw) {
    return NextResponse.json({ error: 'Solde insuffisant' }, { status: 400 })
  }

  const euroAmount = tokensToEuros(tokensToWithdraw)
  const amountCents = Math.floor(euroAmount * 100)

  if (amountCents < 100) {
    return NextResponse.json({ error: 'Montant trop faible (minimum 1€)' }, { status: 400 })
  }

  // Créer le retrait en BDD d'abord
  const withdrawal = await prisma.withdrawal.create({
    data: {
      userId: user.id,
      tokensUsed: tokensToWithdraw,
      euroAmount,
      status: 'PROCESSING',
    },
  })

  try {
    // Transférer via Stripe Connect
    const transfer = await stripe.transfers.create({
      amount: amountCents,
      currency: 'eur',
      destination: user.stripeAccountId,
      metadata: { withdrawalId: withdrawal.id, userId: user.id },
    })

    // Débiter le wallet et enregistrer
    await prisma.$transaction([
      prisma.wallet.update({
        where: { userId: user.id },
        data: { earnings: { decrement: tokensToWithdraw } },
      }),
      prisma.withdrawal.update({
        where: { id: withdrawal.id },
        data: { status: 'COMPLETED', stripeTransferId: transfer.id, processedAt: new Date() },
      }),
      prisma.transaction.create({
        data: {
          userId: user.id,
          type: 'WITHDRAWAL',
          amount: -tokensToWithdraw,
          eurAmount: euroAmount,
          description: `Retrait de ${euroAmount}€`,
          stripeId: transfer.id,
        },
      }),
    ])

    return NextResponse.json({ success: true, euroAmount, transfer: transfer.id })
  } catch (err: any) {
    await prisma.withdrawal.update({
      where: { id: withdrawal.id },
      data: { status: 'FAILED' },
    })
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
