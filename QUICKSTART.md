# ?? Guide de Démarrage Rapide - BOA FED

## Installation en 5 minutes

### 1. Vérifier XAMPP
Assurez-vous que **XAMPP** est lancé avec **MySQL** actif sur le port 3306.

### 2. Vérifier la base de données
La base `BOA_FED` doit exister dans MySQL. Si ce n''est pas le cas:
```sql
CREATE DATABASE BOA_FED;
```

### 3. Lancer l''application
```bash
cd d:\code\BOA\boa_fed
npm run dev
```

### 4. Accéder à l''application
Ouvrez votre navigateur sur: **http://localhost:3000**

### 5. Se connecter
**Compte Administrateur:**
- Matricule: `ADMIN001`
- Mot de passe: `Pass1234`

**Compte Demandeur:**
- Matricule: `MR1617`
- Mot de passe: `Pass1234`

> À la première connexion, vous devrez changer votre mot de passe.

## ?? Que pouvez-vous faire actuellement ?

### En tant qu''Administrateur (ADMIN001)
? Voir toutes les statistiques globales  
? Accéder à la page d''administration  
? Voir la liste de tous les utilisateurs  
? Se déconnecter  

### En tant que Demandeur (MR1617)
? Voir vos statistiques personnelles  
? Voir la liste des fiches (vide pour l''instant)  
? Se déconnecter  

## ?? Prochaines fonctionnalités à venir

1. **Création de fiches** - Les demandeurs pourront créer des fiches de dépenses
2. **Validation des fiches** - Les validateurs pourront approuver/rejeter
3. **Upload de fichiers** - Joindre des documents aux fiches
4. **Gestion complète admin** - Créer/modifier utilisateurs, services, etc.
5. **Exports PDF/Excel** - Générer des rapports

## ?? Commandes utiles

```bash
# Voir la base de données visuellement
npx prisma studio

# Regénérer les données initiales
npm run seed

# Arrêter le serveur de dev
Ctrl + C dans le terminal
```

## ?? En cas de problème

### L''application ne démarre pas
- Vérifiez que MySQL est lancé dans XAMPP
- Vérifiez le fichier `.env` (doit contenir DATABASE_URL)
- Relancez: `npx prisma generate`

### Erreur de connexion
- Vérifiez que la base `BOA_FED` existe
- Testez la connexion MySQL avec phpMyAdmin

### Session expirée
- Supprimez les cookies du navigateur
- Reconnectez-vous

## ? Fonctionnalités actuelles

| Fonctionnalité | État |
|----------------|------|
| ?? Authentification | ? Opérationnelle |
| ?? Changement mot de passe | ? Opérationnelle |
| ?? Dashboard | ? Opérationnel |
| ?? Gestion utilisateurs | ?? Liste uniquement |
| ?? Création fiches | ? À développer |
| ? Validation fiches | ? À développer |
| ?? Upload fichiers | ? À développer |
| ?? Export PDF | ? À développer |
| ?? Export Excel | ? À développer |

## ?? Bon développement !

L''application est prête à être utilisée et développée davantage.
Consultez le fichier `PROGRESS.md` pour voir la liste complète des tâches restantes.
