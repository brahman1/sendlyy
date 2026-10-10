# Mise en ligne SEO — Sendlyy

## Avant le déploiement

```bash
npm ci
npm run check:seo
```

Le contrôle vérifie les pages canoniques, les métadonnées, les données structurées, le sitemap, les liens internes, les redirections, les pages `noindex`, les réponses 404 et la création d'une session Sendlyy.

## Après le déploiement

1. Vérifier que `https://sendlyy.net/sitemap.xml` répond en `200` et contient les 126 URL canoniques (14 pages dans 9 langues). Les dates des guides enrichis doivent correspondre à leur mise à jour réelle, pas à chaque build.
2. Dans Google Search Console, ouvrir **Sitemaps** et vérifier l'envoi `sitemap.xml` déjà présent. Ne pas supprimer un sitemap accepté ; ne le renvoyer que s'il est absent ou incorrect.
3. Utiliser **Inspection de l'URL** puis **Tester l'URL publiée** pour :
   - `https://sendlyy.net/`
   - `https://sendlyy.net/transfert-fichier-iphone-vers-pc`
   - `https://sendlyy.net/transfert-photo-iphone-pc`
   - `https://sendlyy.net/transfert-fichier-android-pc`
   - `https://sendlyy.net/alternative-airdrop-windows`
4. Demander l'indexation des pages prioritaires modifiées seulement après la réussite du test publié. Inclure `https://sendlyy.net/en/transfert-photo-iphone-pc` pour le guide anglais enrichi. Ne pas répéter les demandes sur une même URL : cela n'accélère pas l'exploration.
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

## Priorités issues de l'audit du 10 octobre 2026

Les données consultées couvrent le 10 août au 6 octobre : 4 clics, 186 impressions, CTR de 2,2 % et position moyenne de 28. Ce sont des clics Google, pas l'ensemble des visites ni des transferts réussis. Avec ce volume, les variations ne permettent pas de conclure à une tendance solide.

- Le guide photos iPhone vers PC a 64 impressions, aucun clic et une position moyenne de 46. C'est la première page à enrichir et suivre, notamment sur les recherches « sans iTunes » et « sans câble ».
- 82 pages sont découvertes mais non indexées. Ne pas créer davantage de variantes génériques : améliorer progressivement les guides existants avec des instructions propres à chaque sujet et à chaque langue.
- Les 12 anciennes URL avec redirection doivent rester redirigées. Une validation échouée de leur disparition ne justifie pas de supprimer les redirections HTTPS, www ou langues.
- L'ancienne erreur serveur du guide Android doit être contrôlée avec un test publié. `/app?lang=zh` doit fonctionner, mais `/app` reste volontairement non indexable : aucune demande d'indexation de l'interface de transfert.
- Le sitemap accepté comptait 126 pages lors de sa dernière lecture. Sa présence ne garantit pas que ces pages seront indexées.

Après publication, comparer les impressions, clics et requêtes des deux guides photos enrichis sur 28 jours. Contrôler séparément les visites dans Cloudflare ; ne pas les présenter comme des utilisateurs uniques ou des transferts réussis sans une mesure adaptée.

Une mesure des transferts réussis nécessiterait un choix explicite : compteur agrégé sans contenu, identifiant personnel ni nom de fichier, durée de conservation courte, et mise à jour de la confidentialité. Aucun outil externe de suivi n'est ajouté par ces modifications SEO.

Références : [rapport d'indexation Google](https://support.google.com/webmasters/answer/7440203?hl=fr) et [demande de nouvelle exploration](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=fr).
