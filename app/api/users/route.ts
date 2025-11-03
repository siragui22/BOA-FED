import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession, hashPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    
    if (!session || session.role_nom !== 'Administrateur') {
      return NextResponse.json(
        { error: 'Non autorise' },
        { status: 403 }
      )
    }

    const { matricule, email, service_id, role_id } = await request.json()

    if (!matricule || !service_id || !role_id) {
      return NextResponse.json(
        { error: 'Champs requis manquants' },
        { status: 400 }
      )
    }

    // Verifier si le matricule existe deja
    const existingUser = await prisma.user.findUnique({
      where: { matricule }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Ce matricule existe deja' },
        { status: 400 }
      )
    }

    // Hash du mot de passe par defaut
    const defaultPassword = await hashPassword('Pass1234')

    // Creer l utilisateur
    const user = await prisma.user.create({
      data: {
        matricule,
        email: email || null,
        password_hash: defaultPassword,
        first_login: true,
        service_id: parseInt(service_id),
        role_id: parseInt(role_id),
      },
      include: {
        service: true,
        role: true,
      }
    })

    return NextResponse.json({
      message: 'Utilisateur cree avec succes',
      user: {
        id: user.id,
        matricule: user.matricule,
        email: user.email,
        service: user.service.nom,
        role: user.role.nom,
      }
    }, { status: 201 })

  } catch (error) {
    console.error('Create user error:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
