import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Header from '@/components/Header'
import { Users, Building2, Truck, FolderKanban } from 'lucide-react'
import Link from 'next/link'

export default async function AdminPage() {
  const session = await getSession()

  if (!session || session.role_nom !== 'Administrateur') {
    redirect('/dashboard')
  }

  const stats = {
    users: await prisma.user.count(),
    services: await prisma.service.count(),
    fournisseurs: await prisma.fournisseur.count(),
    categories: await prisma.categorie.count(),
  }

  const adminCards = [
    {
      title: 'Gestion des utilisateurs',
      description: 'Creer et gerer les comptes utilisateurs',
      icon: Users,
      count: stats.users,
      href: '/admin/users',
      color: 'blue',
    },
    {
      title: 'Gestion des services',
      description: 'Gerer les services de la banque',
      icon: Building2,
      count: stats.services,
      href: '/admin/services',
      color: 'green',
    },
    {
      title: 'Gestion des fournisseurs',
      description: 'Gerer les fournisseurs',
      icon: Truck,
      count: stats.fournisseurs,
      href: '/admin/fournisseurs',
      color: 'orange',
    },
    {
      title: 'Gestion des categories',
      description: 'Gerer les categories de produits',
      icon: FolderKanban,
      count: stats.categories,
      href: '/admin/categories',
      color: 'purple',
    },
  ]

  const colorClasses: Record<string, { bg: string; text: string; hover: string }> = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', hover: 'hover:bg-blue-100' },
    green: { bg: 'bg-green-50', text: 'text-green-600', hover: 'hover:bg-green-100' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', hover: 'hover:bg-orange-100' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', hover: 'hover:bg-purple-100' },
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={session} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Administration
          </h2>
          <p className="text-gray-600">
            Gestion des parametres et configuration du systeme
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {adminCards.map((card) => {
            const Icon = card.icon
            const colors = colorClasses[card.color]
            
            return (
              <Link
                key={card.href}
                href={card.href}
                className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 ${colors.hover} transition group`}
              >
                <div className={`${colors.bg} p-4 rounded-xl inline-flex mb-4 group-hover:scale-110 transition`}>
                  <Icon className={`w-8 h-8 ${colors.text}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {card.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`text-2xl font-bold ${colors.text}`}>
                    {card.count}
                  </span>
                  <span className="text-sm text-gray-500">Total</span>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-8">
          <Link
            href="/dashboard"
            className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-2"
          >
            Retour au tableau de bord
          </Link>
        </div>
      </main>
    </div>
  )
}

