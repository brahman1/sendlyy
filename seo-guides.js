// Topic-specific guides: keep instructions aligned with the actual transfer UI.
const photoPath = '/transfert-photo-iphone-pc';
const updatedAt = '2026-10-10';

const fr = {
  updatedAt,
  title: 'Transférer des photos iPhone vers PC sans câble ni iTunes',
  heading: 'Comment transférer vos photos iPhone vers un PC ?',
  description: 'Envoyez des photos de votre iPhone vers Windows avec Sendlyy : même Wi-Fi, QR code ou code à six chiffres, aperçu et téléchargement sur le PC, sans iTunes.',
  lead: 'Vous voulez récupérer quelques photos sur votre PC sans vous les envoyer par e-mail ? Ouvrez Sendlyy sur les deux appareils connectés au même réseau Wi-Fi. Le PC reçoit, l’iPhone envoie : aucun compte Sendlyy ni câble USB n’est nécessaire.',
  steps: [
    ['Sur le PC : choisir Recevoir', 'Ouvrez Sendlyy dans le navigateur de votre PC et choisissez Recevoir. Gardez cette page ouverte : elle affiche un QR code et un code temporaire à six chiffres.'],
    ['Sur l’iPhone : rejoindre le PC', 'Scannez le QR code avec l’iPhone et ouvrez le lien proposé. Vous pouvez aussi ouvrir Sendlyy sur l’iPhone, choisir Envoyer et saisir le code affiché sur le PC.'],
    ['Sélectionner, envoyer puis télécharger', 'Sur l’iPhone, sélectionnez les photos souhaitées et lancez l’envoi. Gardez les deux pages ouvertes jusqu’à la fin. Sur le PC, vérifiez les aperçus disponibles puis téléchargez les fichiers reçus.']
  ],
  sections: [
    { title: 'Avant de commencer', paragraphs: ['Pour un premier essai, envoyez une seule photo. Une fois le transfert terminé, essayez plusieurs images.'], bullets: ['Connectez l’iPhone et le PC au même réseau Wi-Fi.', 'Gardez les navigateurs au premier plan et les appareils éveillés.', 'Sur le PC, choisissez Recevoir ; sur l’iPhone, choisissez Envoyer.', 'Utilisez le code de la session actuellement ouverte, pas celui d’un ancien transfert.'] },
    { title: 'Récupérer plusieurs photos sur Windows', paragraphs: ['Les fichiers arrivent dans la page de réception, mais leur arrivée ne remplace pas le téléchargement sur votre ordinateur. Utilisez le bouton de téléchargement de chaque fichier ou Télécharger tout lorsque plusieurs fichiers ont été reçus.', 'Si le navigateur demande une autorisation pour plusieurs téléchargements, vérifiez son message. Avant de fermer la session, assurez-vous que vos photos sont bien enregistrées sur le PC.'] },
    { title: 'HEIC, JPEG et qualité des photos', paragraphs: ['Sendlyy transmet les fichiers sélectionnés sans appliquer lui-même de compression d’image. Le fichier fourni par le sélecteur de l’iPhone peut toutefois dépendre de vos réglages et du mode de sélection : ne considérez pas le transfert comme une garantie de récupération de l’original de la photothèque.', 'Un fichier peut être reçu même si son format ne permet pas d’aperçu dans votre navigateur. Si une photo HEIC ne s’ouvre pas sur le PC, vérifiez sa compatibilité avec votre visionneuse ou choisissez une version JPEG avant l’envoi.'] },
    { title: 'La connexion ou l’envoi ne démarre pas ?', paragraphs: ['Vérifiez d’abord le réseau Wi-Fi et que le PC est toujours sur la page de réception. Un Wi-Fi invité ou d’entreprise peut empêcher les appareils de communiquer entre eux. Un VPN peut également perturber la connexion.', 'Recréez une session si le code a expiré. Si un gros lot échoue, réessayez avec une seule photo en gardant Safari ouvert. Sendlyy n’utilise pas de relais TURN : certains réseaux restrictifs ne permettent donc pas le transfert direct.'], links: [{ label: 'Dépanner la connexion entre appareils', href: '/depannage-connexion-webrtc' }] },
    { title: 'Quand choisir une autre méthode ?', paragraphs: ['Sendlyy est conçu pour des transferts ponctuels entre appareils. Ce n’est pas une sauvegarde automatique de toute votre photothèque, ni un service de stockage à retrouver après la fermeture de la session. Pour archiver une bibliothèque entière, préférez une solution de sauvegarde adaptée.', 'Vous souhaitez envoyer des documents plutôt que des photos ? Consultez le guide consacré aux fichiers iPhone vers PC.'], links: [{ label: 'Transférer des fichiers iPhone vers PC', href: '/transfert-fichier-iphone-vers-pc' }] }
  ],
  faq: [
    ['Faut-il installer iTunes ?', 'Non. Le parcours Sendlyy fonctionne dans les navigateurs des deux appareils, sans installation d’iTunes.'],
    ['Puis-je envoyer sans scanner le QR code ?', 'Oui. Choisissez Envoyer sur l’iPhone et saisissez le code à six chiffres visible sur le PC qui reçoit.'],
    ['Mes photos passent-elles par un stockage cloud Sendlyy ?', 'Non. Les fichiers passent directement entre les appareils via WebRTC. Le service de signalisation établit la connexion mais ne stocke pas vos photos.'],
    ['Pourquoi faut-il laisser Safari ouvert ?', 'Un changement d’application ou la mise en veille peut interrompre un transfert. Gardez les deux pages actives jusqu’à la confirmation de fin.'],
    ['Puis-je envoyer les photos à un PC sur un autre réseau ?', 'Ce guide concerne le même réseau Wi-Fi. Sans relais TURN, une connexion entre réseaux différents n’est pas garantie.']
  ]
};

const en = {
  updatedAt,
  eyebrow: 'IPHONE PHOTOS → PC',
  title: 'Transfer iPhone photos to a PC without a cable or iTunes',
  heading: 'How to transfer iPhone photos to a Windows PC',
  description: 'Send iPhone photos to Windows with Sendlyy using the same Wi-Fi, a QR code or six-digit code. Preview received images and download them on your PC without iTunes.',
  lead: 'Need a few photos on your PC without emailing them to yourself? Open Sendlyy on both devices connected to the same Wi-Fi network. Your PC receives and your iPhone sends, with no Sendlyy account or USB cable required.',
  steps: [
    ['On your PC: choose Receive', 'Open Sendlyy in your PC browser and choose Receive. Keep that page open: it displays a QR code and a temporary six-digit code.'],
    ['On your iPhone: connect to the PC', 'Scan the QR code on your iPhone and open the suggested link. Alternatively, open Sendlyy on the iPhone, choose Send and enter the code displayed on the receiving PC.'],
    ['Select, send and download your photos', 'Select the photos on your iPhone and start sending. Keep both pages open until the transfer finishes. On your PC, check any available previews and download the received files.']
  ],
  sections: [
    { title: 'Before you start', paragraphs: ['Try one photo first. After a successful transfer, try a larger selection.'], bullets: ['Connect your iPhone and PC to the same Wi-Fi network.', 'Keep both browsers in the foreground and both devices awake.', 'Choose Receive on the PC and Send on the iPhone.', 'Use the code from the current receiving session, not an older transfer.'] },
    { title: 'Download several photos on Windows', paragraphs: ['Receiving files in the page does not automatically save them permanently on your computer. Use each file’s download button, or Download all when several files have arrived.', 'If your browser asks for permission to download multiple files, check its prompt. Before closing the session, make sure your photos have been saved on your PC.'] },
    { title: 'HEIC, JPEG and photo quality', paragraphs: ['Sendlyy transfers the selected files without applying its own image compression. However, the file supplied by the iPhone picker can depend on your settings and selection method. This is not a guarantee that you will retrieve the original file from your photo library.', 'A file can still be received when its format cannot be previewed in your browser. If a HEIC photo will not open on your PC, check your image viewer’s compatibility or select a JPEG version before sending.'] },
    { title: 'Connection or transfer not starting?', paragraphs: ['Check the Wi-Fi network first and make sure the PC is still on its receiving page. Guest or workplace Wi-Fi can prevent devices from communicating. A VPN may also interfere.', 'Create a new session if the code has expired. If a large batch fails, try a single photo while keeping Safari open. Sendlyy does not use a TURN relay, so some restrictive networks cannot establish a direct transfer.'], links: [{ label: 'Troubleshoot the device connection', href: '/en/depannage-connexion-webrtc' }] },
    { title: 'When to use a different method', paragraphs: ['Sendlyy is for occasional device-to-device transfers. It is not an automatic backup of your entire photo library or storage you can retrieve after closing the session. Use a suitable backup solution to archive a whole library.', 'Need to send documents instead? Read the iPhone files to PC guide.'], links: [{ label: 'Transfer iPhone files to a PC', href: '/en/transfert-fichier-iphone-vers-pc' }] }
  ],
  faq: [
    ['Do I need to install iTunes?', 'No. The Sendlyy workflow runs in both devices’ browsers without installing iTunes.'],
    ['Can I connect without scanning the QR code?', 'Yes. Choose Send on your iPhone and enter the six-digit code shown on the receiving PC.'],
    ['Are my photos stored in the Sendlyy cloud?', 'No. Files travel directly between devices over WebRTC. Signaling establishes the connection but does not store your photos.'],
    ['Why should I keep Safari open?', 'Switching apps or putting a device to sleep can interrupt a transfer. Keep both pages active until completion is confirmed.'],
    ['Can I send to a PC on another network?', 'This guide is for devices on the same Wi-Fi. Without a TURN relay, a connection between different networks is not guaranteed.']
  ]
};

// Per-language guide content lives in seo-guides/<lang>.js (one object per guide path).
// The hand-written photo guides above keep priority for fr and en.
const fs = require('node:fs');
const path = require('node:path');

const GUIDE_CONTENT = { fr: { [photoPath]: fr }, en: { [photoPath]: en } };
const directory = path.join(__dirname, 'seo-guides');
for (const file of fs.existsSync(directory) ? fs.readdirSync(directory) : []) {
  const match = file.match(/^([a-z]{2})\.js$/);
  if (!match) continue;
  const lang = match[1];
  GUIDE_CONTENT[lang] = { ...require(path.join(directory, file)), ...(GUIDE_CONTENT[lang] || {}) };
}

module.exports = GUIDE_CONTENT;
