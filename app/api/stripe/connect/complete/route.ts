import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'

export async function POST() {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 })

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user?.stripeAccountId) return NextResponse.json({ error: 'Pas de compte Stripe' }, { status: 400 })

  // Vérifier si l'onboarding est complet
  const account = await stripe.accounts.retrieve(user.stripeAccountId)
  const onboarded = account.charges_enabled && account.payouts_enabled

  await prisma.user.update({
    where: { id: user.id },
    data: { stripeOnboarded: onboarded, isCreator: true },
  })

  return NextResponse.json({ onboarded })
}
