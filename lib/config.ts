// Configuration globale de l''application BOA FED
export const APP_CONFIG = {
  name: 'BOA FED',
  version: '1.0.0',
  description: 'Fiche d''Engagement de D�penses - Bank Of Africa Mer Rouge',
  
  // Param�tres de pagination
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [10, 25, 50, 100],
  },
  
  // Param�tres des fichiers
  upload: {
    maxFileSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'],
    allowedExtensions: ['.pdf', '.jpg', '.jpeg', '.png'],
  },
  
  // TVA
  tva: {
    rate: 0.10, // 10%
  },
  
  // Formats de date
  dateFormat: {
    short: 'dd/MM/yyyy',
    long: 'dd MMMM yyyy',
    full: 'dd/MM/yyyy HH:mm',
  },
  
  // Devise
  currency: {
    code: 'FDJ',
    symbol: 'FDJ',
    locale: 'fr-FR',
  },
}

export default APP_CONFIG

