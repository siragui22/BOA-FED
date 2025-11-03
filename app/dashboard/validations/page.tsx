import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Header from '@/components/Header'
import Link from 'next/link'
import { CheckCircle, XCircle, Eye } from 'lucide-react'

export default async function ValidationsPage() {
  const session = await getSession()

  if (!session) {
    redirect('/login')
  }

  if (session.role_nom !== 'Validateur') {
    redirect('/dashboard')
  }

  const validationsEnAttente = await prisma.workflowValidation.findMany({
    where: {
      validateur_id: session.id,
      statut_etape: 'en_attente',
    },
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
    orderBy: { created_at: 'desc' },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={session} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Fiches en attente de validation
          </h2>
          <p className="text-gray-600">
            {validationsEnAttente.length} fiche(s) necessitent votre validation
          </p>
        </div>

        {validationsEnAttente.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Aucune fiche en attente
            </h3>
            <p className="text-gray-600">
              Toutes les fiches ont ete traitees
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Reference
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Article
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Demandeur
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Montant TTC
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Date creation
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {validationsEnAttente.map((validation) => (
                    <tr key={validation.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {validation.fiche.reference}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {validation.fiche.article}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {validation.fiche.demandeur.matricule}
                        <br />
                        <span className="text-xs text-gray-500">
                          {validation.fiche.demandeur.service.nom}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {validation.fiche.prix_ttc?.toLocaleString('fr-FR')} FDJ
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(validation.fiche.date_creation).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                        <Link
                          href={`/dashboard/validations/${validation.id}`}
                          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                          <Eye className="w-4 h-4" />
                          Examiner
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-8">
          <Link href="/dashboard" className="text-blue-600 hover:text-blue-700 font-medium">
            Retour au tableau de bord
          </Link>
        </div>
      </main>
    </div>
  )
}
