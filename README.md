# 📡 DropLocal

> Transférez vos fichiers de votre téléphone à votre ordinateur **en quelques secondes** — sans câble, sans cloud, sans compte.

[![Node](https://img.shields.io/badge/Node.js-%3E%3D18-brightgreen)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

---

## ✨ Fonctionnement

1. Ouvrez `https://votre-domaine.com/app` sur votre ordinateur
2. Scannez le QR Code avec votre téléphone
3. Choisissez un fichier et **glissez vers le haut**
4. Le fichier apparaît instantanément sur l'ordinateur

Le transfert est **100% P2P via WebRTC** — aucun fichier ne passe par le serveur.

---

## 🚀 Déploiement en ligne (Render.com)

### 1. Créer un repo GitHub

```bash
git init
git add .
git commit -m "init DropLocal"
git remote add origin https://github.com/VOTRE_NOM/droplocal.git
git push -u origin main
```

### 2. Déployer sur Render.com

1. Allez sur [render.com](https://render.com) → **New → Web Service**
2. Connectez votre repo GitHub
3. Render détecte automatiquement le `render.yaml`
4. Ajoutez la variable d'environnement :
   ```
   DOMAIN=https://VOTRE-NOM.onrender.com
   ```
   (remplacez par votre vraie URL Render, ou votre domaine custom)
5. Cliquez **Deploy**

### 3. Domaine custom (optionnel)

Dans Render → Settings → Custom Domains, ajoutez votre domaine.
Mettez à jour `DOMAIN=https://votre-domaine.com`.

---

## 🛠️ Développement local

```bash
npm install
node server.js
# Ouvrez http://localhost:3000
```

Pour tester avec votre téléphone sur le même Wi-Fi, trouvez votre IP locale :
```bash
# Windows
ipconfig
# Mac/Linux
ifconfig | grep inet
```

Puis définissez `DOMAIN=http://192.168.X.X:3000` dans un fichier `.env` :
```bash
# Copiez le template
copy .env.example .env
# Éditez .env avec votre IP locale
```

---

## 📁 Structure du projet

```
droplocal/
├── server.js           # Serveur Express + signaling WebSocket
├── package.json
├── render.yaml         # Configuration déploiement Render.com
├── .env.example        # Template variables d'environnement
├── .gitignore
└── public/
    ├── landing.html    # Page d'accueil SEO (/)
    ├── app.html        # Interface ordinateur (/app)
    ├── sender.html     # Interface téléphone (/s/:roomId)
    ├── privacy.html    # Politique de confidentialité (/privacy)
    ├── i18n.js         # Traductions 9 langues
    └── og-image.png    # Image Open Graph (réseaux sociaux)
```

---

## 🌍 Langues supportées

🇫🇷 Français · 🇬🇧 English · 🇪🇸 Español · 🇩🇪 Deutsch · 🇧🇷 Português · 🇮🇹 Italiano · 🇨🇳 中文 · 🇯🇵 日本語 · 🇸🇦 العربية

---

## 💰 Monétisation (Google AdSense)

DropLocal intègre des emplacements publicitaires stratégiquement placés sans détériorer l'expérience utilisateur :

1. **Fichier `public/ads.txt`** : Éditez ce fichier et remplacez `pub-0000000000000000` par votre propre Publisher ID Google AdSense.
2. **Activation du Script AdSense** : Dans les fichiers HTML (`landing.html`, `app.html`, `sender.html`), décommentez la balise `<script>` dans le `<head>` avec votre Publisher ID :
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-VOTRE_ID" crossorigin="anonymous"></script>
   ```
3. **Slots configurés** :
   - Landing page (Hero Leaderboard 728x90, In-Feed, Bottom Leaderboard)
   - Interface PC (Rectangle 300x250 sous le QR code + bannière sous les fichiers)
   - Interface Mobile (Bannière mobile non-intrusive 320x50)

---

## 🔒 Sécurité & Vie privée

- **Aucun fichier** ne transite par le serveur
- **Chiffrement E2E** WebRTC (DTLS/SRTP)
- **Aucune donnée personnelle** collectée
- **Sessions éphémères** : auto-détruites après 10 minutes

---

## 📄 Licence

MIT — libre d'utilisation, de modification et de distribution.
