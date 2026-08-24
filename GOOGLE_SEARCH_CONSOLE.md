# Mise en ligne SEO — Sendlyy

## Avant le déploiement

```bash
npm ci
npm run check:seo
```

Le contrôle vérifie les pages canoniques, les métadonnées, les données structurées, le sitemap, les liens internes, les redirections, les pages `noindex`, les réponses 404 et la création d'une session Sendlyy.

## Après le déploiement

1. Vérifier que `https://sendlyy.net/sitemap.xml` répond en `200` et contient les 10 URLs canoniques.
2. Dans Google Search Console, ouvrir **Sitemaps**, supprimer l'ancien envoi si nécessaire puis envoyer `sitemap.xml`.
3. Utiliser **Inspection de l'URL** puis **Tester l'URL publiée** pour :
   - `https://sendlyy.net/`
   - `https://sendlyy.net/transfert-fichier-iphone-vers-pc`
   - `https://sendlyy.net/transfert-photo-iphone-pc`
   - `https://sendlyy.net/transfert-fichier-android-pc`
   - `https://sendlyy.net/alternative-airdrop-windows`
4. Demander l'indexation de ces pages seulement après la réussite du test publié.
5. Vérifier ensuite les rapports **Pages**, **HTTPS**, **Core Web Vitals**, **Actions manuelles** et **Problèmes de sécurité**.

## États Search Console attendus

- `http://sendlyy.net/`, `http://www.sendlyy.net/` et `https://www.sendlyy.net/` doivent rester classés comme pages avec redirection. C'est normal : seule `https://sendlyy.net/` est canonique.
- Les anciennes URLs terminées par `.html`, avec slash final ou avec `?lang=` redirigent vers leur URL propre et ne doivent pas être indexées séparément.
- `/app` et `/s/{code}` restent volontairement en `noindex` car ce sont des interfaces ou sessions temporaires. Les sessions ne sont pas bloquées par `robots.txt`, afin que Google puisse lire ce signal.
- Une URL `404` renvoie un vrai statut `404` et un signal `noindex`.

## AdSense et mesure d'audience

Le site ne publie actuellement aucun identifiant AdSense fictif et `ads.txt` ne déclare aucun vendeur. Avant d'activer une régie publicitaire ou un outil de mesure :

1. utiliser uniquement les identifiants réels du compte ;
2. mettre à jour `public/ads.txt` ;
3. mettre à jour la politique de confidentialité ;
4. ajouter le mécanisme de consentement requis selon les pays ciblés.

L'indexation et le classement restent des décisions de Google. Une configuration valide facilite l'exploration, mais ne garantit ni un délai ni une position.
