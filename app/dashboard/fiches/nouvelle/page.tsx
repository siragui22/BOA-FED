'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import { Save, Loader2, Upload, X } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

interface Service {
  id: number
  nom: string
}

interface Fournisseur {
  id: number
  nom: string
}

interface Categorie {
  id: number
  nom: string
}

export default function NouvelleFichePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingData, setIsLoadingData] = useState(true)
  
  const [fournisseurs, setFournisseurs] = useState<Fournisseur[]>([])
  const [categories, setCategories] = useState<Categorie[]>([])
  
  const [formData, setFormData] = useState({
    fournisseur_id: '',
    categorie_id: '',
    article: '',
    description: '',
    quantite: '1',
    prix_unitaire: '',
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [fournisseursRes, categoriesRes] = await Promise.all([
        fetch('/api/fournisseurs'),
        fetch('/api/categories'),
      ])

      if (fournisseursRes.ok) {
        const data = await fournisseursRes.json()
        setFournisseurs(data)
      }

      if (categoriesRes.ok) {
        const data = await categoriesRes.json()
        setCategories(data)
      }
    } catch (error) {
      toast.error('Erreur lors du chargement des donn�es')
    } finally {
      setIsLoadingData(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.fournisseur_id || !formData.categorie_id) {
      toast.error('Veuillez s�lectionner un fournisseur et une cat�gorie')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/fiches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Fiche cr��e avec succ�s !')
        setTimeout(() => router.push('/dashboard'), 1500)
      } else {
        toast.error(data.error || 'Erreur lors de la cr�ation')
      }
    } catch (error) {
      toast.error('Une erreur est survenue')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const calculerMontants = () => {
    const quantite = parseFloat(formData.quantite) || 0
    const prixUnitaire = parseFloat(formData.prix_unitaire) || 0
    const montantTotal = quantite * prixUnitaire
    const prixTTC = montantTotal * 1.10 // TVA 10%
    
    return { montantTotal, prixTTC }
  }

  const { montantTotal, prixTTC } = calculerMontants()

  if (isLoadingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Nouvelle Fiche de Dépense
          </h2>
          <p className="text-gray-600">
            Remplissez tous les champs pour créer une nouvelle fiche
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Fournisseur */}
            <div className="md:col-span-2">
              <label htmlFor="fournisseur_id" className="block text-sm font-medium text-gray-700 mb-2">
                Fournisseur *
              </label>
              <select
                id="fournisseur_id"
                name="fournisseur_id"
                value={formData.fournisseur_id}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Sélectionner un fournisseur</option>
                {fournisseurs.map(f => (
                  <option key={f.id} value={f.id}>{f.nom}</option>
                ))}
              </select>
            </div>

            {/* Cat�gorie */}
            <div>
              <label htmlFor="categorie_id" className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie *
              </label>
              <select
                id="categorie_id"
                name="categorie_id"
                value={formData.categorie_id}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Sélectionner une catégorie</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.nom}</option>
                ))}
              </select>
            </div>

            {/* Article */}
            <div>
              <label htmlFor="article" className="block text-sm font-medium text-gray-700 mb-2">
                Article *
              </label>
              <input
                type="text"
                id="article"
                name="article"
                value={formData.article}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: Ordinateur portable Dell"
                required
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Détails suppl�mentaires..."
              />
            </div>

            {/* Quantit� */}
            <div>
              <label htmlFor="quantite" className="block text-sm font-medium text-gray-700 mb-2">
                Quantit� *
              </label>
              <input
                type="number"
                id="quantite"
                name="quantite"
                value={formData.quantite}
                onChange={handleChange}
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Prix unitaire */}
            <div>
              <label htmlFor="prix_unitaire" className="block text-sm font-medium text-gray-700 mb-2">
                Prix unitaire (FDJ) *
              </label>
              <input
                type="number"
                id="prix_unitaire"
                name="prix_unitaire"
                value={formData.prix_unitaire}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          {/* R�sum� des montants */}
          <div className="mt-6 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">R�sum�</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Montant total HT:</span>
                <span className="font-semibold">{montantTotal.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} FDJ</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">TVA (10%):</span>
                <span className="font-semibold">{(prixTTC - montantTotal).toLocaleString('fr-FR', { minimumFractionDigits: 2 })} FDJ</span>
              </div>
              <div className="flex justify-between text-lg border-t border-blue-300 pt-2">
                <span className="font-bold text-gray-900">Montant TTC:</span>
                <span className="font-bold text-blue-600">{prixTTC.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} FDJ</span>
              </div>
            </div>
          </div>

          {/* Boutons */}
          <div className="flex gap-4 mt-8">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Cr�ation en cours...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Cr�er la fiche
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}

