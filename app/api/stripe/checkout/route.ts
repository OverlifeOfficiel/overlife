import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { stripe, TOKEN_PACKS } from '@/lib/stripe'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 })

  const { packId } = await req.json()
  const pack = TOKEN_PACKS.find((p) => p.id === packId)
  if (!pack) return NextResponse.json({ error: 'Pack invalide' }, { status: 400 })

  const checkout = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'eur',
          product_data: {
            name: pack.label,
            description: `${pack.tokens} jetons pour votre portefeuille`,
          },
          unit_amount: pack.euros * 100, // centimes
        },
        quantity: 1,
      },
    ],
    metadata: {
      userId: session.user.id,
      tokens: pack.tokens.toString(),
      packId: pack.id,
    },
    success_url: `${process.env.NEXTAUTH_URL}/wallet?success=1`,
    cancel_url: `${process.env.NEXTAUTH_URL}/wallet?canceled=1`,
  })

  return NextResponse.json({ url: checkout.url })
}
