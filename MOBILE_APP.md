# Application mobile Sendlyy

L'application iOS et Android vit à côté du site existant. Elle ne remplace aucun fichier de `public/` et n'entre pas dans le build Cloudflare.

## Fonctionnalités de la première version

- envoi téléphone vers ordinateur ;
- envoi téléphone vers téléphone ;
- réception téléphone depuis un ordinateur ou un autre téléphone ;
- création et affichage d'un QR code temporaire ;
- scan QR natif sur iOS et Android ;
- saisie manuelle du code à six chiffres ;
- sélection multiple de photos, vidéos et documents ;
- écriture progressive des fichiers reçus dans le cache natif ;
- export du fichier reçu avec la feuille de partage du système ;
- connexion WebRTC P2P directe, sans serveur TURN ;
- liens internes `sendlyy://join/123456`.

La signalisation continue de passer par les WebSockets de `sendlyy.net`. Les fichiers ne sont ni stockés ni relayés par Cloudflare.

## Structure

```text
mobile/                  interface et moteur WebRTC mobile
mobile-dist/             build généré, ignoré par Git
android/                 projet Android Studio
ios/                     projet Xcode
resources/               sources des icônes et de l'écran de lancement
capacitor.config.json    configuration Capacitor
vite.mobile.config.js    build mobile et proxy de développement
```

## Développement de l'interface

Prérequis : Node.js 22 ou supérieur.

```bash
npm install
npm run mobile:dev
```

Le serveur de développement utilise un proxy local vers `https://sendlyy.net` pour tester la création des sessions sans modifier les règles CORS du site.

## Synchroniser les projets natifs

```bash
npm run mobile:sync
```

Cette commande construit l'interface puis copie les ressources et met à jour les plugins dans `android/` et `ios/`.

## Android

Prérequis : Android Studio récent, Android SDK 36 et JDK 21 complet.

```bash
npm run mobile:android
```

Dans Android Studio, sélectionner un téléphone ou un émulateur puis lancer `app`. La compatibilité minimale est Android 8.0 (API 26), exigée par le scanner QR natif. Cela couvre notamment les appareils Google Pixel, Samsung, Xiaomi, Redmi, Poco, OnePlus, Oppo et Motorola encore sous Android 8 ou supérieur.

Pour produire un APK de test en ligne de commande :

```powershell
$env:JAVA_HOME='C:\chemin\vers\un\jdk-21-complet'
$env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"
cd android
.\gradlew.bat assembleDebug
```

## iOS

La compilation iOS nécessite macOS avec Xcode. Depuis le Mac :

```bash
npm install
npm run mobile:sync
npm run mobile:ios
```

Dans Xcode : sélectionner l'équipe de signature, connecter un iPhone, puis lancer la cible `App`. La version minimale configurée est iOS 15.

## Configuration de production

- identifiant d'application : `net.sendlyy.app` ;
- API : `https://sendlyy.net` ;
- signalisation : `wss://sendlyy.net` ;
- ICE : STUN Google uniquement ;
- TURN : absent volontairement.

Si une connexion directe échoue, l'application demande de placer les appareils sur le même Wi-Fi. Il ne faut pas ajouter TURN sans mettre à jour la promesse de confidentialité.

## Vérifications avant publication

Tester au minimum :

- Pixel et Xiaomi réels ;
- iPhone sous la version iOS minimale et une version récente ;
- téléphone vers ordinateur ;
- téléphone vers téléphone ;
- Wi-Fi identique puis Wi-Fi vers réseau mobile ;
- fichiers de 1 Mo, 100 Mo et 1 Go ;
- sélection multiple ;
- refus de l'autorisation caméra ;
- interruption réseau et verrouillage de l'écran ;
- export vers Fichiers, Photos et une application tierce.

Les transferts doivent rester au premier plan. iOS et Android peuvent suspendre le WebView lorsque l'application est mise en arrière-plan pendant une longue durée.
