'use client'

import { useRouter } from 'next/navigation'
import { LogOut, Settings, FileText, CheckSquare, Home } from 'lucide-react'
import toast from 'react-hot-toast'

interface HeaderProps {
  user: {
    matricule: string
    role_nom: string
    service_nom: string
  }
}

export default function Header({ user }: HeaderProps) {
  const router = useRouter()
  const isValidateur = user.role_nom === 'Validateur'

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      toast.success('Deconnexion reussie')
      router.push('/login')
      router.refresh()
    } catch (error) {
      toast.error('Erreur lors de la deconnexion')
    }
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">BOA FED</h1>
              <p className="text-xs text-gray-500">Fiche d Engagement de Depenses</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user.matricule}</p>
              <p className="text-xs text-gray-500">{user.role_nom}</p>
              <p className="text-xs text-gray-400">{user.service_nom}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => router.push('/dashboard')}
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                title="Tableau de bord"
              >
                <Home className="w-5 h-5" />
              </button>
              
              {isValidateur && (
                <button
                  onClick={() => router.push('/dashboard/validations')}
                  className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition"
                  title="Mes validations"
                >
                  <CheckSquare className="w-5 h-5" />
                </button>
              )}
              
              {user.role_nom === 'Administrateur' && (
                <button
                  onClick={() => router.push('/admin')}
                  className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                  title="Administration"
                >
                  <Settings className="w-5 h-5" />
                </button>
              )}
              
              <button
                onClick={handleLogout}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                title="Deconnexion"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

