import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Header from '@/components/Header'
import Link from 'next/link'
import { Plus, Eye, Filter } from 'lucide-react'
import { STATUT_COLORS, STATUT_LABELS } from '@/lib/types'

export default async function ListeFichesPage() {
  const session = await getSession()

  if (!session) {
    redirect('/login')
  }

  const isDemandeur = session.role_nom === 'Demandeur'
  const isAdmin = session.role_nom === 'Administrateur'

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

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={session} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {isDemandeur ? 'Mes fiches' : 'Toutes les fiches'}
            </h2>
            <p className="text-gray-600">
              {fiches.length} fiche(s) au total
            </p>
          </div>
          {isDemandeur && (
            <Link
              href="/dashboard/fiches/nouvelle"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              <Plus className="w-5 h-5" />
              Nouvelle fiche
            </Link>
          )}
        </div>

        {/* Filtres - � impl�menter plus tard */}
        {/* <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-2 text-gray-700 font-medium mb-4">
            <Filter className="w-5 h-5" />
            Filtres
          </div>
        </div> */}

        {/* Liste des fiches */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    R�f�rence
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Article
                  </th>
                  {!isDemandeur && (
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Demandeur
                    </th>
                  )}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fournisseur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cat�gorie
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Montant TTC
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {fiches.length === 0 ? (
                  <tr>
                    <td colSpan={isDemandeur ? 8 : 9} className="px-6 py-12 text-center">
                      <div className="text-gray-500">
                        <p className="text-lg font-medium mb-2">Aucune fiche pour le moment</p>
                        {isDemandeur && (
                          <Link
                            href="/dashboard/fiches/nouvelle"
                            className="text-blue-600 hover:text-blue-700 font-medium"
                          >
                            Cr�er votre premi�re fiche ?
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  fiches.map((fiche) => (
                    <tr key={fiche.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                        {fiche.reference}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <div className="font-medium">{fiche.article}</div>
                        {fiche.description && (
                          <div className="text-gray-500 text-xs truncate max-w-xs">
                            {fiche.description}
                          </div>
                        )}
                      </td>
                      {!isDemandeur && (
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          <div>{fiche.demandeur.matricule}</div>
                          <div className="text-xs text-gray-400">{fiche.demandeur.service.nom}</div>
                        </td>
                      )}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {fiche.fournisseur.nom}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {fiche.categorie.nom}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        {fiche.prix_ttc?.toLocaleString('fr-FR')} FDJ
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${STATUT_COLORS[fiche.statut_global]}`}>
                          {STATUT_LABELS[fiche.statut_global]}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(fiche.date_creation).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link
                          href={`/dashboard/fiches/${fiche.id}`}
                          className="text-blue-600 hover:text-blue-900 inline-flex items-center gap-1"
                        >
                          <Eye className="w-4 h-4" />
                          Voir
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/dashboard"
            className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-2"
          >
            ? Retour au tableau de bord
          </Link>
        </div>
      </main>
    </div>
  )
}

