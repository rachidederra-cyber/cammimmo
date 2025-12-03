# CAMMIMMO Backend & Configuration

## Vue d'ensemble
L'application a été migrée vers une architecture Fullstack.
- **Frontend** : React + Vite (inchangé visuellement)
- **Backend** : Node.js + Express
- **Base de données** : SQLite (fichier local `dev.db` persisté) + Prisma ORM

## Fonctionnalités Automatisées
1.  **Sauvegarde Automatique** : Toutes les modifications (Propriétés, Utilisateurs, Messages, Notifications) sont instantanément enregistrées dans la base de données `dev.db`.
2.  **PWA** : Configurée pour être installable sur mobile avec mise en cache offline.
3.  **Notifications** : Persistantes et liées aux utilisateurs.

## Commandes

### Lancer le projet (Dev)
Pour lancer à la fois le Serveur API et le Frontend :
```bash
npm run dev
```
- Frontend : http://localhost:5173
- Backend API : http://localhost:5000

### Déploiement
1.  Construire l'application :
    ```bash
    npm run build
    ```
2.  Le dossier `dist/` sera créé.
3.  Le serveur est configuré pour servir ce dossier `dist/` en production.
4.  Sur votre serveur externe (VPS, Heroku, Render, etc.), lancez :
    ```bash
    npm start
    ```
    (Assurez-vous d'avoir `dev.db` ou de configurer une autre base de données via `DATABASE_URL`).

## Base de Données
- Le fichier de base de données est `dev.db` à la racine.
- Pour voir/éditer la base de données manuellement, vous pouvez utiliser "Prisma Studio" :
    ```bash
    npx prisma studio
    ```
