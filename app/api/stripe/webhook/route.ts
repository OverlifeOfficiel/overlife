import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import Stripe from 'stripe'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    console.error('Webhook error:', err)
    return NextResponse.json({ error: 'Webhook invalide' }, { status: 400 })
  }

  // Paiement d'achat de jetons confirmé
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const { userId, tokens } = session.metadata!

    const tokensCount = parseInt(tokens)

    await prisma.$transaction([
      // Créditer le wallet
      prisma.wallet.update({
        where: { userId },
        data: { tokens: { increment: tokensCount } },
      }),
      // Enregistrer la transaction
      prisma.transaction.create({
        data: {
          userId,
          type: 'PURCHASE',
          amount: tokensCount,
          eurAmount: (session.amount_total || 0) / 100,
          description: `Achat de ${tokensCount} jetons`,
          stripeId: session.payment_intent as string,
        },
      }),
    ])
  }

  return NextResponse.json({ received: true })
}
