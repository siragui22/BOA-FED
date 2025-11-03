import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Header from '@/components/Header'
import StatCard from '@/components/StatCard'
import Link from 'next/link'
import { FileText, CheckCircle, XCircle, Clock, Package } from 'lucide-react'
import { STATUT_COLORS, STATUT_LABELS } from '@/lib/types'

export default async function DashboardPage() {
  const session = await getSession()

  if (!session) {
    redirect('/login')
  }

  const isAdmin = session.role_nom === 'Administrateur'
  const isDemandeur = session.role_nom === 'Demandeur'
  const isValidateur = !isAdmin && !isDemandeur

  let stats = {
    total: 0,
    en_attente: 0,
    validee: 0,
    rejetee: 0,
    livree: 0,
  }

  if (isAdmin) {
    stats = {
      total: await prisma.fiche.count(),
      en_attente: await prisma.fiche.count({ where: { statut_global: 'en_attente' } }),
      validee: await prisma.fiche.count({ where: { statut_global: 'validee' } }),
      rejetee: await prisma.fiche.count({ where: { statut_global: 'rejetee' } }),
      livree: await prisma.fiche.count({ where: { statut_global: 'livree' } }),
    }
  } else if (isDemandeur) {
    stats = {
      total: await prisma.fiche.count({ where: { demandeur_id: session.id } }),
      en_attente: await prisma.fiche.count({ 
        where: { demandeur_id: session.id, statut_global: 'en_attente' } 
      }),
      validee: await prisma.fiche.count({ 
        where: { demandeur_id: session.id, statut_global: 'validee' } 
      }),
      rejetee: await prisma.fiche.count({ 
        where: { demandeur_id: session.id, statut_global: 'rejetee' } 
      }),
      livree: await prisma.fiche.count({ 
        where: { demandeur_id: session.id, statut_global: 'livree' } 
      }),
    }
  } else if (isValidateur) {
    const validationsEnAttente = await prisma.workflowValidation.count({
      where: {
        validateur_id: session.id,
        statut_etape: 'en_attente',
      },
    })
    
    stats = {
      total: await prisma.fiche.count(),
      en_attente: validationsEnAttente,
      validee: await prisma.fiche.count({ where: { statut_global: 'validee' } }),
      rejetee: await prisma.fiche.count({ where: { statut_global: 'rejetee' } }),
      livree: await prisma.fiche.count({ where: { statut_global: 'livree' } }),
    }
  }

  const recentFiches = await prisma.fiche.findMany({
    take: 10,
    orderBy: { created_at: 'desc' },
    include: {
      demandeur: {
        include: {
          service: true,
        },
      },
      fournisseur: true,
      categorie: true,
    },
    ...(isDemandeur ? { where: { demandeur_id: session.id } } : {}),
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={session} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Tableau de bord
          </h2>
          <p className="text-gray-600">
            {isDemandeur && 'Vue d ensemble de vos fiches de depenses'}
            {isValidateur && 'Fiches en attente de votre validation'}
            {isAdmin && 'Vue globale de toutes les fiches'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <StatCard
            title="Total des fiches"
            value={stats.total}
            icon={FileText}
            color="text-blue-600"
            bgColor="bg-blue-50"
          />
          <StatCard
            title="En attente"
            value={stats.en_attente}
            icon={Clock}
            color="text-yellow-600"
            bgColor="bg-yellow-50"
          />
          <StatCard
            title="Validees"
            value={stats.validee}
            icon={CheckCircle}
            color="text-green-600"
            bgColor="bg-green-50"
          />
          <StatCard
            title="Rejetees"
            value={stats.rejetee}
            icon={XCircle}
            color="text-red-600"
            bgColor="bg-red-50"
          />
          <StatCard
            title="Livrees"
            value={stats.livree}
            icon={Package}
            color="text-indigo-600"
            bgColor="bg-indigo-50"
          />
        </div>

        {isDemandeur && (
          <div className="mb-8">
            <a
              href="/dashboard/fiches/nouvelle"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              <FileText className="w-5 h-5" />
              Creer une nouvelle fiche
            </a>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Fiches recentes</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reference
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Article
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fournisseur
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
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentFiches.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      Aucune fiche pour le moment
                    </td>
                  </tr>
                ) : (
                  recentFiches.map((fiche) => (
                    <tr key={fiche.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Link href={`/dashboard/fiches/${fiche.id}`} className="text-blue-600 hover:text-blue-800 hover:underline">
                          {fiche.reference}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {fiche.article}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {fiche.fournisseur.nom}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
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
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

