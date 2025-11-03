'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

interface ValidationButtonsProps {
  validationId: number
  ficheReference: string
}

export default function ValidationButtons({ validationId, ficheReference }: ValidationButtonsProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [action, setAction] = useState<'valider' | 'rejeter' | null>(null)
  const [observation, setObservation] = useState('')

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
      const response = await fetch(`/api/validations/${validationId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          observation,
        }),
      })

      if (response.ok) {
        toast.success(`Fiche ${action === 'valider' ? 'validee' : 'rejetee'} avec succes !`)
        setTimeout(() => {
          router.push('/dashboard')
          router.refresh()
        }, 1500)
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

  return (
    <>
      <Toaster position="top-right" />
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions de validation</h3>
        <p className="text-sm text-gray-600 mb-6">
          Cette fiche ({ficheReference}) est en attente de votre validation
        </p>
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
      </div>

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
    </>
  )
}
