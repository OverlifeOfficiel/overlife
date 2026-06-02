import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'

// Crée ou récupère le compte Stripe Connect du créateur
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 })

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user) return NextResponse.json({ error: 'Introuvable' }, { status: 404 })

  let accountId = user.stripeAccountId

  // Créer le compte si il n'existe pas
  if (!accountId) {
    const account = await stripe.accounts.create({
      type: 'express',
      email: user.email,
      capabilities: {
        transfers: { requested: true },
      },
      metadata: { userId: user.id },
    })
    accountId = account.id
    await prisma.user.update({
      where: { id: user.id },
      data: { stripeAccountId: accountId, isCreator: true },
    })
  }

  // Générer le lien d'onboarding
  const accountLink = await stripe.accountLinks.create({
    account: accountId,
    refresh_url: `${process.env.NEXTAUTH_URL}/dashboard?connect=refresh`,
    return_url: `${process.env.NEXTAUTH_URL}/dashboard?connect=success`,
    type: 'account_onboarding',
  })

  return NextResponse.json({ url: accountLink.url })
}
