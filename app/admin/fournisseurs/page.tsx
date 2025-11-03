import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Header from '@/components/Header'
import Link from 'next/link'

export default async function FournisseursPage() {
  const session = await getSession()

  if (!session || session.role_nom !== 'Administrateur') {
    redirect('/dashboard')
  }

  const fournisseurs = await prisma.fournisseur.findMany({
    include: {
      _count: {
        select: { fiches: true }
      }
    },
    orderBy: { nom: 'asc' }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={session} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Gestion des Fournisseurs</h2>
          <p className="text-gray-600">Liste des fournisseurs</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Telephone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fiches</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {fournisseurs.map(f => (
                  <tr key={f.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{f.nom}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{f.email || '-'}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{f.telephone || '-'}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{f._count.fiches}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8">
          <Link href="/admin" className="text-blue-600 hover:text-blue-700 font-medium">
            Retour a l administration
          </Link>
        </div>
      </main>
    </div>
  )
}
