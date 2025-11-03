# ?? Guide du Développeur - BOA FED

## ??? Architecture de l''application

### Structure des dossiers

```
boa_fed/
+-- app/                    # Pages et routes de l''application
¦   +-- (auth)/            # Pages d''authentification
¦   +-- dashboard/         # Pages du tableau de bord
¦   +-- admin/             # Pages d''administration
¦   +-- api/               # API Routes (backend)
+-- components/            # Composants React réutilisables
+-- lib/                   # Bibliothèques et utilitaires
+-- prisma/                # Configuration de la base de données
+-- public/                # Fichiers statiques
```

### Technologies utilisées

| Technologie | Version | Usage |
|------------|---------|-------|
| Next.js | 16.0.1 | Framework React full-stack |
| React | 19.2.0 | Bibliothèque UI |
| TypeScript | 5.x | Langage typé |
| Prisma | 6.18.0 | ORM pour MySQL |
| Tailwind CSS | 4.x | Framework CSS |
| bcryptjs | 3.0.3 | Hash de mots de passe |
| jose | 6.1.0 | JWT pour sessions |
| lucide-react | 0.552.0 | Icônes |
| react-hot-toast | 2.6.0 | Notifications |

## ?? Authentification

### Flow d''authentification

1. **Login** (`/api/auth/login`)
   - Vérification matricule + mot de passe
   - Création d''un token JWT
   - Cookie HttpOnly avec session

2. **First Login** (`/first-login`)
   - Changement obligatoire du mot de passe
   - Mise à jour `first_login = false`

3. **Middleware** (`middleware.ts`)
   - Vérification du token JWT sur toutes les routes protégées
   - Redirection vers login si non authentifié
   - Redirection vers first-login si nécessaire

### Exemple de code

```typescript
// Créer une session
import { createSession } from '@/lib/auth'

await createSession({
  id: user.id,
  matricule: user.matricule,
  role_nom: user.role.nom,
  // ...
})

// Récupérer la session
import { getSession } from '@/lib/auth'

const session = await getSession()
if (!session) {
  redirect('/login')
}
```

## ??? Base de données

### Modèles principaux

#### User
```prisma
model User {
  id            Int
  matricule     String @unique
  password_hash String
  first_login   Boolean
  service_id    Int
  role_id       Int
}
```

#### Fiche
```prisma
model Fiche {
  id             Int
  reference      String @unique
  demandeur_id   Int
  fournisseur_id Int
  article        String
  prix_ttc       Float
  statut_global  StatutGlobal
}
```

### Requêtes communes

```typescript
// Récupérer toutes les fiches d''un demandeur
const fiches = await prisma.fiche.findMany({
  where: { demandeur_id: session.id },
  include: {
    fournisseur: true,
    categorie: true,
  },
})

// Créer une fiche
const fiche = await prisma.fiche.create({
  data: {
    reference: generateFicheReference(count),
    demandeur_id: session.id,
    // ...
  },
})
```

## ?? Composants

### Header
Composant d''en-tête avec menu et infos utilisateur

```tsx
import Header from '@/components/Header'

<Header user={session} />
```

### StatCard
Carte de statistique pour le dashboard

```tsx
import StatCard from '@/components/StatCard'

<StatCard
  title="Total"
  value={42}
  icon={FileText}
  color="text-blue-600"
  bgColor="bg-blue-50"
/>
```

## ?? API Routes

### Structure d''une API route

```typescript
// app/api/example/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
    }

    // Logique métier
    const data = await prisma.example.findMany()

    return NextResponse.json(data)
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
```

### API Routes disponibles

| Route | Méthode | Description |
|-------|---------|-------------|
| `/api/auth/login` | POST | Connexion |
| `/api/auth/logout` | POST | Déconnexion |
| `/api/auth/change-password` | POST | Changer MDP |
| `/api/fiches` | GET, POST | CRUD fiches |
| `/api/fournisseurs` | GET | Liste fournisseurs |
| `/api/categories` | GET | Liste catégories |

## ?? Workflow de validation

### États d''une fiche

```
en_attente ? validee ? livree
           ? rejetee
```

### Étapes de validation

1. `soumission` - Demandeur crée la fiche
2. `validation_Direction_support` - Direction Support
3. `validation_Controle_Budget` - Contrôle Budgétaire
4. `validation_DGA` - Directrice Adjointe
5. `validation_DG` - Directeur Général
6. `livraison` - Marquage livraison

### Créer une validation

```typescript
await prisma.workflowValidation.create({
  data: {
    fiche_id: fiche.id,
    etape: 'validation_Direction_support',
    validateur_id: validateur.id,
    statut_etape: 'en_attente',
  },
})
```

## ?? Styling avec Tailwind

### Classes communes

```tsx
// Bouton primaire
<button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
  Action
</button>

// Carte
<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
  Contenu
</div>

// Badge de statut
<span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
  Validée
</span>
```

## ?? Tests et développement

### Lancer l''application

```bash
npm run dev          # Mode développement
npm run build        # Build production
npm run start        # Lancer en production
```

### Base de données

```bash
npx prisma studio    # Interface visuelle
npx prisma generate  # Générer le client
npx prisma db push   # Synchroniser le schéma
npm run seed         # Remplir avec données test
```

### Debugging

```typescript
// Logger dans la console serveur
console.log('Debug:', data)

// Logger côté client
console.log('Client:', data)
```

## ?? Conventions de code

### Nommage

- **Fichiers**: `kebab-case.tsx`
- **Composants**: `PascalCase`
- **Fonctions**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`

### Structure d''un composant

```tsx
'use client' // Si nécessaire

import { useState } from 'react'
import { Icon } from 'lucide-react'

interface ComponentProps {
  title: string
  onAction: () => void
}

export default function Component({ title, onAction }: ComponentProps) {
  const [state, setState] = useState(false)

  const handleClick = () => {
    // Logique
    onAction()
  }

  return (
    <div className="...">
      {/* JSX */}
    </div>
  )
}
```

## ?? Déploiement

### Variables d''environnement

Créer un fichier `.env.production`:

```env
DATABASE_URL="mysql://user:pass@host:3306/BOA_FED"
NEXTAUTH_SECRET="votre-secret-super-securise-production"
```

### Build

```bash
npm run build
npm start
```

## ?? Problèmes courants

### Erreur Prisma
```bash
npx prisma generate
npx prisma db push
```

### Erreur de session
Supprimer les cookies du navigateur

### Erreur de compilation
```bash
rm -rf .next
npm run dev
```

## ?? Ressources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs)

---

**Dernière mise à jour**: Novembre 2025
