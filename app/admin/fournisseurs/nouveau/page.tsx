import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Header from '@/components/Header'
import Link from 'next/link'
import { Fournisseur } from '@prisma/client'

export default async function NouveauFournisseurPage() {
  const session = await getSession()

  if (!session || session.role_nom !== 'Administrateur') {
    redirect('/dashboard')
  }

  // Générer le formulaire
  const handleSubmit = async (formData: FormData) => {
    'use server'
    
    const nom = formData.get('nom') as string
    const email = formData.get('email') as string
    const telephone = formData.get('telephone') as string
    const adresse = formData.get('adresse') as string

    try {
      await prisma.fournisseur.create({
        data: {
          nom,
          email: email || null,
          telephone: telephone || null,
          adresse: adresse || null
        }
      })
      
      redirect('/admin/fournisseurs')
    } catch (error) {
      console.error('Erreur lors de la création du fournisseur:', error)
      // Vous pouvez gérer l'erreur ici, par exemple afficher un message
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={session} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Créer un nouveau fournisseur</h2>
          <p className="text-gray-600">Remplissez le formulaire ci-dessous pour ajouter un nouveau fournisseur</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <form action={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
                Nom du fournisseur *
              </label>
              <input
                type="text"
                id="nom"
                name="nom"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Nom du fournisseur"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="email@fournisseur.com"
              />
            </div>

            <div>
              <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-1">
                Téléphone
              </label>
              <input
                type="tel"
                id="telephone"
                name="telephone"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="+237 123 456 789"
              />
            </div>

            <div>
              <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-1">
                Adresse
              </label>
              <textarea
                id="adresse"
                name="adresse"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Adresse du fournisseur"
              />
            </div>

            <div className="flex items-center justify-end space-x-4 pt-4">
              <Link
                href="/admin/fournisseurs"
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Annuler
              </Link>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Créer le fournisseur
              </button>
            </div>
          </form>
        </div>

        <div className="mt-8">
          <Link href="/admin" className="text-blue-600 hover:text-blue-700 font-medium">
            Retour à l'administration
          </Link>
        </div>
      </main>
    </div>
  )
}