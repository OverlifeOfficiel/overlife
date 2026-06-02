import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const { email, password, username, name } = await req.json()

    if (!email || !password || !username) {
      return NextResponse.json({ error: 'Champs manquants' }, { status: 400 })
    }

    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    })
    if (existing) {
      return NextResponse.json(
        { error: 'Email ou username déjà utilisé' },
        { status: 409 }
      )
    }

    const hash = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: {
        email,
        password: hash,
        username,
        name: name || username,
        wallet: { create: { tokens: 0, earnings: 0 } },
      },
    })

    return NextResponse.json({ id: user.id, email: user.email, username: user.username })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
