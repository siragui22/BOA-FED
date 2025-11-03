# ?? TODO - Fonctionnalités à développer

## ?? Priorité HAUTE

### Workflow de Validation
- [ ] **Page de validation pour validateurs**
  - [ ] Interface liste des fiches à valider
  - [ ] Filtrage par étape
  - [ ] Bouton "Valider" avec modal
  - [ ] Bouton "Rejeter" avec modal
  - [ ] Champ observation obligatoire
  - [ ] Confirmation avant action

- [ ] **Logique de validation**
  - [ ] Créer automatiquement toutes les étapes à la création
  - [ ] Identifier le validateur suivant selon l''étape
  - [ ] Mise à jour du statut global
  - [ ] Envoi de notifications (badge)
  - [ ] Historique complet

- [ ] **Notifications**
  - [ ] Badge compteur sur header
  - [ ] Liste déroulante des notifications
  - [ ] Marquer comme lu
  - [ ] Toast en temps réel

### Gestion des Fichiers
- [ ] **Upload de fichiers**
  - [ ] Composant FileUpload réutilisable
  - [ ] Drag & drop
  - [ ] Validation type/taille
  - [ ] Preview avant upload
  - [ ] Barre de progression

- [ ] **API Route Upload**
  - [ ] POST /api/upload
  - [ ] Validation côté serveur
  - [ ] Stockage dans public/uploads
  - [ ] Génération nom unique
  - [ ] Enregistrement en DB

- [ ] **Galerie de fichiers**
  - [ ] Affichage par fiche
  - [ ] Prévisualisation PDF/Images
  - [ ] Téléchargement
  - [ ] Suppression (avec confirmation)

## ?? Priorité MOYENNE

### Administration Complète

#### CRUD Utilisateurs
- [ ] **Création**
  - [ ] Formulaire avec validation
  - [ ] Génération matricule automatique
  - [ ] Sélection service et rôle
  - [ ] Email optionnel
  - [ ] MDP par défaut "Pass1234"

- [ ] **Modification**
  - [ ] Page d''édition
  - [ ] Changement de service/rôle
  - [ ] Activation/Désactivation

- [ ] **Suppression**
  - [ ] Modal de confirmation
  - [ ] Vérification si l''utilisateur a des fiches
  - [ ] Soft delete ou hard delete

- [ ] **Réinitialisation MDP**
  - [ ] Bouton "Réinitialiser"
  - [ ] Retour à "Pass1234"
  - [ ] Forcer changement (first_login = true)

#### CRUD Services
- [ ] Liste des services
- [ ] Créer un service
- [ ] Modifier un service
- [ ] Supprimer un service

#### CRUD Fournisseurs
- [ ] Liste des fournisseurs
- [ ] Créer un fournisseur (nom, email, tel, adresse)
- [ ] Modifier un fournisseur
- [ ] Supprimer un fournisseur

#### CRUD Catégories
- [ ] Liste des catégories
- [ ] Créer une catégorie
- [ ] Modifier une catégorie
- [ ] Supprimer une catégorie

### Exports et Rapports

#### Export PDF
- [ ] **Fiche individuelle**
  - [ ] Template professionnel
  - [ ] Logo BOA
  - [ ] Toutes les informations
  - [ ] Tableau des montants
  - [ ] Historique des validations
  - [ ] Zone de signatures

- [ ] **Bouton d''export**
  - [ ] Sur page détail fiche
  - [ ] Génération côté serveur ou client
  - [ ] Nom de fichier: `FED-2025-00001.pdf`

#### Export Excel
- [ ] **Liste de fiches**
  - [ ] Export de la liste filtrée
  - [ ] Colonnes personnalisables
  - [ ] Format .xlsx

- [ ] **Rapports mensuels**
  - [ ] Statistiques par mois
  - [ ] Total dépenses
  - [ ] Répartition par service
  - [ ] Répartition par fournisseur

### Gestion des Fiches

#### Modification de fiche
- [ ] **Édition possible si:**
  - [ ] Statut = en_attente
  - [ ] Aucune validation commencée
  - [ ] Ou si admin

- [ ] **Page d''édition**
  - [ ] Formulaire pré-rempli
  - [ ] Mêmes validations que création
  - [ ] Bouton "Enregistrer"

#### Marquage livraison
- [ ] **Bouton "Marquer comme livrée"**
  - [ ] Visible si statut = validee
  - [ ] Accessible au demandeur et admin
  - [ ] Changement statut ? livree
  - [ ] Date de livraison

#### Suppression de fiche
- [ ] Supprimer si en_attente uniquement
- [ ] Modal de confirmation
- [ ] Suppression des fichiers associés

## ?? Priorité BASSE

### UX/UI Améliorations

#### Filtres et recherche
- [ ] **Barre de recherche globale**
  - [ ] Recherche par référence
  - [ ] Recherche par article
  - [ ] Recherche par fournisseur

- [ ] **Filtres avancés**
  - [ ] Par statut (multiple)
  - [ ] Par service
  - [ ] Par fournisseur
  - [ ] Par catégorie
  - [ ] Par période (date début/fin)
  - [ ] Par montant (min/max)

#### Pagination
- [ ] Composant Pagination réutilisable
- [ ] Sélection taille de page
- [ ] Navigation première/dernière page
- [ ] Affichage "X-Y sur Z"

#### Tri
- [ ] Tri par colonne (clic sur header)
- [ ] Ordre croissant/décroissant
- [ ] Indicateur visuel

#### Interface
- [ ] Mode sombre
- [ ] Préférences utilisateur
- [ ] Raccourcis clavier
- [ ] Tooltips sur actions
- [ ] Loading skeletons
- [ ] Animations de transition

### Statistiques avancées

#### Dashboard amélioré
- [ ] **Graphiques**
  - [ ] Évolution mensuelle (Chart.js)
  - [ ] Répartition par statut (pie chart)
  - [ ] Top 5 fournisseurs
  - [ ] Dépenses par service

- [ ] **Widgets**
  - [ ] Montant total du mois
  - [ ] Fiches en retard
  - [ ] Temps moyen de validation
  - [ ] Taux d''approbation

#### Rapports
- [ ] Rapport annuel
- [ ] Export statistiques PDF
- [ ] Comparaison année N vs N-1
- [ ] Prévisionnel budgétaire

### Sécurité et Logs

#### Historique des actions
- [ ] Table `audit_logs` en DB
- [ ] Enregistrement de toutes les actions
- [ ] Qui, quoi, quand
- [ ] Page admin pour consulter
- [ ] Filtres par utilisateur/action/date

#### Permissions granulaires
- [ ] Système de permissions
- [ ] Rôles personnalisables
- [ ] Affectation par utilisateur
- [ ] Vérification dans middleware

#### Sécurité
- [ ] Rate limiting sur API
- [ ] Protection CSRF
- [ ] Validation stricte inputs
- [ ] Sanitization des données
- [ ] 2FA optionnel

### Performance

#### Optimisations
- [ ] Mise en cache avec Redis
- [ ] Lazy loading des images
- [ ] Code splitting
- [ ] Server-side rendering optimisé
- [ ] Index DB supplémentaires

#### Monitoring
- [ ] Logs structurés
- [ ] Monitoring performances
- [ ] Alertes erreurs
- [ ] Dashboard admin monitoring

### Intégrations

#### Email
- [ ] Notifications par email
- [ ] Templates email
- [ ] SMTP configuration
- [ ] File d''attente emails

#### Active Directory
- [ ] Intégration LDAP/AD
- [ ] SSO (Single Sign-On)
- [ ] Synchronisation utilisateurs

#### Backup
- [ ] Backup automatique DB
- [ ] Backup fichiers uploads
- [ ] Restoration facile
- [ ] Planification (cron)

## ?? Roadmap

### Version 1.1 (Court terme - 1 mois)
- ? Création et gestion fiches
- ? Workflow validation
- ? Upload fichiers
- ? CRUD admin complet

### Version 1.2 (Moyen terme - 2 mois)
- ? Exports PDF/Excel
- ? Filtres et recherche
- ? Statistiques avancées
- ? Notifications

### Version 2.0 (Long terme - 3-6 mois)
- ? Intégration email
- ? Mode sombre
- ? Rapports avancés
- ? Mobile app

---

**Légende:**
- ? Complété
- ? En cours
- [ ] À faire
- ? Annulé/Reporté
