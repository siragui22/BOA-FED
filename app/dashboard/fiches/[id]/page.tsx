import { redirect, notFound } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Header from '@/components/Header'
import ValidationButtons from '@/components/ValidationButtons'
import Link from 'next/link'
import { ArrowLeft, FileText, User, Truck, DollarSign, CheckCircle, XCircle, Clock } from 'lucide-react'
import { STATUT_COLORS, STATUT_LABELS, ETAPE_LABELS } from '@/lib/types'

export default async function DetailFichePage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()

  if (!session) {
    redirect('/login')
  }

  const { id } = await params
  
  const fiche = await prisma.fiche.findUnique({
    where: { id: parseInt(id) },
    include: {
      demandeur: {
        include: {
          service: true,
          role: true,
        },
      },
      fournisseur: true,
      categorie: true,
      validations: {
        include: {
          validateur: {
            include: {
              service: true,
              role: true,
            },
          },
        },
        orderBy: { created_at: 'asc' },
      },
    },
  })

  if (!fiche) {
    notFound()
  }

  const isDemandeur = session.role_nom === 'Demandeur'
  const isValidateur = session.role_nom === 'Validateur'
  
  if (isDemandeur && fiche.demandeur_id !== session.id) {
    redirect('/dashboard')
  }

  // Trouver la validation en attente pour ce validateur
  const validationEnAttente = isValidateur 
    ? fiche.validations.find(
        v => v.validateur_id === session.id && v.statut_etape === 'en_attente'
      )
    : null

  const getStatutEtapeIcon = (statut: string) => {
    switch (statut) {
      case 'validee':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'rejetee':
        return <XCircle className="w-5 h-5 text-red-600" />
      default:
        return <Clock className="w-5 h-5 text-yellow-600" />
    }
  }

  const getStatutEtapeColor = (statut: string) => {
    switch (statut) {
      case 'validee':
        return 'bg-green-50 border-green-200 text-green-800'
      case 'rejetee':
        return 'bg-red-50 border-red-200 text-red-800'
      default:
        return 'bg-yellow-50 border-yellow-200 text-yellow-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={session} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link
            href="/dashboard/fiches/liste"
            className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-2 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Fiche {fiche.reference}
              </h1>
              <p className="text-gray-600">
                Creee le {new Date(fiche.date_creation).toLocaleDateString('fr-FR')}
              </p>
            </div>
            <span className={`px-4 py-2 inline-flex text-sm leading-5 font-semibold rounded-full ${STATUT_COLORS[fiche.statut_global]}`}>
              {STATUT_LABELS[fiche.statut_global]}
            </span>
          </div>
        </div>

        {validationEnAttente && (
          <div className="mb-6">
            <ValidationButtons 
              validationId={validationEnAttente.id} 
              ficheReference={fiche.reference} 
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Article</h2>
              <p className="text-gray-900 font-medium">{fiche.article}</p>
              {fiche.description && <p className="text-gray-700 mt-2">{fiche.description}</p>}
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <span className="text-sm text-gray-500">Categorie</span>
                  <p className="text-gray-900">{fiche.categorie.nom}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Quantite</span>
                  <p className="text-gray-900">{fiche.quantite}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Montants</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantite:</span>
                  <span className="font-semibold">{fiche.quantite}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Prix unitaire:</span>
                  <span className="font-semibold">{fiche.prix_unitaire?.toLocaleString('fr-FR')} FDJ</span>
                </div>
                <div className="flex justify-between text-lg border-t pt-3">
                  <span className="font-bold">Montant TTC:</span>
                  <span className="font-bold text-green-600">{fiche.prix_ttc?.toLocaleString('fr-FR')} FDJ</span>
                </div>
              </div>
            </div>

            {fiche.validations.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Historique des validations</h2>
                <div className="space-y-3">
                  {fiche.validations.map((validation) => (
                    <div
                      key={validation.id}
                      className={`border rounded-lg p-4 ${getStatutEtapeColor(validation.statut_etape)}`}
                    >
                      <div className="flex items-start gap-3">
                        {getStatutEtapeIcon(validation.statut_etape)}
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold">{ETAPE_LABELS[validation.etape as keyof typeof ETAPE_LABELS] || validation.etape}</p>
                              <p className="text-sm mt-1">
                                Par {validation.validateur.matricule} ({validation.validateur.role.nom})
                              </p>
                            </div>
                            {validation.date_action && (
                              <span className="text-xs">
                                {new Date(validation.date_action).toLocaleString('fr-FR')}
                              </span>
                            )}
                          </div>
                          {validation.observation && (
                            <p className="text-sm mt-2 italic">"{validation.observation}"</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Demandeur</h2>
              <p className="font-medium text-gray-900">{fiche.demandeur.matricule}</p>
              <p className="text-sm text-gray-600">{fiche.demandeur.service.nom}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Fournisseur</h2>
              <p className="font-medium text-gray-900">{fiche.fournisseur.nom}</p>
              {fiche.fournisseur.email && (
                <p className="text-sm text-gray-600 mt-1">{fiche.fournisseur.email}</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
