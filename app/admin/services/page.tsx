import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Header from '@/components/Header'
import Link from 'next/link'

export default async function ServicesPage() {
  const session = await getSession()

  if (!session || session.role_nom !== 'Administrateur') {
    redirect('/dashboard')
  }

  const services = await prisma.service.findMany({
    include: {
      _count: {
        select: { users: true }
      }
    },
    orderBy: { nom: 'asc' }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={session} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Gestion des Services</h2>
          <p className="text-gray-600">Liste des services de la banque</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map(service => (
              <div key={service.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                <h3 className="font-semibold text-gray-900">{service.nom}</h3>
                <p className="text-sm text-gray-500 mt-1">Code: {service.code}</p>
                <p className="text-xs text-gray-400 mt-2">{service._count.users} utilisateur(s)</p>
              </div>
            ))}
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
