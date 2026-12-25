const fs = require('node:fs');
const path = require('node:path');
const SITE_ORIGIN = 'https://sendlyy.net';
const SITE_NAME = 'Sendlyy';
const UPDATED_AT = '2026-08-24';
const GUIDE_CONTENT = require('./seo-guides');
const { I18N } = require('./public/i18n');
const { COPY, PAGE_KEYS } = require('./public/content-i18n');
const { PRIVACY } = require('./privacy-i18n');
const LANGUAGES = ['fr', 'en', 'es', 'de', 'pt', 'it', 'zh', 'ja', 'ar'];
const LANGUAGE_NAMES = { fr: 'Français', en: 'English', es: 'Español', de: 'Deutsch', pt: 'Português', it: 'Italiano', zh: '中文', ja: '日本語', ar: 'العربية' };
const LANGUAGE_LOCALES = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', de: 'de-DE', pt: 'pt-PT', it: 'it-IT', zh: 'zh-CN', ja: 'ja-JP', ar: 'ar' };

const pages = [
  {
    path: '/transfert-fichier-iphone-vers-pc',
    kind: 'guide',
    title: 'Transférer des fichiers iPhone vers PC sans câble',
    description: 'Guide pour transférer des fichiers d’un iPhone vers un PC Windows avec Sendlyy, sans câble USB, sans iTunes et sans stockage cloud.',
    eyebrow: 'Guide iPhone → PC',
    heading: 'Transférer des fichiers d’un iPhone vers un PC sans câble',
    lead: 'Sendlyy relie Safari sur votre iPhone au navigateur de votre PC. Les fichiers sont envoyés directement entre les deux appareils avec WebRTC : aucun compte et aucun téléversement préalable dans un cloud.',
    steps: [
      ['Ouvrir Sendlyy sur le PC', 'Depuis le PC qui doit recevoir les fichiers, ouvrez l’application Sendlyy. Un QR code et un lien de connexion apparaissent.'],
      ['Scanner le QR code avec l’iPhone', 'Ouvrez l’appareil photo de l’iPhone, visez le QR code puis touchez la notification pour ouvrir la page dans Safari.'],
      ['Choisir et envoyer les fichiers', 'Sélectionnez les documents, photos ou vidéos, puis lancez l’envoi. Gardez les deux pages ouvertes jusqu’à la fin du transfert.']
    ],
    sections: [
      {
        title: 'Quels fichiers peut-on transférer ?',
        paragraphs: ['Le sélecteur de fichiers d’iOS permet d’envoyer des documents depuis l’app Fichiers ainsi que des photos et vidéos accessibles sur l’iPhone. Le fichier reçu conserve son format d’origine.'],
        bullets: ['Documents PDF et bureautiques', 'Archives ZIP et fichiers téléchargés', 'Photos HEIC, JPEG ou PNG', 'Vidéos enregistrées sur l’iPhone']
      },
      {
        title: 'Pourquoi utiliser cette méthode ?',
        paragraphs: ['Il n’est pas nécessaire d’installer iTunes, de connecter un câble ou de créer un compte. Le navigateur sert d’interface sur les deux appareils et WebRTC chiffre le transport des données.', 'Pour un transfert stable, utilisez un Wi-Fi fiable, empêchez la mise en veille des appareils et laissez les deux onglets ouverts.']
      },
      {
        title: 'Si l’iPhone ne se connecte pas',
        paragraphs: ['Actualisez la page du PC pour obtenir un nouveau QR code, vérifiez que Safari est à jour et désactivez temporairement les modes d’économie d’énergie qui suspendent les onglets en arrière-plan. Un réseau d’entreprise ou un VPN peut aussi limiter les connexions WebRTC.']
      }
    ],
    faq: [
      ['Faut-il installer iTunes ?', 'Non. Le transfert se fait depuis Safari sur l’iPhone et un navigateur récent sur le PC.'],
      ['Les fichiers passent-ils par le serveur Sendlyy ?', 'Non. Le serveur met les appareils en relation, mais le contenu des fichiers est transmis directement par WebRTC.'],
      ['Puis-je envoyer plusieurs fichiers ?', 'Oui. Vous pouvez sélectionner plusieurs éléments et les envoyer au cours de la même session.']
    ],
    related: ['/transfert-photo-iphone-pc', '/transfert-video-iphone-pc', '/alternative-airdrop-windows']
  },
  {
    path: '/transfert-photo-iphone-pc',
    kind: 'guide',
    title: 'Transférer des photos iPhone vers PC sans iTunes',
    description: 'Transférez les photos et vidéos de votre iPhone vers un PC dans leur format d’origine, sans iTunes, sans câble et sans cloud.',
    eyebrow: 'Photos iPhone → PC',
    heading: 'Transférer des photos d’un iPhone vers un PC sans iTunes',
    lead: 'Pour récupérer rapidement quelques photos ou une sélection complète, Sendlyy permet de choisir les médias sur l’iPhone puis de les recevoir dans le navigateur du PC, sans synchroniser toute la photothèque.',
    steps: [
      ['Afficher le QR code sur le PC', 'Ouvrez Sendlyy sur le PC et gardez la page visible pendant le transfert.'],
      ['Ouvrir la session sur l’iPhone', 'Scannez le QR code avec l’appareil photo puis ouvrez le lien proposé dans Safari.'],
      ['Sélectionner les photos', 'Touchez le sélecteur, choisissez les photos ou vidéos souhaitées et lancez l’envoi vers le PC.']
    ],
    sections: [
      {
        title: 'Photos originales et formats Apple',
        paragraphs: ['Sendlyy ne recompresse pas les fichiers pendant le transfert. Une photo HEIC reste donc un fichier HEIC et une vidéo conserve son format source. Vérifiez simplement que votre logiciel Windows sait ouvrir le format reçu.']
      },
      {
        title: 'Transférer une grande sélection',
        paragraphs: ['Commencez par une petite sélection pour vérifier la connexion. Pour un lot important, gardez Safari au premier plan et empêchez l’iPhone de se verrouiller. Le temps nécessaire dépend principalement de la taille des médias et de la qualité du réseau.'],
        bullets: ['Fermer les téléchargements lourds en parallèle', 'Rester à portée du point d’accès Wi-Fi', 'Conserver la page de réception ouverte', 'Vérifier l’espace disponible sur le PC']
      },
      {
        title: 'Où retrouver les photos sur Windows ?',
        paragraphs: ['Chaque élément reçu apparaît sur la page du PC avec un bouton de téléchargement. Le navigateur l’enregistre ensuite dans le dossier de téléchargements configuré sur Windows, sauf si vous choisissez un autre emplacement.']
      }
    ],
    faq: [
      ['La qualité des photos est-elle réduite ?', 'Non. Sendlyy transmet le fichier choisi sans appliquer de compression supplémentaire.'],
      ['Les photos sont-elles conservées en ligne ?', 'Non. Sendlyy ne stocke pas les photos sur son serveur.'],
      ['Le format HEIC est-il accepté ?', 'Oui. Le fichier peut être envoyé tel quel ; sa lecture dépend ensuite des logiciels installés sur le PC.']
    ],
    related: ['/transfert-fichier-iphone-vers-pc', '/transfert-video-iphone-pc', '/transfert-fichier-android-pc']
  },
  {
    path: '/transfert-fichier-android-pc',
    kind: 'guide',
    title: 'Transférer des fichiers Android vers PC sans câble',
    description: 'Guide simple pour envoyer des fichiers, photos et vidéos d’un téléphone Android vers un PC via le navigateur, sans câble ni cloud.',
    eyebrow: 'Android → PC',
    heading: 'Transférer des fichiers Android vers un PC sans câble',
    lead: 'Sendlyy fonctionne dans Chrome et les navigateurs Android modernes. Le téléphone choisit les fichiers, le PC les reçoit, et le transfert s’effectue directement entre les appareils avec WebRTC.',
    steps: [
      ['Lancer la réception sur le PC', 'Ouvrez l’application Sendlyy sur le PC pour générer une session temporaire et son QR code.'],
      ['Scanner avec Android', 'Utilisez l’appareil photo ou le lecteur de QR code du téléphone pour ouvrir la session dans le navigateur.'],
      ['Sélectionner puis envoyer', 'Choisissez les fichiers dans le gestionnaire Android et confirmez l’envoi. Téléchargez-les ensuite depuis la page du PC.']
    ],
    sections: [
      {
        title: 'Compatible avec les fichiers Android courants',
        paragraphs: ['Le choix des fichiers est assuré par Android. Vous pouvez donc parcourir les téléchargements, documents et médias autorisés par votre téléphone.'],
        bullets: ['Photos et captures d’écran', 'Vidéos et enregistrements audio', 'PDF et documents', 'Archives et autres fichiers téléchargés']
      },
      {
        title: 'Sans application Android à installer',
        paragraphs: ['Le navigateur suffit. Cette approche évite d’ajouter une application permanente et fonctionne sur de nombreuses marques, notamment Samsung, Google Pixel, Xiaomi, OnePlus et Motorola, dès lors que le navigateur prend en charge WebRTC.']
      },
      {
        title: 'Résoudre un échec de connexion',
        paragraphs: ['Générez un nouveau QR code, vérifiez que les deux navigateurs sont à jour et essayez sans VPN. Certains réseaux publics ou professionnels filtrent WebRTC ; un réseau personnel est généralement plus simple pour établir la connexion.']
      }
    ],
    faq: [
      ['Faut-il activer le Bluetooth ?', 'Non. La connexion utilise les technologies réseau du navigateur, pas le Bluetooth.'],
      ['Une application est-elle nécessaire ?', 'Non. Un navigateur Android moderne suffit.'],
      ['Puis-je envoyer des fichiers du PC vers Android ?', 'Oui. Sendlyy prend aussi en charge le transfert dans l’autre sens pendant une session compatible.']
    ],
    related: ['/transfert-fichier-iphone-vers-pc', '/transfert-photo-iphone-pc', '/aide']
  },
  {
    path: '/alternative-airdrop-windows',
    kind: 'guide',
    title: 'Alternative à AirDrop pour Windows, iPhone et Android',
    description: 'Découvrez une alternative web à AirDrop pour transférer des fichiers entre iPhone, Android, Windows et Mac sans installer d’application.',
    eyebrow: 'Alternative à AirDrop',
    heading: 'Une alternative à AirDrop pour Windows et Android',
    lead: 'AirDrop est excellent dans l’écosystème Apple. Pour échanger un fichier entre un iPhone et Windows, ou entre Android et Mac, Sendlyy propose une solution dans le navigateur fondée sur un QR code et WebRTC.',
    steps: [
      ['Ouvrir l’appareil récepteur', 'Lancez Sendlyy dans le navigateur de l’appareil qui doit recevoir les fichiers.'],
      ['Connecter l’autre appareil', 'Scannez le QR code ou ouvrez le lien de session sur le second appareil.'],
      ['Envoyer directement', 'Choisissez les fichiers puis confirmez l’envoi. Le contenu n’est pas déposé dans un espace cloud Sendlyy.']
    ],
    sections: [
      {
        title: 'AirDrop et Sendlyy : deux usages différents',
        paragraphs: ['AirDrop est intégré aux appareils Apple et reste le choix naturel entre un iPhone, un iPad et un Mac. Sendlyy vise surtout les échanges entre plateformes lorsque l’un des appareils utilise Windows ou Android.'],
        bullets: ['AirDrop : intégré à Apple et disponible hors navigateur', 'Sendlyy : accessible par URL sur plusieurs systèmes', 'AirDrop : réservé aux appareils Apple compatibles', 'Sendlyy : aucun compte Sendlyy à créer']
      },
      {
        title: 'Aucun lien public à partager',
        paragraphs: ['Une session Sendlyy est temporaire. Contrairement à un service de dépôt de fichiers, vous ne créez pas un lien public durable vers une copie hébergée. Les deux appareils doivent rester connectés pendant l’échange.']
      },
      {
        title: 'Quand choisir une autre solution ?',
        paragraphs: ['Si le destinataire n’est pas disponible au même moment, un service cloud ou une pièce jointe peut être plus adapté. Pour une sauvegarde complète de téléphone, utilisez plutôt l’outil de sauvegarde du fabricant. Sendlyy est conçu pour les transferts ponctuels et directs.']
      }
    ],
    faq: [
      ['Sendlyy remplace-t-il toutes les fonctions d’AirDrop ?', 'Non. Sendlyy répond au besoin de transfert direct de fichiers dans le navigateur, notamment entre systèmes différents.'],
      ['Est-ce compatible avec Windows 11 ?', 'Oui, avec un navigateur récent prenant en charge WebRTC.'],
      ['Faut-il créer un compte ?', 'Non. Les sessions sont temporaires et aucun compte Sendlyy n’est requis.']
    ],
    related: ['/transfert-fichier-iphone-vers-pc', '/transfert-fichier-android-pc', '/comparatif-localsend-pairdrop-snapdrop']
  },
  {
    path: '/aide',
    kind: 'support',
    title: 'Aide et dépannage des transferts',
    description: 'Solutions aux problèmes de connexion, QR code, navigateur, réseau et téléchargement pendant un transfert Sendlyy.',
    eyebrow: 'Centre d’aide',
    heading: 'Résoudre un problème de transfert Sendlyy',
    lead: 'La plupart des problèmes viennent d’une session expirée, d’un navigateur suspendu ou d’un réseau qui filtre WebRTC. Suivez ces contrôles dans l’ordre.',
    steps: [
      ['Créer une nouvelle session', 'Actualisez la page de réception afin d’obtenir un nouveau QR code. Les anciennes sessions expirent automatiquement.'],
      ['Garder les deux pages actives', 'Laissez les deux onglets ouverts et empêchez temporairement la mise en veille du téléphone.'],
      ['Tester le réseau et le navigateur', 'Mettez les navigateurs à jour, coupez le VPN et essayez un autre réseau si la connexion reste bloquée.']
    ],
    sections: [
      {
        title: 'Le QR code indique une session expirée',
        paragraphs: ['Revenez sur l’appareil récepteur, actualisez la page et scannez le nouveau QR code. Un code ancien ne peut pas recréer une salle déjà supprimée.']
      },
      {
        title: 'Les appareils ne se connectent pas',
        paragraphs: ['Vérifiez que JavaScript est activé et que les navigateurs prennent en charge WebRTC. Les VPN, pare-feu stricts, réseaux invités et réseaux professionnels peuvent empêcher la connexion directe.'],
        bullets: ['Essayer Chrome, Edge ou Safari à jour', 'Désactiver temporairement le VPN', 'Éviter le mode économie d’énergie', 'Créer une nouvelle session avant chaque nouvel essai']
      },
      {
        title: 'Le fichier est envoyé mais introuvable',
        paragraphs: ['Sur l’appareil récepteur, utilisez le bouton de téléchargement associé au fichier. Vérifiez ensuite le dossier Téléchargements et les éventuelles demandes d’autorisation affichées par le navigateur.']
      }
    ],
    faq: [
      ['Combien de temps une session reste-t-elle disponible ?', 'Les sessions sont temporaires et sont nettoyées automatiquement. Créez-en une nouvelle si le QR code est ancien.'],
      ['Pourquoi la connexion se coupe-t-elle sur mobile ?', 'Le système peut suspendre Safari ou Chrome lorsque l’écran se verrouille ou qu’un autre onglet reste longtemps au premier plan.'],
      ['Où signaler un bug ?', 'Utilisez la page Contact pour accéder au suivi public du projet et décrire les étapes permettant de reproduire le problème.']
    ],
    related: ['/contact', '/transfert-fichier-iphone-vers-pc', '/transfert-fichier-android-pc']
  },
  {
    path: '/a-propos',
    kind: 'about',
    title: 'À propos de Sendlyy',
    description: 'Découvrez le fonctionnement de Sendlyy, son usage de WebRTC et ses choix de confidentialité pour le transfert direct de fichiers.',
    eyebrow: 'À propos',
    heading: 'Un outil simple pour transférer sans cloud Sendlyy',
    lead: 'Sendlyy est une application web de transfert ponctuel entre appareils. Son objectif est de réduire les étapes : ouvrir, connecter avec un QR code, choisir les fichiers et envoyer.',
    sections: [
      {
        title: 'Comment fonctionne le service ?',
        paragraphs: ['Le serveur crée une salle temporaire et transmet les messages nécessaires pour mettre les navigateurs en relation. Le contenu des fichiers circule ensuite par le canal de données WebRTC ; il n’est pas stocké par le serveur Sendlyy.']
      },
      {
        title: 'Ce que Sendlyy est conçu pour faire',
        paragraphs: ['Le service convient aux transferts ponctuels entre ordinateurs, téléphones et tablettes disposant d’un navigateur moderne.'],
        bullets: ['Partager des documents entre appareils personnels', 'Récupérer des photos sans câble', 'Échanger entre iOS, Android, Windows et macOS', 'Éviter la création d’un compte pour un transfert ponctuel']
      },
      {
        title: 'Ce que Sendlyy ne remplace pas',
        paragraphs: ['Sendlyy n’est ni une sauvegarde, ni un espace de stockage, ni un lien de téléchargement permanent. Les deux appareils doivent participer à la session au moment du transfert.']
      }
    ],
    faq: [
      ['Sendlyy conserve-t-il une copie des fichiers ?', 'Non. Le service n’offre pas de stockage de fichiers.'],
      ['Le transfert est-il chiffré ?', 'WebRTC chiffre les communications entre les navigateurs pendant le transport.'],
      ['Quels systèmes sont compatibles ?', 'La compatibilité dépend surtout du navigateur. Les versions récentes de Chrome, Edge et Safari prennent en charge les fonctions nécessaires.']
    ],
    related: ['/privacy', '/aide', '/contact']
  },
  {
    path: '/privacy',
    kind: 'legal',
    title: 'Politique de confidentialité',
    description: 'Politique de confidentialité de Sendlyy : données techniques, sessions WebRTC, stockage local et services d’infrastructure.',
    eyebrow: 'Confidentialité',
    heading: 'Politique de confidentialité',
    lead: 'Sendlyy ne demande pas de compte et ne stocke pas le contenu des fichiers transférés. Cette page décrit les données techniques nécessaires au fonctionnement du service.',
    sections: [
      {
        title: 'Fichiers transférés',
        paragraphs: ['Le contenu des fichiers est transmis entre les navigateurs au moyen de WebRTC. Sendlyy ne reçoit pas une copie destinée au stockage et ne propose pas d’historique de fichiers.']
      },
      {
        title: 'Sessions et signalisation',
        paragraphs: ['Le serveur traite un identifiant de session temporaire et les messages techniques nécessaires pour connecter les appareils. Ces informations sont supprimées lorsque la session expire.']
      },
      {
        title: 'Données techniques et infrastructure',
        paragraphs: ['Comme tout service web, l’hébergeur et le réseau de diffusion peuvent traiter des informations techniques telles que l’adresse IP, la date, l’URL demandée et le navigateur afin d’acheminer les requêtes, maintenir la sécurité et diagnostiquer les incidents.', 'Sendlyy utilise Render pour l’hébergement applicatif, Cloudflare pour l’accès au domaine et un serveur STUN de Google pour aider les navigateurs à établir une connexion WebRTC. Le serveur STUN ne reçoit pas le contenu des fichiers.']
      },
      {
        title: 'Stockage dans le navigateur',
        paragraphs: ['Le choix de langue peut être conservé dans le stockage local du navigateur. Sendlyy n’installe pas de cookie publicitaire ou de mesure d’audience dans sa configuration actuelle.']
      },
      {
        title: 'Vos choix',
        paragraphs: ['Vous pouvez effacer le stockage local depuis les réglages du navigateur et fermer la page pour mettre fin à une session. N’envoyez pas de fichiers dont vous n’avez pas le droit de disposer ou de partager.']
      }
    ],
    faq: [],
    related: ['/a-propos', '/terms', '/contact']
  },
  {
    path: '/terms',
    kind: 'legal',
    title: 'Conditions d’utilisation',
    description: 'Conditions d’utilisation de Sendlyy : objet du service, responsabilités, disponibilité et règles applicables aux transferts.',
    eyebrow: 'Conditions',
    heading: 'Conditions d’utilisation',
    lead: 'En utilisant Sendlyy, vous acceptez d’employer le service de manière licite et de rester responsable des fichiers que vous sélectionnez et partagez.',
    sections: [
      {
        title: 'Objet du service',
        paragraphs: ['Sendlyy fournit une interface web qui aide deux navigateurs à établir une session temporaire de transfert. Le service ne constitue pas un espace de sauvegarde et ne garantit pas la conservation d’un fichier après la session.']
      },
      {
        title: 'Utilisation autorisée',
        paragraphs: ['Vous devez disposer des droits nécessaires sur les contenus envoyés et respecter la loi ainsi que les droits des tiers. Il est interdit d’utiliser le service pour diffuser un contenu illicite, malveillant ou destiné à compromettre un appareil ou un réseau.']
      },
      {
        title: 'Responsabilité de l’utilisateur',
        paragraphs: ['Vous choisissez les destinataires, vérifiez les fichiers avant l’envoi et conservez vos propres sauvegardes. Fermez la session si le QR code ou le lien a été partagé avec une personne non souhaitée.']
      },
      {
        title: 'Disponibilité et compatibilité',
        paragraphs: ['Le fonctionnement dépend du navigateur, du réseau et des appareils utilisés. Le service peut évoluer, être interrompu pour maintenance ou ne pas fonctionner sur un réseau qui bloque WebRTC.']
      },
      {
        title: 'Confidentialité et contact',
        paragraphs: ['Le traitement des données techniques est décrit dans la politique de confidentialité. Pour signaler un problème, utilisez la page Contact.']
      }
    ],
    faq: [],
    related: ['/privacy', '/contact', '/aide']
  },
  {
    path: '/contact',
    kind: 'support',
    title: 'Contact et signalement de problème',
    description: 'Contactez le projet Sendlyy pour signaler un bug, proposer une amélioration ou demander de l’aide sur un transfert.',
    eyebrow: 'Contact',
    heading: 'Contacter le projet Sendlyy',
    lead: 'Pour obtenir de l’aide, signaler un bug ou proposer une amélioration, utilisez le suivi public du projet. Ne joignez jamais un fichier personnel ou confidentiel à votre signalement.',
    sections: [
      {
        title: 'Signaler un problème technique',
        paragraphs: ['Décrivez l’appareil émetteur, l’appareil récepteur, les navigateurs utilisés et l’étape exacte où le transfert s’arrête. Ces informations permettent de reproduire le problème sans accéder à vos fichiers.'],
        bullets: ['Système et version du navigateur', 'Message d’erreur visible', 'Étapes pour reproduire le problème', 'Présence éventuelle d’un VPN ou d’un réseau professionnel']
      },
      {
        title: 'Canal de contact',
        paragraphs: ['Le suivi des demandes est disponible sur GitHub. Les échanges y sont publics : retirez toute donnée personnelle avant de publier.'],
        links: [{ label: 'Ouvrir un ticket sur GitHub', href: 'https://github.com/brahman1/droplocal/issues' }]
      },
      {
        title: 'Avant de signaler un bug',
        paragraphs: ['Consultez la page d’aide, créez une nouvelle session et réessayez avec des navigateurs à jour. Cette vérification résout les sessions expirées et de nombreux blocages liés au réseau.']
      }
    ],
    faq: [],
    related: ['/aide', '/privacy', '/a-propos']
  }
];

pages.push(
  {
    path: '/transfert-fichier-pc-telephone', kind: 'guide',
    title: 'Transférer des fichiers PC vers téléphone sans câble',
    description: 'Envoyez des fichiers d’un PC vers un téléphone Android ou un iPhone avec un QR code, sans câble, compte ni stockage cloud.',
    eyebrow: 'PC → téléphone', heading: 'Transférer des fichiers d’un PC vers un téléphone',
    lead: 'Sendlyy connecte le navigateur du PC à celui du téléphone avec un QR code. Vous pouvez ensuite envoyer directement des documents, photos ou archives sans installer d’application.',
    steps: [['Ouvrir Sendlyy sur le téléphone', 'Lancez la réception dans le navigateur du téléphone afin d’afficher une session temporaire.'], ['Connecter le PC', 'Ouvrez le lien de session ou scannez le QR code avec l’autre appareil.'], ['Choisir les fichiers du PC', 'Sélectionnez les fichiers, envoyez-les puis téléchargez-les sur le téléphone.']],
    sections: [{ title: 'Compatible avec Android et iPhone', paragraphs: ['Le transfert fonctionne dans un navigateur récent. Le téléphone enregistre chaque fichier selon les règles de téléchargement d’Android ou d’iOS.'] }, { title: 'Préserver la connexion', paragraphs: ['Gardez les deux pages ouvertes et évitez la mise en veille pendant l’envoi. Pour de gros fichiers, utilisez un Wi-Fi stable.'], bullets: ['Aucun compte', 'Pas de câble USB', 'Pas de copie dans le cloud Sendlyy'] }],
    faq: [['Une application mobile est-elle requise ?', 'Non, un navigateur compatible suffit.'], ['Puis-je envoyer plusieurs fichiers ?', 'Oui, sélectionnez plusieurs éléments avant de lancer le transfert.']],
    related: ['/transfert-fichier-android-pc', '/transfert-fichier-iphone-vers-pc', '/depannage-connexion-webrtc']
  },
  {
    path: '/transfert-fichier-android-iphone', kind: 'guide',
    title: 'Transférer des fichiers Android vers iPhone',
    description: 'Transférez directement des fichiers entre Android et iPhone depuis leurs navigateurs, sans compte, câble ou application dédiée.',
    eyebrow: 'Android ↔ iPhone', heading: 'Transférer des fichiers entre Android et iPhone',
    lead: 'Sendlyy crée une session temporaire entre les deux navigateurs pour contourner les limites de compatibilité entre Android et iOS.',
    steps: [['Créer la session sur le téléphone récepteur', 'Ouvrez Sendlyy sur l’appareil qui doit recevoir les fichiers.'], ['Relier le second téléphone', 'Scannez le QR code ou ouvrez le lien de session.'], ['Envoyer et télécharger', 'Choisissez les fichiers puis enregistrez-les sur le téléphone récepteur.']],
    sections: [{ title: 'Un pont entre iOS et Android', paragraphs: ['La sélection et l’enregistrement des fichiers utilisent les fonctions natives du navigateur de chaque téléphone.'] }, { title: 'Conseils pour les photos et vidéos', paragraphs: ['Gardez l’écran actif, commencez par un petit lot et vérifiez l’espace disponible sur l’appareil récepteur.'] }],
    faq: [['Le Bluetooth est-il nécessaire ?', 'Non, Sendlyy utilise une connexion WebRTC entre les navigateurs.'], ['Les fichiers sont-ils recompressés ?', 'Non, le fichier sélectionné conserve son format.']],
    related: ['/transfert-photo-iphone-pc', '/transfert-fichier-android-pc', '/aide']
  },
  {
    path: '/partage-texte-entre-appareils', kind: 'guide',
    title: 'Partager du texte entre téléphone et PC',
    description: 'Copiez et partagez rapidement du texte, des liens ou des notes entre un téléphone et un PC avec une session Sendlyy temporaire.',
    eyebrow: 'Texte entre appareils', heading: 'Partager du texte entre un téléphone et un PC',
    lead: 'La fonction texte de Sendlyy permet d’envoyer une note ou un lien à l’autre appareil sans se l’envoyer par e-mail ni le publier dans un service cloud.',
    steps: [['Créer une session', 'Ouvrez Sendlyy sur l’appareil de destination.'], ['Connecter l’autre appareil', 'Utilisez le QR code ou le lien temporaire.'], ['Coller et envoyer le texte', 'Saisissez le texte, envoyez-le puis copiez-le sur l’appareil destinataire.']],
    sections: [{ title: 'Pour les liens, notes et codes courts', paragraphs: ['Le partage de texte est pratique pour une URL longue, une adresse ou une note que vous souhaitez retrouver immédiatement sur un autre appareil.'] }, { title: 'Ne partagez pas de secret', paragraphs: ['Même si la session est temporaire, évitez d’envoyer des mots de passe, clés privées ou données dont la divulgation serait critique.'] }],
    faq: [['Le texte est-il conservé ?', 'La fonction est destinée à une session temporaire, pas à l’archivage.'], ['Faut-il créer un compte ?', 'Non.']],
    related: ['/transfert-fichier-pc-telephone', '/aide', '/privacy']
  },
  {
    path: '/depannage-connexion-webrtc', kind: 'guide',
    title: 'Dépanner une connexion WebRTC pour un transfert',
    description: 'Résolvez les problèmes de connexion WebRTC, QR code, VPN, pare-feu ou mise en veille lors d’un transfert de fichiers Sendlyy.',
    eyebrow: 'Dépannage WebRTC', heading: 'Résoudre un problème de connexion WebRTC',
    lead: 'Une connexion qui reste en attente provient généralement d’une session expirée, d’un onglet suspendu ou d’un réseau qui filtre les échanges directs.',
    steps: [['Créer un nouveau QR code', 'Actualisez l’appareil récepteur et utilisez uniquement le nouveau code.'], ['Garder les navigateurs actifs', 'Désactivez temporairement la mise en veille et laissez les deux onglets visibles.'], ['Tester sans filtre réseau', 'Coupez le VPN et essayez un réseau personnel si le pare-feu bloque WebRTC.']],
    sections: [{ title: 'Vérifier le navigateur', paragraphs: ['Utilisez une version récente de Chrome, Edge ou Safari et autorisez JavaScript.'] }, { title: 'Vérifier le réseau', paragraphs: ['Les réseaux invités, professionnels ou certains VPN peuvent empêcher la négociation WebRTC.'], bullets: ['Réessayer sur un Wi-Fi personnel', 'Désactiver temporairement le VPN', 'Créer une nouvelle session après chaque essai'] }],
    faq: [['Pourquoi le QR code expire-t-il ?', 'Les sessions sont volontairement temporaires et nettoyées automatiquement.'], ['Pourquoi le transfert s’arrête-t-il quand l’écran se verrouille ?', 'Le système mobile peut suspendre le navigateur en arrière-plan.']],
    related: ['/aide', '/transfert-fichier-pc-telephone', '/transfert-fichier-android-iphone']
  },
  {
    // Full localized content (with the comparison table) lives in seo-guides/<lang>.js.
    path: '/comparatif-localsend-pairdrop-snapdrop', kind: 'guide',
    title: 'Sendlyy, LocalSend, PairDrop ou Snapdrop : lequel choisir ?',
    description: 'Comparatif honnête de quatre outils gratuits de transfert local : installation, détection des appareils, hors ligne, réseaux bloqués.',
    eyebrow: 'Comparatif', heading: 'Sendlyy, LocalSend, PairDrop ou Snapdrop : lequel choisir ?',
    lead: 'Quatre outils gratuits envoient des fichiers sans câble ni cloud. Ils ne répondent pas aux mêmes besoins.',
    steps: [['Décider si vous pouvez installer une application', 'Sans installation possible, choisissez un outil qui fonctionne dans le navigateur.'], ['Vérifier le réseau', 'Hors ligne, seule une application locale fonctionne.'], ['Tester', 'Faites un essai avec un petit fichier avant un gros envoi.']],
    sections: [{ title: 'Quel outil pour quel usage', paragraphs: ['Sendlyy pour un envoi ponctuel sans installation, LocalSend pour un usage quotidien hors ligne, PairDrop si le réseau bloque les connexions directes.'] }],
    faq: [['Sendlyy fonctionne-t-il sans Internet ?', 'Non, la page et la mise en relation passent par Internet ; les fichiers, eux, vont directement d’un appareil à l’autre.']],
    related: ['/alternative-airdrop-windows', '/depannage-connexion-webrtc', '/transfert-fichier-pc-telephone']
  },
  {
    // Full localized content lives in seo-guides/<lang>.js.
    path: '/transfert-video-iphone-pc', kind: 'guide',
    title: 'Transférer des vidéos iPhone vers PC sans câble',
    description: 'Envoyez vos vidéos 4K ou longues de l’iPhone vers un PC Windows depuis le navigateur, sans câble, sans iTunes et sans cloud, en qualité d’origine.',
    eyebrow: 'Vidéos iPhone → PC', heading: 'Comment transférer des vidéos d’un iPhone vers un PC sans câble ?',
    lead: 'Ouvrez sendlyy.net sur le PC, scannez le QR code avec l’iPhone et envoyez vos vidéos directement d’un appareil à l’autre, dans leur format d’origine.',
    steps: [['Ouvrir sendlyy.net sur le PC', 'Un QR code et un code à 6 chiffres s’affichent.'], ['Scanner le QR code avec l’iPhone', 'Ouvrez le lien dans Safari ou saisissez le code sur sendlyy.net.'], ['Envoyer puis télécharger', 'Choisissez les vidéos, envoyez-les et téléchargez-les sur le PC en gardant les deux pages ouvertes.']],
    sections: [{ title: 'Format et qualité d’origine', paragraphs: ['La vidéo arrive en .MOV (HEVC) sans recompression ; Windows peut demander les Extensions vidéo HEVC ou VLC pour la lire.'] }],
    faq: [['Quelle taille de vidéo peut-on envoyer ?', 'Il n’y a pas de plafond fixe : cela dépend du navigateur et de l’espace libre sur le PC. Plusieurs Go sont possibles avec un Chrome ou un Edge récent.']],
    related: ['/transfert-photo-iphone-pc', '/transfert-fichier-iphone-vers-pc', '/depannage-connexion-webrtc']
  }
);

const SEO_PAGES = new Map(pages.map(page => [page.path, page]));

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function pageLabel(pathname) {
  const page = SEO_PAGES.get(pathname);
  return page ? page.title : 'Sendlyy';
}

function renderJsonLdLegacy(page) {
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${SITE_ORIGIN}${page.path}#webpage`,
      url: `${SITE_ORIGIN}${page.path}`,
      name: `${page.title} | ${SITE_NAME}`,
      description: page.description,
      inLanguage: 'fr-FR',
      dateModified: UPDATED_AT,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: page.title, item: `${SITE_ORIGIN}${page.path}` }
      ]
    }
  ];

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

function renderSeoPageLegacy(page) {
  const canonical = `${SITE_ORIGIN}${page.path}`;
  const steps = page.steps?.length ? `
    <section class="content-section" aria-labelledby="steps-title">
      <p class="section-kicker" data-content-i18n="threeSteps">En trois étapes</p>
      <h2 id="steps-title" data-content-i18n="howTo">Comment faire</h2>
      <ol class="steps">
        ${page.steps.map(([title, text], index) => `<li><span>${index + 1}</span><div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></div></li>`).join('')}
      </ol>
    </section>` : '';

  const sections = page.sections.map((section, index) => `
    <section class="content-section" aria-labelledby="section-${index}">
      <h2 id="section-${index}">${escapeHtml(section.title)}</h2>
      ${section.paragraphs.map(text => `<p>${escapeHtml(text)}</p>`).join('')}
      ${section.bullets?.length ? `<ul class="check-list">${section.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
      ${section.links?.length ? `<div class="action-links">${section.links.map(link => `<a class="button secondary" href="${escapeHtml(link.href)}" rel="noopener noreferrer">${escapeHtml(link.label)} →</a>`).join('')}</div>` : ''}
    </section>`).join('');

  const faq = page.faq?.length ? `
    <section class="content-section" aria-labelledby="faq-title">
      <h2 id="faq-title" data-content-i18n="faq">Questions fréquentes</h2>
      <div class="faq-list">
        ${page.faq.map(([question, answer]) => `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join('')}
      </div>
    </section>` : '';

  const related = page.related?.length ? `
    <aside class="related" aria-labelledby="related-title">
      <h2 id="related-title" data-content-i18n="related">À consulter aussi</h2>
      <div class="related-grid">
        ${page.related.map(pathname => `<a href="${pathname}" data-related-path="${pathname}">${escapeHtml(pageLabel(pathname))}<span data-content-i18n="read">Lire →</span></a>`).join('')}
      </div>
    </aside>` : '';

  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(page.title)} | ${SITE_NAME}</title>
  <meta name="description" content="${escapeHtml(page.description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <meta name="author" content="Sendlyy">
  <meta name="theme-color" content="#6c63ff">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/content.css?v=20261225-2">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Sendlyy">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE_ORIGIN}/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Sendlyy — transfert direct de fichiers entre appareils">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.description)}">
  <meta name="twitter:image" content="${SITE_ORIGIN}/og-image.png">
  <meta name="twitter:image:alt" content="Sendlyy — transfert direct de fichiers entre appareils">
  <script type="application/ld+json">${renderJsonLdLegacy(page)}</script>
  <script src="/i18n.js?v=20261225-5" defer></script>
  <script src="/content-i18n.js?v=20260824-2" defer></script>
</head>
<body data-page-path="${page.path}" data-page-kind="${page.kind}">
  <a class="skip-link" href="#contenu" data-content-i18n="skip">Aller au contenu</a>
  <header class="site-header">
    <nav aria-label="Navigation principale">
      <a class="brand" href="/" aria-label="Sendlyy — Accueil"><svg class="logo-mark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M7 17 17 7"/><path d="M9 7h8v8"/><path d="M4 12v6a2 2 0 0 0 2 2h6"/></svg><span class="wordmark">Send<span>lyy</span></span></a>
      <div class="nav-links">
        <a href="/aide" data-content-i18n="help">Aide</a>
        <a href="/a-propos" data-content-i18n="about">À propos</a>
        <div class="language-control"><select id="content-language" aria-label="Choisir la langue"><option value="fr">Français</option><option value="en">English</option><option value="es">Español</option><option value="de">Deutsch</option><option value="pt">Português</option><option value="it">Italiano</option><option value="zh">中文</option><option value="ja">日本語</option><option value="ar">العربية</option></select></div>
        <a class="button small" href="/app" data-content-i18n="launch">Lancer Sendlyy</a>
      </div>
    </nav>
  </header>
  <main id="contenu">
    <div class="page-shell">
      <nav class="breadcrumb" aria-label="Fil d’Ariane"><a href="/" data-content-i18n="home">Accueil</a><span aria-hidden="true">/</span><span id="breadcrumb-title">${escapeHtml(page.title)}</span></nav>
      <header class="page-hero">
        <p class="eyebrow" id="page-eyebrow">${escapeHtml(page.eyebrow)}</p>
        <h1 id="page-title">${escapeHtml(page.heading)}</h1>
        <p class="lead" id="page-lead">${escapeHtml(page.lead)}</p>
        <div class="hero-actions"><a class="button" href="/app" data-content-i18n="start">Commencer un transfert →</a><a class="text-link" href="/aide" data-content-i18n="needHelp">Besoin d’aide ?</a></div>
      </header>
      <div class="article-layout">
        <article id="source-article">${steps}${sections}${faq}</article>
        <article id="localized-article" hidden></article>
      </div>
      ${related}
      <section class="final-cta" aria-labelledby="cta-title"><p data-content-i18n="promise">Sans compte · Sans stockage cloud Sendlyy · Dans le navigateur</p><h2 id="cta-title" data-content-i18n="ready">Prêt à transférer vos fichiers ?</h2><a class="button" href="/app" data-content-i18n="open">Ouvrir Sendlyy →</a></section>
    </div>
  </main>
  <footer class="site-footer">
    <div><span data-content-i18n="rights">© 2026 Sendlyy</span><nav aria-label="Navigation secondaire"><a href="/a-propos" data-content-i18n="about">À propos</a><a href="/aide" data-content-i18n="help">Aide</a><a href="/privacy" data-content-i18n="privacy">Confidentialité</a><a href="/terms" data-content-i18n="terms">Conditions</a><a href="/contact" data-content-i18n="contact">Contact</a></nav></div>
  </footer>
</body>
</html>`;
}

function renderNotFound() {
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>Page introuvable | Sendlyy</title><link rel="stylesheet" href="/content.css?v=20261204-2"><link rel="icon" href="/favicon.ico"></head><body><main class="not-found"><p class="eyebrow">Erreur 404</p><h1>Cette page n’existe pas</h1><p>Le lien est peut-être ancien ou incomplet.</p><div class="hero-actions"><a class="button" href="/">Retour à l’accueil</a><a class="text-link" href="/aide">Consulter l’aide</a></div></main></body></html>`;
}

const NEW_GUIDE_TITLES = {
  fr: ['Fichiers PC vers téléphone', 'Fichiers Android vers iPhone', 'Partager du texte entre appareils', 'Dépannage de connexion WebRTC', 'Comparatif LocalSend, PairDrop, Snapdrop', 'Vidéos iPhone vers PC'],
  en: ['PC files to phone', 'Android files to iPhone', 'Share text between devices', 'Troubleshoot a WebRTC connection', 'LocalSend, PairDrop, Snapdrop compared', 'iPhone videos to PC'],
  es: ['Archivos de PC a teléfono', 'Archivos de Android a iPhone', 'Compartir texto entre dispositivos', 'Solucionar una conexión WebRTC', 'Comparativa LocalSend, PairDrop, Snapdrop', 'Vídeos del iPhone al PC'],
  de: ['PC-Dateien aufs Smartphone', 'Android-Dateien aufs iPhone', 'Text zwischen Geräten teilen', 'WebRTC-Verbindung beheben', 'LocalSend, PairDrop, Snapdrop im Vergleich', 'iPhone-Videos auf den PC'],
  pt: ['Arquivos do PC para o celular', 'Arquivos do Android para o iPhone', 'Compartilhar texto entre dispositivos', 'Solucionar conexão WebRTC', 'Comparativo LocalSend, PairDrop, Snapdrop', 'Vídeos do iPhone para o PC'],
  it: ['File dal PC al telefono', 'File da Android a iPhone', 'Condividere testo tra dispositivi', 'Risolvere la connessione WebRTC', 'Confronto LocalSend, PairDrop, Snapdrop', 'Video da iPhone a PC'],
  zh: ['将电脑文件传到手机', '将安卓文件传到 iPhone', '在设备间共享文本', '排查 WebRTC 连接问题', 'LocalSend、PairDrop、Snapdrop 对比', '将 iPhone 视频传到电脑'],
  ja: ['PCからスマートフォンへファイル転送', 'AndroidからiPhoneへファイル転送', 'デバイス間でテキスト共有', 'WebRTC接続のトラブルシューティング', 'LocalSend・PairDrop・Snapdrop 比較', 'iPhoneの動画をパソコンへ転送'],
  ar: ['نقل ملفات الكمبيوتر إلى الهاتف', 'نقل ملفات Android إلى iPhone', 'مشاركة النص بين الأجهزة', 'استكشاف مشكلات اتصال WebRTC', 'مقارنة LocalSend وPairDrop وSnapdrop', 'نقل الفيديوهات من الايفون للكمبيوتر']
};
const NEW_GUIDE_PATHS = ['/transfert-fichier-pc-telephone', '/transfert-fichier-android-iphone', '/partage-texte-entre-appareils', '/depannage-connexion-webrtc', '/comparatif-localsend-pairdrop-snapdrop', '/transfert-video-iphone-pc'];

// Search-result title and description of the institutional pages. The visible H1, breadcrumb and
// link labels keep the short page title; only <title>, meta description, Open Graph and JSON-LD use these.
const PAGE_META = {
  '/aide': {
    en: ['Help: connect two devices and fix transfer issues', 'Sendlyy help: start a session, scan the QR code or type the six-digit code, and what to check when two devices on the same Wi-Fi will not connect.'],
    es: ['Ayuda: conectar dos dispositivos y resolver fallos', 'Ayuda de Sendlyy: crea una sesión, escanea el código QR o escribe el código de seis dígitos y revisa qué hacer si dos dispositivos no se conectan.'],
    de: ['Hilfe: Geräte verbinden und Übertragung starten', 'Sendlyy-Hilfe: Sitzung erstellen, QR-Code scannen oder sechsstelligen Code eingeben – und was zu prüfen ist, wenn sich zwei Geräte nicht verbinden.'],
    pt: ['Ajuda: conectar dois aparelhos e resolver falhas', 'Ajuda do Sendlyy: crie uma sessão, escaneie o QR code ou digite o código de seis dígitos e veja o que verificar se dois aparelhos não se conectam.'],
    it: ['Aiuto: collegare due dispositivi e inviare file', 'Aiuto Sendlyy: crea una sessione, scansiona il codice QR o inserisci il codice a sei cifre e scopri cosa controllare se due dispositivi non si collegano.'],
    zh: ['帮助：连接两台设备并解决传输问题', 'Sendlyy 帮助：如何创建会话、扫描二维码或输入六位数代码，以及两台设备在同一 Wi-Fi 下无法连接时应检查哪些设置。'],
    ja: ['ヘルプ：デバイスの接続方法とトラブル対処', 'Sendlyyのヘルプ。セッションの作成、QRコードの読み取りや6桁コードの入力方法、同じWi-Fiにある2台がつながらないときの確認ポイントをまとめています。'],
    ar: ['المساعدة: ربط جهازين وحل مشكلات النقل', 'مساعدة Sendlyy: طريقة إنشاء جلسة ومسح رمز QR أو إدخال الرمز المكوّن من ستة أرقام، وما يجب التحقق منه إذا لم يتصل الجهازان على شبكة Wi-Fi نفسها.']
  },
  '/a-propos': {
    fr: ['À propos de Sendlyy : transfert direct de fichiers', 'Découvrez comment fonctionne Sendlyy : transfert direct de fichiers entre deux appareils par WebRTC, sans compte, sans installation et sans stockage serveur.'],
    en: ['About Sendlyy: direct file transfer in the browser', 'Sendlyy sends files directly between two devices over WebRTC. Learn how it works and why it needs no account, no install and stores nothing on servers.'],
    es: ['Acerca de Sendlyy: envío directo de archivos', 'Sendlyy envía archivos directamente entre dos dispositivos con WebRTC. Descubre cómo funciona y por qué no pide cuenta ni instalación ni guarda tus archivos.'],
    de: ['Über Sendlyy: direkte Dateiübertragung im Browser', 'Sendlyy überträgt Dateien per WebRTC direkt zwischen zwei Geräten. So funktioniert es – ohne Konto, ohne Installation und ohne Speicherung auf Servern.'],
    pt: ['Sobre o Sendlyy: envio direto de arquivos', 'O Sendlyy envia arquivos diretamente entre dois aparelhos por WebRTC. Veja como funciona e por que não exige conta nem instalação nem guarda seus arquivos.'],
    it: ['Chi siamo: Sendlyy, trasferimento diretto di file', 'Sendlyy invia i file direttamente tra due dispositivi con WebRTC. Scopri come funziona e perché non richiede account, installazione né archiviazione su server.'],
    zh: ['关于 Sendlyy：浏览器里的文件直传工具', 'Sendlyy 通过 WebRTC 在两台设备之间直接传输文件。了解它的工作原理，以及为什么无需账户、无需安装，文件也不会存储在服务器上。'],
    ja: ['Sendlyyとは：ブラウザで直接ファイル転送', 'SendlyyはWebRTCで2台のデバイス間にファイルを直接送ります。仕組みと、アカウント不要・インストール不要・サーバーに保存しない理由を紹介します。'],
    ar: ['حول Sendlyy: نقل مباشر للملفات عبر المتصفح', 'ينقل Sendlyy الملفات مباشرة بين جهازين عبر WebRTC. تعرّف على طريقة عمله ولماذا لا يحتاج إلى حساب أو تثبيت ولا يخزّن ملفاتك على الخوادم.']
  },
  '/privacy': {
    fr: ['Politique de confidentialité et données traitées', 'Sendlyy ne crée pas de compte et ne stocke ni vos fichiers ni vos textes. Voici les données techniques limitées traitées pour établir et sécuriser la connexion.'],
    en: ['Privacy Policy: what data Sendlyy processes', 'Sendlyy creates no accounts and does not store your files or text. See the limited technical data processed to establish and secure each connection.'],
    es: ['Política de privacidad: qué datos trata Sendlyy', 'Sendlyy no crea cuentas ni almacena tus archivos o textos. Consulta los datos técnicos limitados que se tratan para establecer y proteger la conexión.'],
    de: ['Datenschutz: Welche Daten Sendlyy verarbeitet', 'Sendlyy erstellt keine Konten und speichert weder Dateien noch Texte. Hier steht, welche begrenzten technischen Daten für die Verbindung verarbeitet werden.'],
    pt: ['Política de privacidade: dados que o Sendlyy trata', 'O Sendlyy não cria contas nem armazena seus arquivos ou textos. Veja os dados técnicos limitados que são tratados para estabelecer e proteger a conexão.'],
    it: ['Informativa sulla privacy: i dati trattati da Sendlyy', 'Sendlyy non crea account e non memorizza i tuoi file o testi. Ecco i dati tecnici limitati che vengono trattati per stabilire e proteggere la connessione.'],
    zh: ['隐私政策：Sendlyy 处理哪些数据', 'Sendlyy 不创建用户账户，也不存储你传输的文件或文字。本页说明为建立并保护连接而处理的有限技术数据，以及这些数据的用途。'],
    ja: ['プライバシーポリシー：取り扱うデータ', 'Sendlyyはアカウントを作成せず、転送するファイルやテキストの内容を保存しません。接続の確立と保護のために処理する限定的な技術データを説明します。'],
    ar: ['سياسة الخصوصية: البيانات التي يعالجها Sendlyy', 'لا ينشئ Sendlyy حسابات ولا يخزّن ملفاتك أو نصوصك. تعرّف على البيانات التقنية المحدودة التي تُعالَج لإنشاء الاتصال بين الجهازين وتأمينه.']
  },
  '/terms': {
    fr: ['Conditions d’utilisation du transfert de fichiers', 'Conditions d’utilisation de Sendlyy : objet du service gratuit, usage licite, responsabilités, disponibilité et règles applicables aux transferts directs.'],
    en: ['Terms of Use for the Sendlyy file transfer service', 'Sendlyy terms of use: what the free service does, lawful use of files you are allowed to share, responsibilities, availability and transfer rules.'],
    es: ['Términos de uso del servicio de envío de archivos', 'Términos de uso de Sendlyy: objeto del servicio gratuito, uso legal con archivos que puedes compartir, responsabilidades, disponibilidad y reglas.'],
    de: ['Nutzungsbedingungen für die Dateiübertragung', 'Nutzungsbedingungen von Sendlyy: Gegenstand des kostenlosen Dienstes, rechtmäßige Nutzung, Verantwortlichkeiten, Verfügbarkeit und Regeln für Übertragungen.'],
    pt: ['Termos de uso do serviço de envio de arquivos', 'Termos de uso do Sendlyy: objetivo do serviço gratuito, uso legal com arquivos que você pode compartilhar, responsabilidades, disponibilidade e regras.'],
    it: ['Termini di utilizzo del servizio di invio file', 'Termini di utilizzo di Sendlyy: oggetto del servizio gratuito, uso lecito con file che puoi condividere, responsabilità, disponibilità e regole.'],
    zh: ['使用条款：Sendlyy 文件传输服务', 'Sendlyy 使用条款：免费服务的内容、合法使用并只传输你有权分享的文件、各方责任、服务可用性以及适用于传输的规则。'],
    ja: ['利用規約：Sendlyyファイル転送サービス', 'Sendlyyの利用規約。無料サービスの内容、共有する権利のあるファイルだけを合法的に扱うこと、責任の範囲、提供状況、転送に関するルールを定めています。'],
    ar: ['شروط استخدام خدمة Sendlyy لنقل الملفات', 'شروط استخدام Sendlyy: موضوع الخدمة المجانية، والاستخدام القانوني للملفات التي يحق لك مشاركتها، والمسؤوليات، وتوفّر الخدمة، وقواعد النقل.']
  },
  '/contact': {
    en: ['Contact Sendlyy: report a bug or suggest a feature', 'Contact the Sendlyy project: report a bug or suggest an improvement through the public GitHub tracker, without posting personal data or private files.'],
    es: ['Contacto: informa de un error o propón una mejora', 'Contacta con el proyecto Sendlyy: informa de un error o propón una mejora en el registro público de GitHub, sin publicar datos personales ni archivos.'],
    de: ['Kontakt: Fehler melden oder Verbesserung vorschlagen', 'Kontakt zum Sendlyy-Projekt: Fehler melden oder Verbesserungen vorschlagen – über den öffentlichen GitHub-Tracker und ohne persönliche Daten zu veröffentlichen.'],
    pt: ['Contato: relate um erro ou sugira uma melhoria', 'Fale com o projeto Sendlyy: relate um erro ou sugira uma melhoria no rastreador público do GitHub, sem publicar dados pessoais nem arquivos privados.'],
    it: ['Contatti: segnala un bug o proponi un miglioramento', 'Contatta il progetto Sendlyy: segnala un bug o proponi un miglioramento nel tracker GitHub pubblico, senza pubblicare dati personali né file privati.'],
    zh: ['联系我们：报告问题或提出改进建议', '联系 Sendlyy 项目：可通过公开的 GitHub 跟踪器报告问题或提出改进建议，请不要在其中公开个人数据或私人文件。'],
    ja: ['お問い合わせ：不具合の報告と改善の提案', 'Sendlyyプロジェクトへのお問い合わせ。不具合の報告や改善の提案は公開GitHubトラッカーから送れます。個人情報や非公開ファイルは載せないでください。'],
    ar: ['اتصل بنا: أبلغ عن خلل أو اقترح تحسينًا', 'تواصل مع مشروع Sendlyy: أبلغ عن خلل أو اقترح تحسينًا عبر متتبع GitHub العام، من دون نشر بيانات شخصية أو ملفات خاصة.']
  }
};

function localizedPath(pathname, lang) {
  if (lang === 'fr') return pathname;
  return pathname === '/' ? `/${lang}` : `/${lang}${pathname}`;
}

function getIndexablePaths() {
  const basePaths = getIndexableBasePaths();
  return LANGUAGES.flatMap(lang => basePaths.map(pathname => localizedPath(pathname, lang)));
}

function getIndexableBasePaths() {
  return ['/', ...SEO_PAGES.keys()];
}

function alternateLinks(pathname) {
  return `${LANGUAGES.map(lang => `<link rel="alternate" hreflang="${LANGUAGE_LOCALES[lang]}" href="${SITE_ORIGIN}${localizedPath(pathname, lang)}">`).join('\n  ')}\n  <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${localizedPath(pathname, 'fr')}">`;
}

function localizedTitle(page, lang) {
  if (lang === 'fr') return page.title;
  const key = PAGE_KEYS[page.path];
  if (key && I18N[lang]?.[key]) return I18N[lang][key];
  const index = NEW_GUIDE_PATHS.indexOf(page.path);
  return index >= 0 ? NEW_GUIDE_TITLES[lang][index] : page.title;
}

function localizePage(page, lang) {
  const guide = GUIDE_CONTENT[lang]?.[page.path];
  if (guide) return { ...page, ...guide };
  if (lang === 'fr' && page.path !== '/privacy') return page;
  const i = I18N[lang] || I18N.en;
  const c = COPY[lang] || COPY.en;
  const privacy = PRIVACY[lang] || PRIVACY.en;
  const title = page.path === '/privacy' ? privacy.title : localizedTitle(page, lang);
  let lead = page.kind === 'guide' ? i.guideDesc : page.path === '/aide' ? c.helpLead : page.path === '/a-propos' ? c.aboutLead : page.path === '/privacy' ? privacy.highlight : page.path === '/terms' ? c.termsLead : c.contactLead;
  let steps;
  let sections;
  let faq;
  if (page.kind === 'guide') {
    steps = [1, 2, 3].map(number => [i[`step${number}Title`].replace(/^\d+\.\s*/, ''), i[`step${number}Desc`]]);
    sections = [
      { title: i.whyTitle, paragraphs: [i.guideDesc] },
      { title: i.featureP2p, paragraphs: [i.featureP2pDesc] },
      { title: i.featureSpeed, paragraphs: [i.featureSpeedDesc] },
      { title: i.featureZero, paragraphs: [i.featureZeroDesc] }
    ];
    faq = (i.faqItems || []).map(item => [item.q, item.a]);
  } else if (page.path === '/privacy') {
    sections = privacy.sections.map(([sectionTitle, body], index) => ({
      title: sectionTitle,
      paragraphs: index === 0 ? [privacy.date, body] : [body],
      links: index === privacy.sections.length - 1 ? privacy.links.map(link => ({
        ...link,
        href: link.href === '/contact' ? localizedPath('/contact', lang) : link.href
      })) : undefined
    }));
    faq = [];
  } else if (page.path === '/terms') {
    sections = c.termsItems.map(([sectionTitle, body]) => ({ title: sectionTitle, paragraphs: [body] }));
    faq = [];
  } else if (page.path === '/contact') {
    sections = c.contactItems.map(([sectionTitle, body]) => ({ title: sectionTitle, paragraphs: [body] }));
    sections.push({ title, paragraphs: [lead], links: [{ label: c.report, href: 'https://github.com/brahman1/droplocal/issues' }] });
    faq = [];
  } else {
    steps = page.path === '/aide' ? [1, 2, 3].map(number => [i[`step${number}Title`].replace(/^\d+\.\s*/, ''), i[`step${number}Desc`]]) : undefined;
    sections = [{ title: i.whyTitle, paragraphs: [lead] }, { title: i.featureP2p, paragraphs: [i.featureP2pDesc] }, { title: i.featureZero, paragraphs: [i.featureZeroDesc] }];
    faq = (i.faqItems || []).slice(0, 3).map(item => [item.q, item.a]);
  }
  return {
    ...page, title, heading: title, eyebrow: page.kind === 'guide' ? i.guideLabel.replace(/^\S+\s*/, '') : title,
    description: page.path === '/privacy' ? `${title}. ${lead}` : `${title}. ${lead} ${i.featureP2pDesc}`,
    lead, steps, sections, faq
  };
}

function renderJsonLd(page, lang) {
  const updatedAt = getModifiedDate(page.path, lang);
  const url = `${SITE_ORIGIN}${localizedPath(page.path, lang)}`;
  const home = `${SITE_ORIGIN}${localizedPath('/', lang)}`;
  const graph = [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: `${page.metaTitle || page.title} | ${SITE_NAME}`, description: page.metaDescription || page.description, inLanguage: LANGUAGE_LOCALES[lang], dateModified: updatedAt, isPartOf: { '@id': `${home}#website` } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COPY[lang].home, item: home }, { '@type': 'ListItem', position: 2, name: page.title, item: url }] }
  ];
  if (page.kind === 'guide') graph.push({ '@type': 'TechArticle', headline: page.title, description: page.description, dateModified: updatedAt, inLanguage: LANGUAGE_LOCALES[lang], mainEntityOfPage: { '@id': `${url}#webpage` }, author: { '@type': 'Organization', name: SITE_NAME, url: SITE_ORIGIN }, publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_ORIGIN } });
  if (page.faq?.length) graph.push({ '@type': 'FAQPage', mainEntity: page.faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

function renderLanguageOptions(pathname, currentLang) {
  return LANGUAGES.map(lang => `<option value="${localizedPath(pathname, lang)}"${lang === currentLang ? ' selected' : ''}>${LANGUAGE_NAMES[lang]}</option>`).join('');
}

// Localized screenshots shown in every guide (public/guides/<lang>-<shot>.webp).
const OG_IMAGE_ALT = {
  fr: 'Sendlyy — transfert direct de fichiers entre appareils', en: 'Sendlyy — direct file transfer between devices',
  es: 'Sendlyy — transferencia directa de archivos entre dispositivos', de: 'Sendlyy — direkte Dateiübertragung zwischen Geräten',
  pt: 'Sendlyy — transferência direta de arquivos entre aparelhos', it: 'Sendlyy — trasferimento diretto di file tra dispositivi',
  zh: 'Sendlyy — 设备之间直接传输文件', ja: 'Sendlyy — デバイス間でファイルを直接転送', ar: 'Sendlyy — نقل الملفات مباشرة بين الأجهزة'
};
const GUIDE_SHOTS = [
  { name: 'choice', width: 780, height: 600 },
  { name: 'send', width: 780, height: 600 },
  { name: 'received', width: 1024, height: 576 }
];
const GUIDE_SHOT_TEXT = {
  fr: ['Sendlyy en images', ['Sur la page d’accueil, choisissez Recevoir sur l’appareil qui reçoit et Envoyer sur l’autre.', 'Sur le téléphone, sélectionnez des photos ou ajoutez un texte, puis touchez Envoyer.', 'Sur l’ordinateur, les fichiers et le texte reçus s’affichent avec Télécharger et Copier.']],
  en: ['Sendlyy in pictures', ['On the home page, choose Receive on the receiving device and Send on the other one.', 'On the phone, select photos or add a text, then tap Send.', 'On the computer, received files and text appear with Download and Copy buttons.']],
  es: ['Sendlyy en imágenes', ['En la página de inicio, elige Recibir en el dispositivo que recibe y Enviar en el otro.', 'En el móvil, selecciona fotos o añade un texto y toca Enviar.', 'En el ordenador, los archivos y el texto recibidos aparecen con los botones Descargar y Copiar.']],
  de: ['Sendlyy in Bildern', ['Wähle auf der Startseite „Empfangen“ auf dem empfangenden Gerät und „Senden“ auf dem anderen.', 'Wähle auf dem Handy Fotos aus oder füge einen Text hinzu und tippe dann auf „Senden“.', 'Auf dem Computer erscheinen empfangene Dateien und Texte mit „Herunterladen“ und „Kopieren“.']],
  pt: ['Sendlyy em imagens', ['Na página inicial, escolha Receber no aparelho que recebe e Enviar no outro.', 'No celular, selecione fotos ou adicione um texto e toque em Enviar.', 'No computador, os arquivos e o texto recebidos aparecem com os botões Baixar e Copiar.']],
  it: ['Sendlyy per immagini', ['Nella pagina iniziale scegli Ricevi sul dispositivo che riceve e Invia sull’altro.', 'Sul telefono seleziona le foto o aggiungi un testo, poi tocca Invia.', 'Sul computer i file e il testo ricevuti compaiono con i pulsanti Scarica e Copia.']],
  zh: ['图解 Sendlyy', ['在首页上，接收的设备选择“接收”，另一台设备选择“发送”。', '在手机上选择照片或添加文字，然后点“发送”。', '电脑上会显示收到的文件和文字，并提供“下载”和“复制”按钮。']],
  ja: ['画像で見る Sendlyy', ['トップページで、受け取る側のデバイスは「受信」、もう一方は「送信」を選びます。', 'スマホで写真を選ぶかテキストを追加して、「送信」をタップします。', 'パソコンに、受信したファイルとテキストが「ダウンロード」「コピー」ボタン付きで表示されます。']],
  ar: ['Sendlyy بالصور', ['في الصفحة الرئيسية، اختر «استقبال» على الجهاز المستقبِل و«إرسال» على الجهاز الآخر.', 'على الهاتف، اختر الصور أو أضف نصًا ثم اضغط «إرسال».', 'على الحاسوب، تظهر الملفات والنصوص المستلمة مع زرّي «تحميل» و«نسخ».']]
};

function guideShotPath(lang, name) {
  return `/guides/${lang}-${name}.webp`;
}

function renderGuideShots(lang) {
  const text = GUIDE_SHOT_TEXT[lang];
  if (!text) return '';
  const available = GUIDE_SHOTS.filter(shot => fs.existsSync(path.join(__dirname, 'public', guideShotPath(lang, shot.name))));
  if (available.length !== GUIDE_SHOTS.length) return '';
  const [title, captions] = text;
  const figures = GUIDE_SHOTS.map((shot, index) => `<figure class="guide-shot guide-shot-${shot.name}"><img src="${guideShotPath(lang, shot.name)}" width="${shot.width}" height="${shot.height}" alt="${escapeHtml(captions[index])}" loading="lazy" decoding="async"><figcaption>${escapeHtml(captions[index])}</figcaption></figure>`).join('');
  return `<section class="content-section" aria-labelledby="shots-title"><h2 id="shots-title">${escapeHtml(title)}</h2><div class="guide-shots">${figures}</div></section>`;
}

// Optional comparison table in a guide section: { caption, head: [...], rows: [[label, ...cells]] }.
function renderTable(table) {
  const head = table.head.map((cell, index) => `<th scope="col"${index === 1 ? ' class="is-own"' : ''}>${escapeHtml(cell)}</th>`).join('');
  const rows = table.rows.map(([label, ...cells]) => `<tr><th scope="row">${escapeHtml(label)}</th>${cells.map((cell, index) => `<td${index === 0 ? ' class="is-own"' : ''}>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('');
  return `<div class="table-wrap" role="region" aria-label="${escapeHtml(table.caption)}" tabindex="0"><table class="compare-table"><caption>${escapeHtml(table.caption)}</caption><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function renderSeoPageDocument(page, lang = 'fr') {
  const p = { ...localizePage(page, lang) };
  const [metaTitle = p.title, metaDescription = p.description] = PAGE_META[page.path]?.[lang] || [];
  p.metaTitle = metaTitle;
  p.metaDescription = metaDescription;
  const i = I18N[lang] || I18N.en;
  const c = COPY[lang] || COPY.en;
  const canonicalPath = localizedPath(page.path, lang);
  const canonical = `${SITE_ORIGIN}${canonicalPath}`;
  const homePath = localizedPath('/', lang);
  const localLink = pathname => localizedPath(pathname, lang);
  const steps = p.steps?.length ? `<section class="content-section" aria-labelledby="steps-title">${p.steps.length === 3 ? `<p class="section-kicker">${escapeHtml(c.threeSteps)}</p>` : ''}<h2 id="steps-title">${escapeHtml(c.howTo)}</h2><ol class="steps">${p.steps.map(([title, body], index) => `<li><span>${index + 1}</span><div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></div></li>`).join('')}</ol></section>` : '';
  const sections = p.sections.map((section, index) => `<section class="content-section" aria-labelledby="section-${index}"><h2 id="section-${index}">${escapeHtml(section.title)}</h2>${section.paragraphs.map(body => `<p>${escapeHtml(body)}</p>`).join('')}${section.bullets?.length ? `<ul class="check-list">${section.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}${section.table ? renderTable(section.table) : ''}${section.links?.length ? `<div class="action-links">${section.links.map(link => `<a class="button secondary" href="${escapeHtml(link.href)}" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`).join('')}</div>` : ''}</section>`).join('');
  const shots = page.kind === 'guide' ? renderGuideShots(lang) : '';
  const faq = p.faq?.length ? `<section class="content-section" aria-labelledby="faq-title"><h2 id="faq-title">${escapeHtml(c.faq)}</h2><div class="faq-list">${p.faq.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join('')}</div></section>` : '';
  const related = p.related?.length ? `<aside class="related" aria-labelledby="related-title"><h2 id="related-title">${escapeHtml(c.related)}</h2><div class="related-grid">${p.related.map(pathname => `<a href="${localLink(pathname)}">${escapeHtml(localizedTitle(SEO_PAGES.get(pathname), lang))}<span>${escapeHtml(c.read)}</span></a>`).join('')}</div></aside>` : '';
  return `<!doctype html><html lang="${lang}" dir="${i.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(metaTitle)} | ${SITE_NAME}</title><meta name="description" content="${escapeHtml(metaDescription)}"><meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"><meta name="author" content="Sendlyy"><meta name="theme-color" content="#6c63ff"><link rel="canonical" href="${canonical}">${alternateLinks(page.path)}<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="stylesheet" href="/content.css?v=20261204-2"><meta property="og:type" content="article"><meta property="og:site_name" content="Sendlyy"><meta property="og:locale" content="${LANGUAGE_LOCALES[lang].replace('-', '_')}"><meta property="og:title" content="${escapeHtml(metaTitle)}"><meta property="og:description" content="${escapeHtml(metaDescription)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${SITE_ORIGIN}/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT[lang] || OG_IMAGE_ALT.en)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(metaTitle)}"><meta name="twitter:description" content="${escapeHtml(metaDescription)}"><meta name="twitter:image" content="${SITE_ORIGIN}/og-image.png"><script type="application/ld+json">${renderJsonLd(p, lang)}</script></head><body data-page-path="${page.path}" data-page-kind="${page.kind}"><a class="skip-link" href="#contenu">${escapeHtml(c.skip)}</a><header class="site-header"><nav aria-label="${escapeHtml(c.navMain)}"><a class="nav-logo" href="${homePath}" aria-label="Sendlyy — ${escapeHtml(c.home)}"><svg class="logo-mark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M9 7h8v8"/><path d="M4 12v6a2 2 0 0 0 2 2h6"/></svg><span class="wordmark">Send<span class="dot">lyy</span></span></a><div class="nav-right"><div class="language-control"><label for="content-language">${escapeHtml(c.language)}</label><select id="content-language" aria-label="${escapeHtml(c.language)}" onchange="location.href=this.value">${renderLanguageOptions(page.path, lang)}</select></div><a class="nav-cta" href="/app">${escapeHtml(c.launch)} →</a></div></nav></header><main id="contenu"><div class="page-shell"><nav class="breadcrumb" aria-label="${escapeHtml(c.breadcrumb)}"><a href="${homePath}">${escapeHtml(c.home)}</a><span aria-hidden="true">/</span><span>${escapeHtml(p.title)}</span></nav><header class="page-hero"><p class="eyebrow">${escapeHtml(p.eyebrow)}</p><h1>${escapeHtml(p.heading)}</h1><p class="lead">${escapeHtml(p.lead)}</p><div class="hero-actions"><a class="button" href="/app">${escapeHtml(c.start)}</a><a class="text-link" href="${localLink('/aide')}">${escapeHtml(c.needHelp)}</a></div></header><div class="article-layout"><article>${steps}${shots}${sections}${faq}</article></div>${related}<section class="final-cta" aria-labelledby="cta-title"><p>${escapeHtml(c.promise)}</p><h2 id="cta-title">${escapeHtml(c.ready)}</h2><a class="button" href="/app">${escapeHtml(c.open)}</a></section></div></main><footer class="site-footer" role="contentinfo"><div class="footer-inner"><span>${escapeHtml(i.footerRights)}</span><nav class="footer-links" aria-label="${escapeHtml(c.navSecondary)}"><a href="${localLink('/a-propos')}">${escapeHtml(i.footerAbout)}</a><a href="${localLink('/aide')}">${escapeHtml(i.footerHelp)}</a><a href="${localLink('/privacy')}">${escapeHtml(i.footerPrivacy)}</a><a href="${localLink('/terms')}">${escapeHtml(i.footerTerms)}</a><a href="${localLink('/contact')}">${escapeHtml(i.footerContact)}</a><a href="/app">${escapeHtml(i.footerApp)}</a></nav></div></footer></body></html>`;
}

function getModifiedDate(pathname, lang = 'fr') {
  // Only substantive guide updates change lastmod; navigation edits do not.
  return GUIDE_CONTENT[lang]?.[pathname]?.updatedAt || UPDATED_AT;
}

function renderSeoPage(page, lang = 'fr') {
  return renderSeoPageDocument(page, lang).replaceAll('href="/app"', `href="/app?lang=${lang}"`);
}

let landingTemplate;

function getLandingTemplate() {
  if (!landingTemplate) landingTemplate = fs.readFileSync(path.join(__dirname, 'public', 'landing.html'), 'utf8');
  return landingTemplate;
}

function replaceMeta(html, attribute, name, value) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(<meta\\s+[^>]*${attribute}=["']${escapedName}["'][^>]*content=["'])[^"']*(["'][^>]*>)`, 'i');
  return html.replace(pattern, (_match, before, after) => `${before}${escapeHtml(value)}${after}`);
}

function localizeLandingContent(html, i) {
  for (const [key, value] of Object.entries(i)) {
    if (typeof value !== 'string' || key === 'dir') continue;
    const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`(<([a-z][\\w-]*)\\b[^>]*data-i18n=["']${escapedKey}["'][^>]*>)([\\s\\S]*?)(<\\/\\2>)`, 'gi');
    html = html.replace(pattern, (_match, open, _tag, _content, close) => `${open}${value}${close}`);
  }
  return html;
}

function renderLocalizedFaq(items) {
  return items.map((item, index) => `<div class="faq-item" role="listitem"><button class="faq-q" aria-expanded="false" aria-controls="faq-a-${index}" id="faq-q-${index}"><span>${escapeHtml(item.q)}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></button><div class="faq-a" id="faq-a-${index}" role="region" aria-labelledby="faq-q-${index}">${escapeHtml(item.a)}</div></div>`).join('');
}

function renderHomePage(lang) {
  const i = I18N[lang] || I18N.en;
  const c = COPY[lang] || COPY.en;
  const homePath = localizedPath('/', lang);
  const canonical = `${SITE_ORIGIN}${homePath}`;
  const plainTitle = i.heroTitle.replace(/<[^>]+>/g, '');
  const metaTitle = i.homeMetaTitle || plainTitle;
  const metaDescription = i.homeMetaDesc || i.heroSub;
  let html = getLandingTemplate();

  html = html.replace(/<html\s+lang=["']fr["']\s+dir=["']ltr["']>/i, `<html lang="${lang}" dir="${i.dir}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metaTitle)} | Sendlyy</title>`);
  html = replaceMeta(html, 'name', 'description', metaDescription);
  html = replaceMeta(html, 'property', 'og:title', metaTitle);
  html = replaceMeta(html, 'property', 'og:description', metaDescription);
  html = replaceMeta(html, 'property', 'og:locale', LANGUAGE_LOCALES[lang].replace('-', '_'));
  html = replaceMeta(html, 'property', 'og:url', canonical);
  html = replaceMeta(html, 'name', 'twitter:title', metaTitle);
  html = replaceMeta(html, 'name', 'twitter:description', metaDescription);
  html = replaceMeta(html, 'property', 'og:image:alt', OG_IMAGE_ALT[lang] || OG_IMAGE_ALT.en);
  html = html.replace(/(<link\s+rel=["']canonical["']\s+href=["'])[^"']*(["'][^>]*>)/i, `$1${canonical}$2`);

  const websiteLd = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${canonical}#website`, name: SITE_NAME, alternateName: ['Sendlyy App'], url: canonical, inLanguage: LANGUAGE_LOCALES[lang] };
  const appLd = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: SITE_NAME, url: canonical, description: i.heroSub, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Windows, macOS, Android, iOS, Linux', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } };
  html = html.replace(/(<script[^>]+id=["']ld-website["'][^>]*>)[\s\S]*?(<\/script>)/i, (_match, open, close) => `${open}\n${JSON.stringify(websiteLd, null, 2).replaceAll('<', '\\u003c')}\n${close}`);
  html = html.replace(/(<script[^>]+id=["']ld-webapp["'][^>]*>)[\s\S]*?(<\/script>)/i, (_match, open, close) => `${open}\n${JSON.stringify(appLd, null, 2).replaceAll('<', '\\u003c')}\n${close}`);

  html = localizeLandingContent(html, i);
  NEW_GUIDE_PATHS.forEach((_pathname, index) => {
    html = html.replace(`<span>${NEW_GUIDE_TITLES.fr[index]}</span>`, `<span>${escapeHtml(NEW_GUIDE_TITLES[lang][index])}</span>`);
  });
  html = html.replaceAll('<span class="guide-arrow">Lire →</span>', `<span class="guide-arrow">${escapeHtml(c.read)}</span>`);
  const noteParts = (i.heroNote || '').split(' · ');
  ['hero-note-1', 'hero-note-2', 'hero-note-3'].forEach((id, index) => {
    if (noteParts[index]) html = html.replace(new RegExp(`(<span id=["']${id}["']>)[\\s\\S]*?(<\\/span>)`, 'i'), `$1${escapeHtml(noteParts[index])}$2`);
  });
  html = html.replace(/(<div\s+class=["']faq-list["']\s+id=["']faq-list["'][^>]*>)[\s\S]*?(<\/div>\s*<\/div>\s*<\/section>)/i, (_match, open) => `${open}${renderLocalizedFaq(i.faqItems || I18N.en.faqItems)}</div></div></section>`);

  html = html.replaceAll("const lang = 'fr';", `const lang = '${lang}';`);
  html = html.replace("if (langSel) langSel.value = '/';", `if (langSel) langSel.value = '${homePath}';`);
  html = html.replace(/(<select id=["']lang-select["'][^>]*>)([\s\S]*?)(<\/select>)/i, (_match, open, options, close) => {
    const normalized = options.replace(/\sselected(?=[\s>])/gi, '');
    return `${open}${normalized.replace(`value="${homePath}"`, `value="${homePath}" selected`)}${close}`;
  });
  html = html.replace('aria-label="Choisir la langue"', `aria-label="${escapeHtml(c.language)}"`);
  html = html.replaceAll('data-lang="fr"', `data-lang="${lang}"`);
  html = html.replace(/data-error=["'][^"']*["']/i, `data-error="${escapeHtml(i.homeInvalidCode)}"`);
  html = html.replaceAll('/app?lang=fr', `/app?lang=${lang}`);
  html = html.replaceAll('href="/app"', `href="/app?lang=${lang}"`);

  for (const pathname of SEO_PAGES.keys()) {
    html = html.replaceAll(`href="${pathname}"`, `href="${localizedPath(pathname, lang)}"`);
  }
  html = html.replaceAll('href="/"', `href="${homePath}"`);
  return html;
}

module.exports = { SITE_ORIGIN, SEO_PAGES, LANGUAGES, LANGUAGE_LOCALES, localizedPath, getIndexableBasePaths, getIndexablePaths, getModifiedDate, renderSeoPage, renderHomePage, renderNotFound };
