import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Non authentifie' }, { status: 401 })
    }

    const validation = await prisma.workflowValidation.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        fiche: {
          include: {
            demandeur: {
              include: {
                service: true,
              },
            },
            fournisseur: true,
            categorie: true,
          },
        },
      },
    })

    if (!validation) {
      return NextResponse.json({ error: 'Validation non trouvee' }, { status: 404 })
    }

    if (validation.validateur_id !== session.id) {
      return NextResponse.json({ error: 'Non autorise' }, { status: 403 })
    }

    return NextResponse.json(validation)
  } catch (error) {
    console.error('Get validation error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Non authentifie' }, { status: 401 })
    }

    const { action, observation } = await request.json()

    if (!action || !observation) {
      return NextResponse.json({ error: 'Champs manquants' }, { status: 400 })
    }

    const validation = await prisma.workflowValidation.findUnique({
      where: { id: parseInt(params.id) },
      include: { fiche: true },
    })

    if (!validation) {
      return NextResponse.json({ error: 'Validation non trouvee' }, { status: 404 })
    }

    if (validation.validateur_id !== session.id) {
      return NextResponse.json({ error: 'Non autorise' }, { status: 403 })
    }

    if (validation.statut_etape !== 'en_attente') {
      return NextResponse.json({ error: 'Cette validation a deja ete traitee' }, { status: 400 })
    }

    const newStatut = action === 'valider' ? 'validee' : 'rejetee'

    await prisma.workflowValidation.update({
      where: { id: validation.id },
      data: {
        statut_etape: newStatut,
        observation,
        date_action: new Date(),
      },
    })

    if (action === 'rejeter') {
      await prisma.fiche.update({
        where: { id: validation.fiche_id },
        data: { statut_global: 'rejetee' },
      })
    } else {
      const allValidations = await prisma.workflowValidation.findMany({
        where: { fiche_id: validation.fiche_id },
      })

      const allValidated = allValidations.every(v => 
        v.id === validation.id ? true : v.statut_etape === 'validee'
      )

      if (allValidated) {
        await prisma.fiche.update({
          where: { id: validation.fiche_id },
          data: { statut_global: 'validee' },
        })
      }
    }

    return NextResponse.json({ message: 'Validation traitee avec succes' })
  } catch (error) {
    console.error('Post validation error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
