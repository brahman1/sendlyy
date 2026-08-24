const SITE_ORIGIN = 'https://sendlyy.net';
const SITE_NAME = 'Sendlyy';
const UPDATED_AT = '2026-08-24';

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
    related: ['/transfert-photo-iphone-pc', '/alternative-airdrop-windows', '/aide']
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
    related: ['/transfert-fichier-iphone-vers-pc', '/transfert-fichier-android-pc', '/aide']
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
    related: ['/transfert-fichier-iphone-vers-pc', '/transfert-fichier-android-pc', '/a-propos']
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

function renderJsonLd(page) {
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

function renderSeoPage(page) {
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
  <link rel="stylesheet" href="/content.css">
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
  <script type="application/ld+json">${renderJsonLd(page)}</script>
  <script src="/i18n.js" defer></script>
  <script src="/content-i18n.js" defer></script>
</head>
<body data-page-path="${page.path}" data-page-kind="${page.kind}">
  <a class="skip-link" href="#contenu" data-content-i18n="skip">Aller au contenu</a>
  <header class="site-header">
    <nav aria-label="Navigation principale">
      <a class="brand" href="/" aria-label="Sendlyy — Accueil"><span aria-hidden="true">📡</span> Send<span>lyy</span></a>
      <div class="nav-links">
        <a href="/aide" data-content-i18n="help">Aide</a>
        <a href="/a-propos" data-content-i18n="about">À propos</a>
        <label class="language-control"><span class="sr-only" data-content-i18n="language">Langue</span><select id="content-language" aria-label="Choisir la langue"><option value="fr">Français</option><option value="en">English</option><option value="es">Español</option><option value="de">Deutsch</option><option value="pt">Português</option><option value="it">Italiano</option><option value="zh">中文</option><option value="ja">日本語</option><option value="ar">العربية</option></select></label>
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
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>Page introuvable | Sendlyy</title><link rel="stylesheet" href="/content.css"><link rel="icon" href="/favicon.ico"></head><body><main class="not-found"><p class="eyebrow">Erreur 404</p><h1>Cette page n’existe pas</h1><p>Le lien est peut-être ancien ou incomplet.</p><div class="hero-actions"><a class="button" href="/">Retour à l’accueil</a><a class="text-link" href="/aide">Consulter l’aide</a></div></main></body></html>`;
}

module.exports = { SITE_ORIGIN, SEO_PAGES, renderSeoPage, renderNotFound };
