import { NextRequest, NextResponse } from 'next/server'
import { getSession, hashPassword, createSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Non authentifie' }, { status: 401 })
    }

    const { newPassword } = await request.json()

    if (!newPassword || newPassword.length < 6) {
      return NextResponse.json(
        { error: 'Le mot de passe doit contenir au moins 6 caracteres' },
        { status: 400 }
      )
    }

    const hashedPassword = await hashPassword(newPassword)

    await prisma.user.update({
      where: { id: session.id },
      data: {
        password_hash: hashedPassword,
        first_login: false,
      },
    })

    // Mettre a jour la session
    await createSession({
      ...session,
      first_login: false,
    })

    return NextResponse.json({ message: 'Mot de passe modifie avec succes' })
  } catch (error) {
    console.error('Change password error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

