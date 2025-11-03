export type StatutGlobal = 'en_attente' | 'rejetee' | 'validee' | 'livree'
export type Etape = 'soumission' | 'validation' | 'livraison'
export type StatutEtape = 'en_attente' | 'validee' | 'rejetee'
export type TypeFichier = 'capture_mail' | 'facture_pdf' | 'fed_pdf'

export const ROLES = {
  DEMANDEUR: 'Demandeur',
  VALIDATEUR: 'Validateur',
  ADMIN: 'Administrateur',
} as const

export const ETAPE_LABELS: Record<Etape, string> = {
  soumission: 'Soumission',
  validation: 'Validation',
  livraison: 'Livraison',
}

export const STATUT_COLORS: Record<StatutGlobal, string> = {
  en_attente: 'bg-yellow-100 text-yellow-800',
  validee: 'bg-green-100 text-green-800',
  rejetee: 'bg-red-100 text-red-800',
  livree: 'bg-blue-100 text-blue-800',
}

export const STATUT_LABELS: Record<StatutGlobal, string> = {
  en_attente: 'En attente',
  validee: 'Validee',
  rejetee: 'Rejetee',
  livree: 'Livree',
}

