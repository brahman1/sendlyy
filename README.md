# 📡 Sendlyy

> Transférez vos fichiers de votre téléphone à votre ordinateur **en quelques secondes** — sans câble, sans cloud, sans compte.

[![Node](https://img.shields.io/badge/Node.js-%3E%3D18-brightgreen)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

---

## ✨ Fonctionnement

1. Ouvrez `https://sendlyy.net/app` sur votre ordinateur
2. Scannez le QR Code avec votre téléphone
3. Choisissez un fichier et **glissez vers le haut**
4. Le fichier apparaît instantanément sur l'ordinateur

Le transfert est **100% P2P via WebRTC** — aucun fichier ne passe par le serveur.

---

## 🚀 Production Cloudflare Workers

La production repose uniquement sur Cloudflare :

- **Workers Static Assets** sert l’interface et les 126 pages HTML pré-rendues ;
- **Durable Objects** isole les sessions temporaires et relaie la signalisation WebSocket ;
- les fichiers restent transférés directement entre les navigateurs avec WebRTC ;
- aucune requête de production ne dépend de Render.

Premier déploiement :

```bash
npm install
npx wrangler login
npm run deploy:cloudflare
```

Ajoutez ensuite `sendlyy.net` et `www.sendlyy.net` dans **Workers & Pages → sendlyy → Settings → Domains & Routes**. Ne retirez les anciens enregistrements Render qu’après avoir contrôlé le domaine Cloudflare. La procédure complète se trouve dans [`CLOUDFLARE_DEPLOYMENT.md`](CLOUDFLARE_DEPLOYMENT.md).

---

## 🛠️ Développement local

```bash
npm install
node server.js
# Ouvrez http://localhost:3000
```

Pour reproduire exactement l’environnement Cloudflare :

```bash
npm run dev:cloudflare
```

---

## 📁 Structure du projet

```
sendlyy/
├── server.js           # Serveur Express + signaling WebSocket
├── package.json
├── wrangler.jsonc      # Configuration Workers, assets et Durable Objects
├── worker/index.js     # Routes Cloudflare et signalisation WebSocket
├── .env.example        # Template variables d'environnement
├── .gitignore
└── public/
    ├── landing.html    # Page d'accueil SEO (/)
    ├── app.html        # Interface ordinateur (/app)
    ├── sender.html     # Interface téléphone (/s/:roomId)
    ├── i18n.js         # Traductions 9 langues, sans géolocalisation IP
    ├── content.css     # Styles des guides et pages de confiance
    ├── ads.txt         # Vendeurs publicitaires autorisés (vide par défaut)
    └── og-image.png    # Image Open Graph (réseaux sociaux)
├── seo-pages.js        # Contenu SSR des guides, pages légales et d'aide
├── scripts/build-cloudflare.js # Pré-rendu du site pour Workers
├── scripts/cloudflare-check.js # Test local Worker + WebSockets
└── scripts/seo-check.js        # Contrôles automatisés des signaux SEO
```

---

## 🌍 Langues supportées

🇫🇷 Français · 🇬🇧 English · 🇪🇸 Español · 🇩🇪 Deutsch · 🇧🇷 Português · 🇮🇹 Italiano · 🇨🇳 中文 · 🇯🇵 日本語 · 🇸🇦 العربية

*La langue de Sendlyy s'adapte aux préférences du navigateur et au fuseau horaire, sans service externe de géolocalisation IP.*

---

## 🔒 Sécurité & Vie privée

- **Aucun fichier** ne transite par le serveur
- **Chiffrement E2E** WebRTC (DTLS/SRTP)
- **Aucun compte** requis
- **Sessions éphémères** : nettoyage automatique après 15 minutes

## 🔎 Référencement Google

Exécutez `npm run check:seo` avant chaque déploiement, puis suivez la procédure de `GOOGLE_SEARCH_CONSOLE.md` après la mise en ligne.

---

## 📄 Licence

MIT — libre d'utilisation, de modification et de distribution.
