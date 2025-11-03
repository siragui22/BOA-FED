// Utilitaires pour l''application BOA FED

/**
 * Formater un montant en devise locale
 */
export function formatCurrency(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return '0 FDJ'
  return `${amount.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} FDJ`
}

/**
 * Formater une date
 */
export function formatDate(date: Date | string, format: 'short' | 'long' | 'full' = 'short'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  
  switch (format) {
    case 'short':
      return d.toLocaleDateString('fr-FR')
    case 'long':
      return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
    case 'full':
      return d.toLocaleString('fr-FR')
    default:
      return d.toLocaleDateString('fr-FR')
  }
}

/**
 * Calculer le montant TTC � partir du HT
 */
export function calculateTTC(montantHT: number, tauxTVA: number = 0.10): number {
  return montantHT * (1 + tauxTVA)
}

/**
 * Calculer la TVA
 */
export function calculateTVA(montantHT: number, tauxTVA: number = 0.10): number {
  return montantHT * tauxTVA
}

/**
 * G�n�rer une r�f�rence de fiche
 */
export function generateFicheReference(count: number): string {
  const year = new Date().getFullYear()
  return `FED-${year}-${String(count + 1).padStart(5, '0')}`
}

/**
 * Valider un email
 */
export function isValidEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * Valider un matricule
 */
export function isValidMatricule(matricule: string): boolean {
  return matricule.length >= 3 && matricule.length <= 20
}

/**
 * Tronquer un texte
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

/**
 * Obtenir les initiales d''un nom
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}

/**
 * Formater un num�ro de t�l�phone
 */
export function formatPhone(phone: string): string {
  // Format: +253 XX XX XX XX
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.startsWith('253')) {
    return `+${cleaned.substring(0, 3)} ${cleaned.substring(3, 5)} ${cleaned.substring(5, 7)} ${cleaned.substring(7, 9)} ${cleaned.substring(9, 11)}`
  }
  return phone
}

/**
 * Obtenir la couleur d''un statut
 */
export function getStatutColor(statut: string): string {
  const colors: Record<string, string> = {
    en_attente: 'yellow',
    validee: 'green',
    rejetee: 'red',
    livree: 'blue',
  }
  return colors[statut] || 'gray'
}

/**
 * V�rifier si une date est dans le pass�
 */
export function isPastDate(date: Date | string): boolean {
  const d = typeof date === 'string' ? new Date(date) : date
  return d < new Date()
}

/**
 * Obtenir le nombre de jours entre deux dates
 */
export function getDaysBetween(date1: Date | string, date2: Date | string): number {
  const d1 = typeof date1 === 'string' ? new Date(date1) : date1
  const d2 = typeof date2 === 'string' ? new Date(date2) : date2
  const diff = Math.abs(d2.getTime() - d1.getTime())
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

