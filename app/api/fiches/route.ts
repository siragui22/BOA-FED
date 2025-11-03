import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Non authentifie' }, { status: 401 })
    }

    const isDemandeur = session.role_nom === 'Demandeur'

    const fiches = await prisma.fiche.findMany({
      where: isDemandeur ? { demandeur_id: session.id } : {},
      include: {
        demandeur: {
          include: {
            service: true,
          },
        },
        fournisseur: true,
        categorie: true,
      },
      orderBy: { created_at: 'desc' },
    })

    return NextResponse.json(fiches)
  } catch (error) {
    console.error('Fiches GET error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Non authentifie' }, { status: 401 })
    }

    if (session.role_nom !== 'Demandeur' && session.role_nom !== 'Administrateur') {
      return NextResponse.json(
        { error: 'Vous n avez pas la permission de creer une fiche' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const {
      fournisseur_id,
      categorie_id,
      article,
      description,
      quantite,
      prix_unitaire,
    } = body

    if (!fournisseur_id || !categorie_id || !article || !quantite || !prix_unitaire) {
      return NextResponse.json(
        { error: 'Champs requis manquants' },
        { status: 400 }
      )
    }

    const qty = parseFloat(quantite)
    const prix = parseFloat(prix_unitaire)
    const montantTotal = qty * prix
    const prixTTC = montantTotal * 1.10

    const year = new Date().getFullYear()
    const count = await prisma.fiche.count()
    const reference = `FED-${year}-${String(count + 1).padStart(5, '0')}`

    const fiche = await prisma.fiche.create({
      data: {
        reference,
        demandeur_id: session.id,
        fournisseur_id: parseInt(fournisseur_id),
        categorie_id: parseInt(categorie_id),
        article,
        description: description || null,
        quantite: qty,
        prix_unitaire: prix,
        montant_total: montantTotal,
        prix_ttc: prixTTC,
        date_creation: new Date(),
        statut_global: 'en_attente',
      },
      include: {
        demandeur: true,
        fournisseur: true,
        categorie: true,
      },
    })

    // Creer l'etape de soumission
    await prisma.workflowValidation.create({
      data: {
        fiche_id: fiche.id,
        etape: 'soumission',
        validateur_id: session.id,
        statut_etape: 'validee',
        observation: 'Fiche creee et soumise',
        date_action: new Date(),
      },
    })

    // Creer UNE SEULE etape de validation pour le role Validateur (role_id = 2)
    const validateur = await prisma.user.findFirst({
      where: { role_id: 2 }, // Role Validateur
    })

    if (validateur) {
      await prisma.workflowValidation.create({
        data: {
          fiche_id: fiche.id,
          etape: 'validation',
          validateur_id: validateur.id,
          statut_etape: 'en_attente',
        },
      })
    }

    return NextResponse.json(fiche, { status: 201 })
  } catch (error) {
    console.error('Fiches POST error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

