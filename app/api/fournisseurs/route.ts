import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Non authentifie' }, { status: 401 })
    }

    const fournisseurs = await prisma.fournisseur.findMany({
      orderBy: { nom: 'asc' },
    })

    return NextResponse.json(fournisseurs)
  } catch (error) {
    console.error('Fournisseurs GET error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

