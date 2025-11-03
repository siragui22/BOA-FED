# BOA FED - Fiche d''Engagement de Dépenses

Application web interne pour la gestion des fiches de dépenses de la Bank Of Africa Mer Rouge.

## ?? Installation et Configuration

### Prérequis
- Node.js 18+ 
- MySQL (via XAMPP)
- Base de données `BOA_FED` créée dans MySQL

### 1. Installation des dépendances
```bash
npm install
```

### 2. Configuration de l''environnement
Le fichier `.env` est déjà configuré avec :
- Base de données: `mysql://root:@localhost:3306/BOA_FED`
- Secret JWT pour l''authentification

### 3. Initialisation de la base de données
```bash
# Générer le client Prisma
npx prisma generate

# Pousser le schéma vers MySQL
npx prisma db push

# Remplir avec les données initiales
npm run seed
```

### 4. Lancer l''application
```bash
npm run dev
```

L''application sera accessible sur : http://localhost:3000

## ?? Comptes par défaut

### Administrateur
- **Matricule**: `ADMIN001`
- **Mot de passe**: `Pass1234`
- **Rôle**: Administrateur
- **Service**: Service IT

### Demandeur
- **Matricule**: `MR1617`
- **Mot de passe**: `Pass1234`
- **Rôle**: Demandeur
- **Service**: Moyens Généraux

> ?? À la première connexion, vous serez obligé de changer votre mot de passe.

## ?? Fonctionnalités

### ? Fonctionnalités implémentées

#### Authentification
- ? Page de connexion avec matricule/mot de passe
- ? Changement obligatoire du mot de passe à la première connexion
- ? Système de session JWT sécurisé
- ? Middleware de protection des routes
- ? Déconnexion

#### Dashboard
- ? Statistiques par rôle (Total, En attente, Validées, Rejetées, Livrées)
- ? Vue adaptée selon le rôle (Admin, Demandeur, Validateur)
- ? Liste des fiches récentes
- ? Navigation responsive

#### Administration
- ? Page d''administration réservée aux admins
- ? Gestion des utilisateurs (liste)
- ? Statistiques globales

#### Base de données
- ? Schéma Prisma complet
- ? Relations entre tables
- ? Seed avec données initiales (rôles, services, catégories, fournisseurs)

### ?? Fonctionnalités à développer

#### Gestion des fiches (Demandeur)
- [ ] Créer une nouvelle fiche
- [ ] Upload de fichiers (capture mail, PDF)
- [ ] Modifier une fiche (si non validée)
- [ ] Consulter le détail d''une fiche
- [ ] Marquer une fiche comme "Livrée"

#### Workflow de validation
- [ ] Interface de validation pour les validateurs
- [ ] Ajouter des observations par étape
- [ ] Validation/Rejet des fiches
- [ ] Notifications visuelles (badges)
- [ ] Historique des validations

#### Administration complète
- [ ] Créer un nouvel utilisateur
- [ ] Modifier un utilisateur
- [ ] Réinitialiser le mot de passe
- [ ] CRUD des services
- [ ] CRUD des fournisseurs
- [ ] CRUD des catégories
- [ ] Logs et historique des actions

#### Exports et rapports
- [ ] Export PDF d''une fiche complète
- [ ] Export Excel des listes de fiches
- [ ] Filtres avancés
- [ ] Statistiques et graphiques

#### Gestion des fichiers
- [ ] Upload de fichiers (capture mail, factures, FED PDF)
- [ ] Téléchargement des fichiers
- [ ] Visualisation des PDF
- [ ] Limitation de taille et types de fichiers

## ??? Architecture

### Structure du projet
```
boa_fed/
+-- app/
¦   +-- (pages principales)
¦   +-- api/
¦   ¦   +-- auth/
¦   ¦       +-- login/
¦   ¦       +-- logout/
¦   ¦       +-- change-password/
¦   +-- dashboard/
¦   +-- admin/
¦   ¦   +-- users/
¦   +-- login/
¦   +-- first-login/
+-- components/
¦   +-- Header.tsx
¦   +-- StatCard.tsx
+-- lib/
¦   +-- auth.ts (fonctions d''authentification)
¦   +-- prisma.ts (client Prisma)
¦   +-- types.ts (types TypeScript)
+-- prisma/
¦   +-- schema.prisma (schéma de base de données)
¦   +-- seed.ts (données initiales)
+-- public/
¦   +-- uploads/ (fichiers uploadés)
+-- middleware.ts (protection des routes)
```

### Stack technique
- **Framework**: Next.js 14 (App Router)
- **Base de données**: MySQL via Prisma ORM
- **Authentification**: JWT avec jose + bcryptjs
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **PDF**: jsPDF
- **Excel**: xlsx

## ?? Sécurité

- Mots de passe hashés avec bcrypt (10 rounds)
- Sessions JWT avec expiration 24h
- Middleware de protection des routes
- Validation côté serveur
- Cookies HttpOnly
- Changement obligatoire du mot de passe à la première connexion

## ?? Rôles et permissions

### Administrateur (Service IT)
- Accès à toutes les fonctionnalités
- Gestion des utilisateurs, services, fournisseurs
- Vue globale de toutes les fiches
- Consultation des logs

### Demandeur (Moyens Généraux)
- Créer des fiches de dépenses
- Consulter ses propres fiches
- Marquer les fiches comme livrées

### Validateurs
- **Direction Support**: Première validation
- **Contrôle Budgétaire**: Validation budgétaire
- **Directrice Adjointe (DGA)**: Validation hiérarchique
- **Directeur Général (DG)**: Validation finale

Chaque validateur peut :
- Voir les fiches en attente de sa validation
- Valider ou rejeter avec observations
- Consulter l''historique des validations

## ?? Workflow de validation

1. **Soumission**: Le demandeur crée une fiche
2. **Direction Support**: Première validation
3. **Contrôle Budgétaire**: Validation budgétaire
4. **DGA**: Validation de la Directrice Adjointe
5. **DG**: Validation finale du Directeur Général
6. **Livraison**: Marquage après réception

## ?? Scripts disponibles

```bash
npm run dev          # Lancer en mode développement
npm run build        # Build de production
npm run start        # Lancer en production
npm run seed         # Remplir la base avec les données initiales
npx prisma studio    # Interface visuelle de la base de données
npx prisma generate  # Générer le client Prisma
```

## ?? Dépannage

### Erreur de connexion à MySQL
Vérifiez que XAMPP est lancé et que MySQL fonctionne sur le port 3306.

### Tables non créées
Exécutez : `npx prisma db push`

### Problème de session
Supprimez les cookies du navigateur et reconnectez-vous.

## ?? Contact

Projet développé pour la Bank Of Africa Mer Rouge
Service IT - Gestion interne

---

**Version**: 1.0.0  
**Dernière mise à jour**: Novembre 2025
