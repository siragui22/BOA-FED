import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Debut du seed...')

  // Supprimer toutes les donnees existantes
  await prisma.workflowValidation.deleteMany()
  await prisma.fichierJoint.deleteMany()
  await prisma.fiche.deleteMany()
  await prisma.user.deleteMany()
  await prisma.service.deleteMany()
  await prisma.role.deleteMany()
  await prisma.fournisseur.deleteMany()
  await prisma.categorie.deleteMany()

  // === 3 ROLES SEULEMENT ===
  const roles = await Promise.all([
    prisma.role.create({ data: { nom: 'Demandeur' } }),
    prisma.role.create({ data: { nom: 'Validateur' } }),
    prisma.role.create({ data: { nom: 'Administrateur' } }),
  ])

  console.log('3 roles crees')

  // Services
  const services = await Promise.all([
    prisma.service.create({ data: { nom: 'Service IT', code: 'IT' } }),
    prisma.service.create({ data: { nom: 'Moyens Generaux', code: 'MG' } }),
    prisma.service.create({ data: { nom: 'Controle Budgetaire', code: 'CB' } }),
    prisma.service.create({ data: { nom: 'Direction Generale', code: 'DG' } }),
  ])

  console.log('Services crees')

  // Fournisseurs
  await Promise.all([
    prisma.fournisseur.create({
      data: { nom: 'Tech Solutions', email: 'contact@techsolutions.dj', telephone: '+253 21 35 45 67' },
    }),
    prisma.fournisseur.create({
      data: { nom: 'Office Depot', email: 'sales@officedepot.dj', telephone: '+253 21 36 48 79' },
    }),
    prisma.fournisseur.create({
      data: { nom: 'Global Supplies', email: 'info@globalsupplies.dj', telephone: '+253 21 37 49 80' },
    }),
  ])

  console.log('Fournisseurs crees')

  // Categories
  await Promise.all([
    prisma.categorie.create({ data: { nom: 'Informatique', label: 'Materiel IT' } }),
    prisma.categorie.create({ data: { nom: 'Fournitures', label: 'Fournitures de bureau' } }),
    prisma.categorie.create({ data: { nom: 'Mobilier', label: 'Mobilier de bureau' } }),
  ])

  console.log('Categories creees')

  // Hasher le mot de passe par defaut
  const defaultPassword = await bcrypt.hash('Pass1234', 10)

  // Utilisateurs
  await prisma.user.create({
    data: {
      matricule: 'ADMIN001',
      password_hash: defaultPassword,
      first_login: false,
      service_id: services[0].id,
      role_id: roles[2].id, // Administrateur
    },
  })

  await prisma.user.create({
    data: {
      matricule: 'MR1617',
      password_hash: defaultPassword,
      first_login: false,
      service_id: services[1].id,
      role_id: roles[0].id, // Demandeur
    },
  })

  await prisma.user.create({
    data: {
      matricule: 'VALID001',
      password_hash: defaultPassword,
      first_login: false,
      service_id: services[2].id,
      role_id: roles[1].id, // Validateur
    },
  })

  console.log('Utilisateurs crees')
  console.log('Seed termine avec succes!')
  console.log('')
  console.log('=== COMPTES DISPONIBLES ===')
  console.log('1. Administrateur: ADMIN001 / Pass1234')
  console.log('2. Demandeur: MR1617 / Pass1234')
  console.log('3. Validateur: VALID001 / Pass1234')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
