'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle, XCircle, Loader2, ArrowLeft } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

interface Validation {
  id: number
  etape: string
  fiche: {
    id: number
    reference: string
    article: string
    description: string
    quantite: number
    prix_unitaire: number
    prix_ttc: number
    demandeur: {
      matricule: string
      service: { nom: string }
    }
    fournisseur: { nom: string }
    categorie: { nom: string }
  }
}

export default function DetailValidationPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [validation, setValidation] = useState<Validation | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [action, setAction] = useState<'valider' | 'rejeter' | null>(null)
  const [observation, setObservation] = useState('')
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    fetchValidation()
  }, [])

  const fetchValidation = async () => {
    try {
      const response = await fetch(`/api/validations/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setValidation(data)
      } else {
        toast.error('Validation non trouvee')
        router.push('/dashboard/validations')
      }
    } catch (error) {
      toast.error('Erreur lors du chargement')
    } finally {
      setIsLoading(false)
    }
  }

  const handleOpenModal = (actionType: 'valider' | 'rejeter') => {
    setAction(actionType)
    setShowModal(true)
  }

  const handleSubmit = async () => {
    if (!observation.trim()) {
      toast.error('L observation est obligatoire')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(`/api/validations/${params.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          observation,
        }),
      })

      if (response.ok) {
        toast.success(`Fiche ${action === 'valider' ? 'validee' : 'rejetee'} avec succes !`)
        setTimeout(() => router.push('/dashboard/validations'), 1500)
      } else {
        const data = await response.json()
        toast.error(data.error || 'Erreur')
      }
    } catch (error) {
      toast.error('Une erreur est survenue')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  if (!validation) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-2 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Validation de la fiche {validation.fiche.reference}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Article</h3>
              <p className="text-gray-900 font-medium">{validation.fiche.article}</p>
              {validation.fiche.description && (
                <p className="text-gray-600 text-sm mt-1">{validation.fiche.description}</p>
              )}
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Demandeur</h3>
              <p className="text-gray-900">{validation.fiche.demandeur.matricule}</p>
              <p className="text-gray-600 text-sm">{validation.fiche.demandeur.service.nom}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Fournisseur</h3>
              <p className="text-gray-900">{validation.fiche.fournisseur.nom}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Categorie</h3>
              <p className="text-gray-900">{validation.fiche.categorie.nom}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Quantite</h3>
              <p className="text-gray-900">{validation.fiche.quantite}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Prix unitaire</h3>
              <p className="text-gray-900">{validation.fiche.prix_unitaire.toLocaleString('fr-FR')} FDJ</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-gray-900 mb-2">Montant Total</h3>
            <p className="text-2xl font-bold text-blue-600">
              {validation.fiche.prix_ttc.toLocaleString('fr-FR')} FDJ (TTC)
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => handleOpenModal('rejeter')}
            className="flex-1 bg-red-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2"
          >
            <XCircle className="w-5 h-5" />
            Rejeter
          </button>
          <button
            onClick={() => handleOpenModal('valider')}
            className="flex-1 bg-green-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-5 h-5" />
            Valider
          </button>
        </div>
      </main>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {action === 'valider' ? 'Valider la fiche' : 'Rejeter la fiche'}
            </h3>
            <p className="text-gray-600 mb-4">
              Veuillez ajouter une observation {action === 'rejeter' ? '(motif du rejet)' : ''} :
            </p>
            <textarea
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
              placeholder="Votre observation..."
              required
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                disabled={isSubmitting}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold text-white transition flex items-center justify-center gap-2 ${
                  action === 'valider' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Traitement...
                  </>
                ) : (
                  <>Confirmer</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
