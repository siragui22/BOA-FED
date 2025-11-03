import { NextRequest, NextResponse } from 'next/server'
import { getUserWithRelations, verifyPassword, createSession } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const { matricule, password } = await request.json()

    if (!matricule || !password) {
      return NextResponse.json(
        { error: 'Matricule et mot de passe requis' },
        { status: 400 }
      )
    }

    const user = await getUserWithRelations(matricule)

    if (!user) {
      return NextResponse.json(
        { error: 'Matricule ou mot de passe incorrect' },
        { status: 401 }
      )
    }

    const isValid = await verifyPassword(password, user.password_hash)

    if (!isValid) {
      return NextResponse.json(
        { error: 'Matricule ou mot de passe incorrect' },
        { status: 401 }
      )
    }

    await createSession({
      id: user.id,
      matricule: user.matricule,
      email: user.email,
      service_id: user.service_id,
      role_id: user.role_id,
      role_nom: user.role.nom,
      service_nom: user.service.nom,
      first_login: user.first_login,
    })

    return NextResponse.json({
      message: 'Connexion reussie',
      first_login: user.first_login,
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

