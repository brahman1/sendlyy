# Migration définitive de Sendlyy vers Cloudflare

Sendlyy est configuré comme un **Cloudflare Worker** avec **Static Assets** et **Durable Objects**. Render n’est plus nécessaire au fonctionnement du site.

## 1. Vérifier puis déployer

Depuis le dossier du projet :

```bash
npm install
npm test
npx wrangler login
npm run deploy:cloudflare
```

Le premier déploiement crée le Worker `sendlyy` et la classe Durable Object `Room`. Les déploiements suivants réutilisent ces ressources.

## 2. Ajouter les domaines personnalisés

Dans le tableau de bord Cloudflare :

1. Ouvrir **Workers & Pages** puis le Worker **sendlyy**.
2. Ouvrir **Settings → Domains & Routes → Add**.
3. Choisir **Custom domain** et ajouter `sendlyy.net`.
4. Ajouter également `www.sendlyy.net`.

Le Worker redirige automatiquement toutes les URL `www` vers le domaine principal en conservant le chemin et les paramètres.

## 3. Basculer sans coupure

1. Garder Render actif pendant la création du domaine personnalisé Cloudflare.
2. Vérifier `https://sendlyy.net/api/version` : la réponse doit contenir `"platform":"cloudflare-workers"`.
3. Tester la page d’accueil, `/app`, la création d’une session et la connexion du téléphone.
4. Vérifier `robots.txt`, `sitemap.xml` et une page de guide.
5. Supprimer seulement ensuite les anciens DNS ou domaines personnalisés liés à Render.
6. Désactiver le service Render une fois les contrôles terminés.

## 4. Déploiements automatiques depuis GitHub

Dans **Workers & Pages → Create → Import a repository**, connecter `brahman1/droplocal`, sélectionner le fichier `wrangler.jsonc` et utiliser :

- commande de build : `npm run build`
- commande de déploiement : `npx wrangler deploy`

Cloudflare exécutera ensuite chaque déploiement depuis la branche `main`. Le workflow IndexNow attend que `/api/version` expose le commit GitHub avant de notifier les moteurs de recherche.

## 5. Retour arrière

Tant que Render n’a pas été supprimé, un retour arrière consiste à retirer temporairement les domaines personnalisés du Worker et à rétablir l’ancien DNS. Après validation complète de Cloudflare, Render peut être supprimé définitivement.
