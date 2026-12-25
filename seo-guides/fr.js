// Guides français — contenu propre à chaque guide.
const updatedAt = '2026-12-04';

module.exports = {
  '/transfert-fichier-iphone-vers-pc': {
    updatedAt,
    eyebrow: 'iPhone → PC',
    title: 'Transférer des fichiers iPhone vers PC Windows',
    heading: 'Comment transférer des fichiers d’un iPhone vers un PC ?',
    description: 'PDF, vidéos, ZIP, notes vocales : envoyez les fichiers de votre iPhone vers un PC Windows depuis le navigateur, sans iTunes, sans câble et sans compte.',
    lead: 'Un PDF signé, une vidéo, une archive ZIP ou un enregistrement du Dictaphone à récupérer sur votre ordinateur ? Pas besoin de connecter l’iPhone au PC avec iTunes ou un câble : Sendlyy relie Safari et le navigateur de Windows sur le même réseau Wi-Fi, et les fichiers passent directement d’un appareil à l’autre.',
    steps: [
      ['Préparer la réception sur le PC', 'Ouvrez sendlyy.net dans Edge, Chrome ou Firefox sur le PC et choisissez Recevoir. La page affiche un QR code et un code à six chiffres valables pendant la session.'],
      ['Connecter l’iPhone', 'Scannez le QR code avec l’appareil photo de l’iPhone et ouvrez le lien. Sinon, ouvrez Sendlyy dans Safari, touchez Envoyer et saisissez le code du PC.'],
      ['Choisir les fichiers dans l’app Fichiers', 'Touchez « Choisir des photos & fichiers », puis « Choisir le fichier » pour parcourir l’app Fichiers et iCloud Drive. Sélectionnez un ou plusieurs documents et lancez l’envoi.'],
      ['Télécharger sur Windows', 'Sur le PC, cliquez sur Télécharger à côté de chaque fichier, ou sur « Télécharger tout » pour obtenir une archive ZIP. Gardez les deux pages ouvertes jusqu’à la fin.']
    ],
    sections: [
      {
        title: 'Documents, vidéos, archives : quels fichiers envoyer ?',
        paragraphs: ['Sendlyy ne limite pas le transfert à un type de fichier : il envoie ce que le sélecteur d’iOS lui fournit, dans son format d’origine et sans compression ajoutée.'],
        bullets: ['PDF, Word, Excel et PowerPoint enregistrés dans Fichiers', 'Vidéos de la photothèque ou exportées depuis une app de montage', 'Archives ZIP et pièces jointes téléchargées depuis Mail ou Safari', 'Fichiers audio, notes vocales exportées, fichiers texte ou CSV']
      },
      {
        title: 'iCloud Drive, Pages et Numbers : les pièges',
        paragraphs: ['Un document stocké uniquement dans iCloud Drive (icône de nuage) doit d’abord être récupéré par l’iPhone : attendez la fin de ce téléchargement avant de lancer l’envoi, sinon le fichier ne sera pas encore disponible.', 'Les fichiers .pages, .numbers et .key s’ouvrent mal sous Windows. Depuis Pages ou Numbers, utilisez plutôt Exporter vers PDF, Word ou Excel, enregistrez la copie dans Fichiers, puis envoyez-la avec Sendlyy.']
      },
      {
        title: 'Envoyer une note vocale du Dictaphone',
        paragraphs: ['Les enregistrements du Dictaphone ne sont pas directement proposés par le sélecteur. Dans l’app Dictaphone, ouvrez l’enregistrement, touchez Partager puis « Enregistrer dans Fichiers ». Le fichier audio apparaît ensuite dans l’app Fichiers et peut être envoyé comme n’importe quel document.']
      },
      {
        title: 'Retrouver les fichiers reçus dans Windows',
        paragraphs: ['Un fichier affiché dans la page de réception n’est pas encore enregistré sur le disque. Après un clic sur Télécharger, le navigateur le place dans le dossier Téléchargements de Windows, sauf si vous avez choisi un autre emplacement dans ses réglages.', 'Avec « Télécharger tout », vous obtenez une seule archive ZIP : faites un clic droit dessus puis « Extraire tout » pour récupérer les fichiers séparés.']
      },
      {
        title: 'L’iPhone ne rejoint pas le PC',
        paragraphs: ['Vérifiez que l’iPhone est sur le même Wi-Fi que le PC et pas en 4G/5G. Désactivez temporairement le Relais privé iCloud ou un VPN, et gardez Safari au premier plan : un verrouillage d’écran peut interrompre une grosse vidéo. Si Sendlyy affiche son écran d’aide, suivez ses conseils puis touchez Réessayer.'],
        links: [{ label: 'Résoudre un problème de connexion', href: '/depannage-connexion-webrtc' }]
      },
      {
        title: 'Uniquement des photos ? Un guide dédié existe',
        paragraphs: ['Pour des photos HEIC ou JPEG prises avec l’iPhone, le guide consacré aux photos détaille la sélection dans la photothèque et la question des formats. Ce guide-ci concerne surtout les documents et autres fichiers.'],
        links: [{ label: 'Transférer des photos iPhone vers PC', href: '/transfert-photo-iphone-pc' }]
      }
    ],
    faq: [
      ['Peut-on connecter un iPhone à un PC sans iTunes ?', 'Pour échanger des fichiers, oui : Sendlyy passe par les navigateurs et le Wi-Fi. Aucun logiciel Apple n’est à installer sur Windows et aucun câble n’est nécessaire.'],
      ['Puis-je envoyer un dossier complet ?', 'Le sélecteur d’iOS choisit des fichiers, pas des dossiers. Compressez le dossier dans l’app Fichiers (appui long puis Compresser) et envoyez l’archive ZIP obtenue.'],
      ['Les documents sont-ils modifiés pendant le transfert ?', 'Non. Le fichier arrive tel qu’il a été sélectionné, avec son extension et son contenu d’origine.'],
      ['Y a-t-il une taille maximale ?', 'Sendlyy ne fixe pas de limite stricte, mais un gros fichier demande un Wi-Fi stable et un iPhone qui reste allumé. Commencez par un petit fichier pour vérifier la connexion.'],
      ['Les fichiers restent-ils disponibles plus tard ?', 'Non. Sendlyy ne stocke rien : téléchargez les fichiers avant de fermer la page. La session expire après 15 minutes.']
    ]
  },

  '/transfert-fichier-android-pc': {
    updatedAt,
    eyebrow: 'Android → PC',
    title: 'Transférer des fichiers Android vers PC sans câble',
    heading: 'Transférer des fichiers d’Android vers un PC sans câble',
    description: 'Envoyez photos, vidéos, PDF et téléchargements d’un téléphone Android vers un PC Windows via Wi-Fi, depuis Chrome, sans câble USB, appli ni compte.',
    lead: 'Le câble USB n’est pas toujours sous la main, et le mode « Transfert de fichiers » ne s’active pas toujours du premier coup. Avec Sendlyy, il suffit que le téléphone Android et le PC soient sur le même Wi-Fi : le PC reçoit dans son navigateur, le téléphone envoie depuis Chrome ou Samsung Internet, sans application à installer.',
    steps: [
      ['Ouvrir Recevoir sur le PC', 'Allez sur sendlyy.net depuis le PC et choisissez Recevoir. Un QR code et un code à six chiffres s’affichent.'],
      ['Scanner avec le téléphone Android', 'Visez le QR code avec l’appareil photo ou Google Lens, puis ouvrez le lien. Vous pouvez aussi choisir Envoyer sur le téléphone et taper le code.'],
      ['Sélectionner et envoyer', 'Touchez « Choisir des photos & fichiers ». Android propose sa galerie ou son gestionnaire de fichiers : sélectionnez plusieurs éléments, puis glissez vers le haut ou appuyez sur Envoyer.'],
      ['Enregistrer sur le PC', 'Sur le PC, téléchargez chaque fichier ou utilisez « Télécharger tout » pour une archive ZIP.']
    ],
    sections: [
      {
        title: 'Trouver vos fichiers dans le sélecteur Android',
        paragraphs: ['Le choix des fichiers est géré par Android lui-même. Selon la version et la marque, vous verrez d’abord les photos récentes ou un explorateur. Ouvrez le menu de ce sélecteur pour accéder aux autres emplacements.'],
        bullets: ['Téléchargements : PDF, billets, pièces jointes enregistrées', 'Galerie et Appareil photo : photos, vidéos, captures d’écran', 'Documents et stockage interne : fichiers bureautiques et archives', 'Enregistrements audio, s’ils sont accessibles au sélecteur']
      },
      {
        title: 'Économie de batterie et onglet mis en pause',
        paragraphs: ['Certains téléphones Android limitent fortement les applications en arrière-plan pour économiser la batterie. Si vous changez d’application pendant l’envoi d’une longue vidéo, le navigateur peut être mis en pause et le transfert s’interrompre.', 'Gardez l’écran allumé et la page Sendlyy visible jusqu’au message « Envoi terminé ! ». Pour un gros lot, désactivez temporairement le mode économie d’énergie.']
      },
      {
        title: 'Câble USB, Quick Share ou Lien avec Windows ?',
        paragraphs: ['Chaque méthode a sa place. Le câble USB reste pratique pour copier un dossier entier. Quick Share et Lien avec Windows de Microsoft s’intègrent au système, mais demandent une application et souvent un compte. Sendlyy convient aux envois ponctuels : un navigateur de chaque côté, sans installation ni inscription.']
      },
      {
        title: 'Après la réception : archive ZIP et formats',
        paragraphs: ['« Télécharger tout » regroupe les fichiers dans une archive ZIP placée dans le dossier Téléchargements. Sous Windows, clic droit puis « Extraire tout ». Les fichiers gardent leur format : une vidéo reste dans le format produit par le téléphone, sans recompression par Sendlyy.']
      },
      {
        title: 'Le téléphone Android ne se connecte pas',
        paragraphs: ['Vérifiez que le Wi-Fi est activé sur le téléphone : s’il bascule en données mobiles, il ne peut pas joindre le PC. Un VPN, un bloqueur réseau ou un Wi-Fi invité qui isole les appareils peut aussi bloquer la liaison. Dans ce cas, activez le point d’accès du téléphone et connectez-y le PC.'],
        links: [{ label: 'Guide de dépannage de la connexion', href: '/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Faut-il activer le Bluetooth ou le débogage USB ?', 'Non. Sendlyy utilise le Wi-Fi et le navigateur ; ni Bluetooth, ni câble, ni réglage développeur ne sont nécessaires.'],
      ['Quel navigateur utiliser sur Android ?', 'Chrome, Samsung Internet, Firefox ou Edge dans une version récente. Mettez le navigateur à jour en cas de problème.'],
      ['Puis-je envoyer depuis Android vers un Mac ?', 'Oui. Le principe est identique : ouvrez Recevoir dans le navigateur du Mac et envoyez depuis le téléphone.'],
      ['Mes fichiers transitent-ils par Internet ?', 'Le serveur ne sert qu’à mettre les appareils en relation. Les fichiers passent directement par le réseau local, chiffrés, et ne sont jamais stockés.'],
      ['Puis-je reprendre un envoi interrompu ?', 'Non. Relancez simplement l’envoi des fichiers manquants, si besoin dans une nouvelle session.']
    ]
  },

  '/alternative-airdrop-windows': {
    updatedAt,
    eyebrow: 'AirDrop pour Windows',
    title: 'Alternative à AirDrop pour Windows et Android',
    heading: 'Existe-t-il un AirDrop pour Windows ?',
    description: 'AirDrop ne fonctionne pas avec Windows. Sendlyy offre une alternative dans le navigateur entre iPhone, Android et PC : QR code, même Wi-Fi, transfert direct.',
    lead: 'AirDrop est réservé aux appareils Apple : un PC Windows n’apparaît jamais dans la liste. Si vous cherchez « AirDrop pour Windows », Sendlyy reprend l’idée essentielle, un envoi direct entre deux appareils proches, mais dans le navigateur, ce qui le rend utilisable entre iPhone, Android, Windows, Mac ou Linux.',
    steps: [
      ['Ouvrir Recevoir sur l’appareil destinataire', 'Sur le PC Windows (ou tout autre appareil), ouvrez sendlyy.net et choisissez Recevoir pour afficher un QR code et un code à six chiffres.'],
      ['Rejoindre depuis l’autre appareil', 'Scannez le QR code avec le téléphone, ou choisissez Envoyer et tapez le code. Les deux appareils doivent être sur le même réseau.'],
      ['Envoyer fichiers ou texte', 'Sélectionnez des fichiers, ou collez un lien dans le champ de texte, puis envoyez. Le destinataire télécharge les fichiers ou copie le texte.']
    ],
    sections: [
      {
        title: 'Pourquoi AirDrop n’existe pas sur Windows',
        paragraphs: ['AirDrop repose sur des technologies propres à Apple, intégrées à iOS et macOS. Apple ne le propose pas pour Windows. Le « Partage de proximité » de Windows, lui, fonctionne entre PC Windows, et Quick Share relie surtout Android à Windows via une application. Aucun de ces outils ne relie simplement tous les systèmes entre eux.']
      },
      {
        title: 'Ce que Sendlyy garde de l’esprit AirDrop',
        paragraphs: ['Comme AirDrop, Sendlyy envoie les fichiers directement d’un appareil à l’autre, sans les déposer sur un cloud.'],
        bullets: ['Transfert direct sur le réseau local, chiffré par WebRTC', 'Aucun compte, aucune application à installer', 'Fichiers reçus dans leur format d’origine, sans compression', 'Plusieurs fichiers d’un coup, et partage de texte avec bouton Copier']
      },
      {
        title: 'Les différences à connaître',
        paragraphs: ['Sendlyy n’est pas une copie conforme d’AirDrop, et il vaut mieux le savoir avant de l’adopter.'],
        bullets: ['Pas de détection automatique : la connexion passe par un QR code ou un code', 'Les deux appareils doivent être sur le même réseau local, pas seulement proches', 'Le navigateur doit rester ouvert des deux côtés pendant l’envoi', 'Une session dure 15 minutes ; au-delà, on en crée une nouvelle']
      },
      {
        title: 'Des usages concrets entre iPhone, Android et PC',
        paragraphs: ['Récupérer sur le PC du bureau un PDF reçu sur l’iPhone, envoyer une vidéo d’un téléphone Android vers un ordinateur portable, passer un lien du PC vers le téléphone d’un collègue : dans chaque cas, l’appareil qui reçoit ouvre Recevoir et l’autre envoie. Entre deux appareils Apple, AirDrop reste évidemment le choix le plus simple.']
      },
      {
        title: 'Quand les appareils ne se voient pas',
        paragraphs: ['Là où AirDrop crée sa propre liaison sans fil, Sendlyy passe par le réseau existant. Un Wi-Fi invité, d’hôtel ou d’entreprise qui isole les appareils peut donc bloquer la connexion. Le partage de connexion du téléphone contourne généralement ce blocage, sans que les fichiers quittent la liaison locale.'],
        links: [{ label: 'Dépanner une connexion qui échoue', href: '/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Peut-on installer AirDrop sur un PC Windows ?', 'Non. AirDrop n’est disponible que sur les appareils Apple. Pour échanger avec Windows, il faut passer par une autre méthode, comme Sendlyy dans le navigateur.'],
      ['Sendlyy fonctionne-t-il sur Mac et Linux ?', 'Oui. Tout navigateur récent compatible WebRTC peut recevoir ou envoyer : Windows, macOS, Linux, Android ou iOS.'],
      ['Faut-il être à côté de l’autre appareil ?', 'Il faut surtout être sur le même réseau local. La proximité physique aide seulement à scanner le QR code.'],
      ['Puis-je envoyer à quelqu’un qui n’est pas connecté en même temps ?', 'Non. Le destinataire doit avoir sa page Recevoir ouverte pendant l’envoi. Pour un envoi différé, un service cloud ou un e-mail convient mieux.'],
      ['Sendlyy est-il aussi rapide qu’AirDrop ?', 'Cela dépend surtout de votre réseau Wi-Fi et de la taille des fichiers. Pour un résultat régulier, rapprochez-vous du routeur et gardez les deux pages au premier plan.'],
      ['Les fichiers sont-ils compressés comme sur une messagerie ?', 'Non. Contrairement à certaines messageries, Sendlyy transmet le fichier sélectionné sans le réduire ni le convertir.']
    ]
  },

  '/transfert-fichier-pc-telephone': {
    updatedAt,
    eyebrow: 'PC → téléphone',
    title: 'Transférer des fichiers du PC vers un téléphone',
    heading: 'Comment transférer des fichiers de votre PC vers votre téléphone ?',
    description: 'Envoyez des fichiers ou des photos d’un PC vers un Android ou un iPhone sans câble ni iTunes : ouvrez Recevoir sur le téléphone, Envoyer sur le PC.',
    lead: 'Un billet en PDF à avoir sur soi, des photos du PC à mettre sur l’iPhone, une musique pour le téléphone Android : Sendlyy fonctionne aussi dans ce sens. Il suffit d’inverser les rôles : le téléphone reçoit, le PC envoie, sur le même Wi-Fi et sans câble.',
    steps: [
      ['Sur le téléphone : choisir Recevoir', 'Ouvrez sendlyy.net dans le navigateur du téléphone et choisissez Recevoir. Notez le code à six chiffres affiché sous le QR code.'],
      ['Sur le PC : choisir Envoyer', 'Ouvrez sendlyy.net sur le PC, choisissez Envoyer et tapez le code du téléphone. Le PC n’a pas besoin de scanner le QR code.'],
      ['Sélectionner les fichiers du PC', 'Cliquez sur « Choisir des photos & fichiers », sélectionnez un ou plusieurs fichiers dans l’explorateur Windows, puis cliquez sur Envoyer.'],
      ['Télécharger sur le téléphone', 'Les fichiers apparaissent sur le téléphone : touchez Télécharger pour chacun, ou « Télécharger tout » pour une archive ZIP.']
    ],
    sections: [
      {
        title: 'Pourquoi c’est le téléphone qui reçoit',
        paragraphs: ['Dans Sendlyy, l’appareil qui reçoit crée la session. Pour aller du PC vers le téléphone, c’est donc le téléphone qui ouvre Recevoir. Taper le code à six chiffres sur le PC est plus simple que de scanner l’écran du téléphone avec une webcam.', 'Le champ de texte de la page Envoyer sert aussi à pousser un lien ou une adresse du PC vers le téléphone.']
      },
      {
        title: 'Où le téléphone range les fichiers',
        paragraphs: ['Le navigateur du téléphone enregistre les fichiers selon les règles du système.'],
        bullets: ['Android : en général dans le dossier Téléchargements, visible dans l’app Fichiers', 'iPhone : dans l’app Fichiers, dossier Téléchargements, avec Safari par défaut', 'Une archive ZIP s’ouvre d’un toucher dans l’app Fichiers de l’iPhone, qui la décompresse']
      },
      {
        title: 'Des photos du PC vers l’iPhone, sans iTunes',
        paragraphs: ['Une photo téléchargée depuis Safari arrive dans l’app Fichiers, pas directement dans l’app Photos. Ouvrez-la, touchez Partager puis « Enregistrer l’image ». Pour plusieurs photos, sélectionnez-les dans Fichiers puis utilisez Partager pour les enregistrer ensemble.', 'Pour une photothèque entière, une synchronisation ou un service de sauvegarde reste plus adapté.']
      },
      {
        title: 'Gros fichiers et stockage du téléphone',
        paragraphs: ['Avant d’envoyer une vidéo longue ou une grosse archive, vérifiez l’espace libre du téléphone. Gardez l’écran du téléphone allumé et la page de réception visible : si le téléphone se verrouille, le navigateur peut être suspendu et le transfert s’arrêter.']
      },
      {
        title: 'Le PC ne parvient pas à joindre le téléphone',
        paragraphs: ['Un PC fixe branché en Ethernet peut se trouver sur un autre réseau que le Wi-Fi du téléphone, par exemple sur une box avec réseau invité. Vérifiez que les deux appareils dépendent du même réseau, coupez un éventuel VPN, et recréez une session si le code a plus de 15 minutes.'],
        links: [{ label: 'Résoudre les échecs de connexion', href: '/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Comment transférer des fichiers du PC vers Android sans câble ?', 'Ouvrez Recevoir sur le téléphone Android, puis Envoyer sur le PC avec le code affiché. Les fichiers arrivent dans le navigateur du téléphone, prêts à être téléchargés.'],
      ['Faut-il iTunes pour mettre des photos du PC sur l’iPhone ?', 'Non. Les photos passent par Safari ; vous les ajoutez ensuite à l’app Photos avec Partager puis « Enregistrer l’image ».'],
      ['Puis-je envoyer un lien du PC vers le téléphone ?', 'Oui. Collez-le dans le champ de texte de la page Envoyer : il s’affiche sur le téléphone avec un bouton Copier.'],
      ['La musique et les vidéos sont-elles converties ?', 'Non. Sendlyy transmet les fichiers sans conversion. Le téléphone doit ensuite savoir lire le format reçu.'],
      ['Un téléphone peut-il recevoir d’un PC sous Mac ou Linux ?', 'Oui. Le PC n’a besoin que d’un navigateur récent : ouvrez Envoyer, tapez le code du téléphone et choisissez vos fichiers comme sous Windows.'],
      ['Faut-il garder le téléphone déverrouillé ?', 'Oui, pendant toute la réception. Un verrouillage d’écran peut suspendre Safari ou Chrome et interrompre le transfert en cours.']
    ]
  },

  '/transfert-fichier-android-iphone': {
    updatedAt,
    eyebrow: 'Android ↔ iPhone',
    title: 'Transférer des photos Android vers iPhone sans appli',
    heading: 'Comment transférer des photos d’Android vers iPhone ?',
    description: 'Envoyez photos, vidéos et fichiers d’un téléphone Android vers un iPhone, ou l’inverse, depuis le navigateur : même Wi-Fi, QR code, sans Bluetooth ni appli.',
    lead: 'Entre un Android et un iPhone, le Bluetooth ne sert à rien pour les fichiers et les outils intégrés ne sont pas faits pour dialoguer. Pour envoyer quelques photos ou vidéos d’un ami, Sendlyy relie les deux navigateurs sur le même Wi-Fi : l’iPhone reçoit, le téléphone Android envoie.',
    steps: [
      ['Sur l’iPhone : ouvrir Recevoir', 'Ouvrez sendlyy.net dans Safari et choisissez Recevoir. Le QR code apparaît à l’écran.'],
      ['Sur Android : scanner le QR code', 'Scannez le QR code de l’iPhone avec l’appareil photo ou Google Lens, puis ouvrez le lien. Sinon, choisissez Envoyer et tapez le code à six chiffres.'],
      ['Choisir les photos dans la galerie', 'Touchez « Choisir des photos & fichiers », sélectionnez les photos et vidéos, puis envoyez. Gardez les deux écrans allumés.'],
      ['Enregistrer sur l’iPhone', 'Sur l’iPhone, touchez Télécharger pour chaque photo, puis ajoutez-les à l’app Photos depuis l’app Fichiers.']
    ],
    sections: [
      {
        title: 'Faire passer les photos reçues dans l’app Photos',
        paragraphs: ['Safari enregistre les fichiers téléchargés dans l’app Fichiers, dossier Téléchargements. Pour les voir dans Photos, sélectionnez-les dans Fichiers, touchez Partager puis « Enregistrer les images » ; pour une vidéo, « Enregistrer la vidéo ».', 'Pour des photos, préférez Télécharger photo par photo : « Télécharger tout » crée une archive ZIP qu’il faudra d’abord décompresser dans Fichiers.']
      },
      {
        title: 'De l’iPhone vers Android : l’autre sens',
        paragraphs: ['Inversez les rôles : Recevoir sur le téléphone Android, Envoyer sur l’iPhone. Les photos de l’iPhone arrivent souvent au format HEIC, car Sendlyy ne les convertit pas. Beaucoup de téléphones Android récents les affichent, mais pas tous ; en cas de doute, choisissez « Le plus compatible » dans Réglages > Appareil photo > Formats de l’iPhone pour les prochaines photos.']
      },
      {
        title: 'Changer de téléphone : utilisez « Migrer vers iOS »',
        paragraphs: ['Sendlyy convient pour quelques dizaines de photos ou des fichiers précis, pas pour déménager tout un téléphone. Pour passer d’Android à un nouvel iPhone avec photos, contacts, messages et comptes, l’app officielle d’Apple « Migrer vers iOS » est l’outil adapté : elle s’utilise pendant la configuration initiale de l’iPhone.']
      },
      {
        title: 'Bluetooth, AirDrop et Quick Share entre les deux mondes',
        paragraphs: ['L’iPhone n’accepte pas les fichiers envoyés en Bluetooth depuis Android. AirDrop est conçu pour les appareils Apple et Quick Share pour Android ; la compatibilité entre les deux reste limitée à quelques modèles récents. WhatsApp ou un e-mail fonctionnent, mais compressent souvent les photos. Sendlyy transmet le fichier tel qu’il a été sélectionné, sans qu’aucun des deux téléphones ait besoin d’une application supplémentaire.']
      },
      {
        title: 'Deux téléphones sans Wi-Fi commun',
        paragraphs: ['Si les deux téléphones ne sont pas sur le même Wi-Fi, ou si celui-ci isole les appareils, activez le partage de connexion de l’un des téléphones et connectez l’autre à ce point d’accès. La connexion reste locale entre les deux téléphones. Coupez aussi le Relais privé iCloud ou un VPN s’ils sont actifs.'],
        links: [{ label: 'Dépanner la connexion entre appareils', href: '/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Peut-on transférer des photos Android vers iPhone sans application ?', 'Oui. Sendlyy fonctionne dans Safari sur l’iPhone et dans le navigateur d’Android ; rien n’est à installer.'],
      ['La qualité des photos est-elle conservée ?', 'Sendlyy n’applique aucune compression : la photo arrive telle que la galerie Android l’a fournie.'],
      ['Puis-je transférer mes contacts et messages ?', 'Non. Sendlyy transfère des fichiers et du texte. Pour un changement complet de téléphone, utilisez « Migrer vers iOS ».'],
      ['Pourquoi mes photos sont-elles dans Fichiers et pas dans Photos ?', 'C’est le fonctionnement des téléchargements de Safari. Utilisez Partager puis « Enregistrer les images » pour les ajouter à la photothèque.'],
      ['Combien de photos puis-je envoyer d’un coup ?', 'Il n’y a pas de quota fixe. Pour un gros lot, procédez en plusieurs envois de quelques dizaines de photos et gardez les deux écrans allumés jusqu’à la fin.']
    ]
  },

  '/partage-texte-entre-appareils': {
    updatedAt,
    eyebrow: 'Texte et liens',
    title: 'Partager du texte et des liens entre téléphone et PC',
    heading: 'Comment envoyer un texte ou un lien du téléphone vers le PC ?',
    description: 'Envoyez un lien, une adresse ou une note du téléphone vers le PC, ou l’inverse, et copiez-le en un clic. Sans e-mail, sans messagerie ni compte.',
    lead: 'Recopier à la main une longue URL vue sur le téléphone, ou s’envoyer un e-mail pour une simple adresse : c’est la perte de temps classique. Avec Sendlyy, vous collez le texte sur un appareil et il apparaît sur l’autre avec un bouton Copier.',
    steps: [
      ['Ouvrir Recevoir sur l’appareil de destination', 'Le texte va de l’appareil qui envoie vers celui qui reçoit. Ouvrez donc Recevoir là où vous voulez récupérer le texte, par exemple sur le PC.'],
      ['Connecter l’appareil source', 'Scannez le QR code avec le téléphone, ou choisissez Envoyer et tapez le code à six chiffres.'],
      ['Coller le texte et envoyer', 'Dans le champ « Ou tapez / collez un texte », collez votre lien ou votre note, puis envoyez.'],
      ['Copier sur l’autre appareil', 'Le texte s’affiche sous « Texte partagé ». Cliquez sur Copier, puis collez-le où vous voulez.']
    ],
    sections: [
      {
        title: 'Usages courants du partage de texte',
        paragraphs: ['La fonction texte rend service dès qu’un contenu court doit changer d’écran.'],
        bullets: ['Un lien trouvé sur le téléphone à ouvrir sur le grand écran du PC', 'Une adresse postale ou un numéro de suivi de colis', 'Un extrait de note à coller dans un document Word', 'Un message rédigé sur le PC à envoyer ensuite depuis le téléphone']
      },
      {
        title: 'Choisir le bon sens d’envoi',
        paragraphs: ['Pour aller du téléphone vers le PC, le PC ouvre Recevoir et le téléphone scanne le QR code. Pour aller du PC vers le téléphone, inversez : Recevoir sur le téléphone, Envoyer sur le PC avec le code à six chiffres. Pour répondre dans l’autre sens, ouvrez une seconde session avec les rôles inversés.']
      },
      {
        title: 'Texte et fichiers dans une même session',
        paragraphs: ['La page Envoyer propose à la fois la sélection de fichiers et le champ de texte. Vous pouvez donc envoyer une capture d’écran puis le lien correspondant sans recréer de session, tant qu’elle n’a pas expiré.']
      },
      {
        title: 'Mots de passe et informations sensibles',
        paragraphs: ['Le texte circule directement entre les deux appareils, chiffré, sans être enregistré sur le serveur. Il reste pourtant visible à l’écran et dans le presse-papiers. Pour un mot de passe, un gestionnaire de mots de passe synchronisé reste la meilleure option ; si vous utilisez Sendlyy, fermez la page après la copie.']
      },
      {
        title: 'Ce que le partage de texte ne remplace pas',
        paragraphs: ['Sendlyy n’est pas un presse-papiers synchronisé en permanence ni une application de notes : aucun historique n’est conservé, et le destinataire doit avoir sa page ouverte au moment de l’envoi.', 'Si vous échangez souvent du texte entre les mêmes appareils toute la journée, un outil de synchronisation intégré à votre système ou une application de notes sera plus confortable. Sendlyy reste utile pour un besoin ponctuel, sur n’importe quel appareil, y compris un PC qui n’est pas le vôtre.']
      },
      {
        title: 'Le texte n’apparaît pas sur l’autre appareil',
        paragraphs: ['Si l’appareil n’est pas connecté, le texte ne peut pas partir. Vérifiez le Wi-Fi des deux appareils, désactivez un VPN, et rouvrez une session si celle-ci a expiré.'],
        links: [{ label: 'Résoudre un problème de connexion', href: '/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Le texte est-il conservé quelque part ?', 'Non. Il s’affiche dans la page de réception et disparaît à sa fermeture. Copiez-le avant de quitter.'],
      ['Y a-t-il une limite de longueur ?', 'Le champ est prévu pour des contenus courts : liens, adresses, notes. Pour un long document, envoyez plutôt un fichier.'],
      ['La mise en forme est-elle conservée ?', 'Non. Seul le texte brut est transmis : gras, couleurs et images collées ne sont pas repris.'],
      ['Faut-il un compte ou une application ?', 'Non. Un navigateur sur chaque appareil suffit.'],
      ['Le lien reçu est-il cliquable ?', 'Copiez-le avec le bouton Copier, puis collez-le dans la barre d’adresse du navigateur. Vérifiez toujours un lien avant de l’ouvrir.']
    ]
  },

  '/depannage-connexion-webrtc': {
    updatedAt,
    eyebrow: 'Dépannage',
    title: 'Sendlyy ne se connecte pas : solutions de dépannage',
    heading: 'Pourquoi mes deux appareils ne se connectent-ils pas ?',
    description: 'Session expirée, Wi-Fi invité, VPN, écran verrouillé : les causes d’un échec de connexion Sendlyy et les solutions, dont le partage de connexion du téléphone.',
    lead: 'Sendlyy relie vos deux appareils directement sur le réseau local, sans serveur relais pour les fichiers. C’est ce qui garantit que rien n’est stocké, mais cela signifie aussi que le réseau doit laisser les deux appareils communiquer. Quand ce n’est pas le cas, la cause est presque toujours l’une de celles décrites ici.',
    steps: [
      ['Repartir d’une session neuve', 'Sur l’appareil qui reçoit, rechargez la page et choisissez Recevoir. Utilisez uniquement le nouveau QR code ou le nouveau code à six chiffres.'],
      ['Vérifier le réseau des deux appareils', 'Ouvrez les réglages Wi-Fi des deux côtés : même nom de réseau, et pas de téléphone resté en 4G/5G.'],
      ['Couper VPN, proxy et Relais privé', 'Désactivez-les temporairement sur les deux appareils, puis touchez Réessayer.'],
      ['Passer par le partage de connexion', 'Si le réseau isole les appareils, connectez l’ordinateur au point d’accès du téléphone, puis relancez une session.']
    ],
    sections: [
      {
        title: 'Reconnaître l’écran « Les deux appareils ne se trouvent pas »',
        paragraphs: ['Quand la liaison directe n’aboutit pas après une vingtaine de secondes, ou que le navigateur signale un échec, Sendlyy affiche une fenêtre intitulée « Les deux appareils ne se trouvent pas ». Elle rappelle les vérifications essentielles et propose deux actions : le bouton Réessayer, qui relance la connexion, et un lien vers ce guide.', 'Cet écran signifie que le réseau bloque la liaison directe : vos fichiers ne sont ni perdus ni envoyés ailleurs.']
      },
      {
        title: 'Session expirée ou ancien code',
        paragraphs: ['Une session Sendlyy dure 15 minutes. Un QR code photographié plus tôt, un onglet resté ouvert depuis la veille ou un code tapé avec une erreur mènent au message « Session expirée ». La solution est simple : recréez une session avec Recevoir et utilisez le nouveau code.']
      },
      {
        title: 'Wi-Fi invité, hôtel, école : l’isolation des appareils',
        paragraphs: ['Beaucoup de réseaux publics ou d’entreprise empêchent volontairement les appareils connectés de se voir entre eux, pour des raisons de sécurité. C’est fréquent sur les Wi-Fi invités des box, dans les hôtels, les écoles, les bureaux et les gares. Le téléphone et le PC ont bien Internet, mais ne peuvent pas se joindre.', 'Même chose si les appareils sont sur deux réseaux différents : un PC en Ethernet sur une box, un téléphone sur le Wi-Fi invité de la même box, ou un téléphone en données mobiles.']
      },
      {
        title: 'Le partage de connexion, étape par étape',
        paragraphs: ['Le contournement le plus fiable consiste à créer votre propre réseau local avec le téléphone. Le transfert circule alors sur la liaison directe entre le téléphone et l’ordinateur.'],
        bullets: ['iPhone : Réglages > Partage de connexion > activez « Autoriser d’autres utilisateurs »', 'Android : Paramètres > Réseau ou Connexions > Point d’accès mobile (le nom varie selon la marque)', 'Sur l’ordinateur, connectez-vous à ce nouveau Wi-Fi avec le mot de passe affiché sur le téléphone', 'Rechargez Sendlyy des deux côtés et créez une nouvelle session avec Recevoir']
      },
      {
        title: 'VPN, proxy et Relais privé iCloud',
        paragraphs: ['Un VPN fait passer le trafic par un tunnel distant et peut masquer l’adresse locale de l’appareil. Un proxy ou un filtre réseau d’entreprise peut bloquer WebRTC. Sur iPhone, le Relais privé iCloud modifie aussi le trafic de Safari. Désactivez-les le temps du transfert, puis réactivez-les.']
      },
      {
        title: 'Onglet en arrière-plan, écran verrouillé ou navigateur ancien',
        paragraphs: ['Les téléphones suspendent les pages qui ne sont plus visibles. Si vous changez d’application ou laissez l’écran se verrouiller, la connexion peut tomber, même en plein transfert.'],
        bullets: ['Gardez la page Sendlyy au premier plan sur les deux appareils', 'Désactivez le verrouillage automatique le temps d’un gros envoi', 'Mettez à jour Safari, Chrome, Edge ou Firefox', 'Évitez les navigateurs intégrés aux applications : ouvrez le lien dans le navigateur principal']
      }
    ],
    faq: [
      ['Pourquoi Sendlyy n’utilise-t-il pas de serveur relais ?', 'Sans relais, vos fichiers ne passent jamais par un serveur tiers. La contrepartie : les deux appareils doivent pouvoir se joindre sur le réseau local.'],
      ['Le partage de connexion consomme-t-il mes données mobiles ?', 'Les fichiers passent par la liaison locale entre le téléphone et l’ordinateur. Seule la mise en relation et le chargement de la page utilisent un peu d’Internet.'],
      ['Puis-je envoyer à un appareil situé ailleurs ?', 'Non. Sendlyy est conçu pour deux appareils sur le même réseau local. Pour un destinataire éloigné, un service de partage cloud est plus adapté.'],
      ['Le bouton Réessayer ne change rien, que faire ?', 'Changez de réseau : le partage de connexion du téléphone règle la grande majorité des blocages. Recréez ensuite une session.'],
      ['La connexion se coupe au milieu de l’envoi, pourquoi ?', 'Le plus souvent, un écran s’est verrouillé ou une page est passée en arrière-plan. Relancez l’envoi des fichiers manquants en gardant les deux pages visibles.']
    ]
  },
  '/comparatif-localsend-pairdrop-snapdrop': {
    updatedAt,
    eyebrow: 'Comparatif',
    title: 'Sendlyy, LocalSend, PairDrop ou Snapdrop : lequel choisir ?',
    heading: 'Sendlyy, LocalSend, PairDrop ou Snapdrop : lequel choisir ?',
    description: 'Comparatif honnête de quatre outils gratuits de transfert sans câble : installation, détection des appareils, hors ligne et réseaux bloqués.',
    lead: 'Sendlyy, LocalSend, PairDrop et Snapdrop envoient tous des fichiers d’un appareil à l’autre sans câble ni compte. Ils ne fonctionnent pourtant pas de la même façon, et le meilleur choix dépend de votre situation : pouvez-vous installer une application, avez-vous Internet, votre réseau laisse-t-il passer les connexions directes ? Ce comparatif répond franchement, y compris quand un autre outil fait mieux que Sendlyy.',
    steps: [
      ['Savoir si vous pouvez installer une application', 'Sur un ordinateur de travail, un PC partagé ou le téléphone d’un proche, l’installation est souvent impossible ou indésirable. Dans ce cas, éliminez LocalSend et gardez un outil qui fonctionne dans le navigateur.'],
      ['Vérifier si vous avez Internet', 'Sans aucune connexion Internet, seul LocalSend fonctionne, car il découvre les appareils directement sur le réseau local. Sendlyy, PairDrop et Snapdrop ont besoin d’Internet pour ouvrir la page et mettre les appareils en relation.'],
      ['Tenir compte du réseau', 'Un Wi-Fi invité, d’hôtel ou d’entreprise bloque souvent les connexions directes. Sendlyy refuse alors de faire passer vos fichiers par un serveur et vous propose le partage de connexion du téléphone ; PairDrop peut utiliser un relais selon l’instance.'],
      ['Faire un essai avec un petit fichier', 'Quel que soit l’outil, envoyez d’abord une photo pour vérifier que les deux appareils se voient, puis lancez le gros envoi en gardant les écrans allumés.']
    ],
    sections: [
      {
        title: 'Le tableau comparatif',
        paragraphs: ['Le tableau résume les différences qui comptent au moment d’envoyer un fichier. Les quatre outils sont gratuits et aucun ne demande de compte. Les fonctions des autres projets peuvent évoluer : vérifiez leur site officiel avant de vous décider.'],
        table: {
          caption: 'Comparaison de Sendlyy, LocalSend, PairDrop et Snapdrop',
          head: ['Critère', 'Sendlyy', 'LocalSend', 'PairDrop', 'Snapdrop'],
          rows: [
            ['Installation', 'Aucune, dans le navigateur', 'Application sur chaque appareil', 'Aucune, dans le navigateur (installable)', 'Aucune, dans le navigateur'],
            ['Trouver l’autre appareil', 'QR code ou code à 6 chiffres', 'Détection automatique sur le réseau local', 'Détection automatique, appareils appairés ou code de salle', 'Détection automatique sur le même réseau'],
            ['Sans connexion Internet', 'Non', 'Oui, réseau local uniquement', 'Non', 'Non'],
            ['Réseau qui bloque le direct', 'Pas de relais : le fichier ne passe jamais par un serveur', 'Les appareils doivent se voir sur le réseau local', 'Relais possible selon l’instance', 'Selon l’instance'],
            ['Partage de texte', 'Oui', 'Oui', 'Oui', 'Oui'],
            ['Compte', 'Aucun', 'Aucun', 'Aucun', 'Aucun'],
            ['Code source', 'Non publié', 'Open source', 'Open source', 'Open source']
          ]
        }
      },
      {
        title: 'Quand choisir Sendlyy',
        paragraphs: ['Sendlyy convient à l’envoi ponctuel entre deux appareils qui ne se connaissent pas : un iPhone vers un PC Windows, le téléphone d’un ami vers le vôtre, un ordinateur de bureau vers un smartphone. Il suffit d’ouvrir le site, de scanner le QR code ou de taper le code à six chiffres. Rien à installer, rien à configurer.', 'Les fichiers passent directement d’un navigateur à l’autre. Sendlyy ne les stocke pas et ne les relaie pas : si le réseau empêche la connexion directe, l’envoi échoue avec une explication plutôt que de transiter par un serveur.']
      },
      {
        title: 'Quand préférer LocalSend',
        paragraphs: ['LocalSend est une application open source pour Windows, macOS, Linux, Android et iOS. Une fois installée sur vos appareils, elle les retrouve automatiquement et fonctionne même sans Internet, par exemple sur le réseau d’un routeur hors ligne ou d’un partage de connexion. Pour des transferts quotidiens entre vos propres appareils, c’est un excellent choix.']
      },
      {
        title: 'Quand préférer PairDrop ou Snapdrop',
        paragraphs: ['Snapdrop a popularisé le transfert dans le navigateur : les appareils ouverts sur le même réseau apparaissent automatiquement. PairDrop, projet open source issu de Snapdrop, ajoute l’appairage durable d’appareils, des salles accessibles avec un code et un relais quand la connexion directe échoue. Si vous acceptez qu’un serveur relais transporte vos fichiers chiffrés sur un réseau difficile, PairDrop peut réussir là où Sendlyy s’arrête.']
      },
      {
        title: 'Ce que Sendlyy ne fait pas',
        paragraphs: ['Sendlyy ne détecte pas les appareils à proximité : il faut un QR code ou un code. Il ne fonctionne pas hors ligne et ne contourne pas un réseau qui bloque le pair-à-pair, par choix, pour qu’aucun fichier ne passe par un serveur. Dans ce cas, le partage de connexion du téléphone règle presque toujours le problème.'],
        links: [{ label: 'Lire le guide de dépannage', href: '/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Quel est l’outil le plus rapide ?', 'Sur un même Wi-Fi, les quatre utilisent une connexion directe et la vitesse dépend surtout du réseau. Un relais, quand il est utilisé, est généralement plus lent qu’une connexion directe.'],
      ['Lequel protège le mieux mes fichiers ?', 'Les quatre chiffrent les échanges. La différence tient au chemin : Sendlyy et LocalSend ne font jamais passer le fichier par un serveur relais.'],
      ['Puis-je envoyer d’un iPhone vers un PC Windows ?', 'Oui avec les quatre outils. Sans installation, Sendlyy, PairDrop et Snapdrop fonctionnent dans Safari et dans le navigateur du PC.'],
      ['Pourquoi Sendlyy n’utilise-t-il pas de relais ?', 'Un relais coûte de l’argent et fait transiter vos fichiers par un serveur. Sendlyy reste gratuit et strictement direct, quitte à vous proposer une autre solution réseau en cas d’échec.']
    ]
  },

  '/transfert-video-iphone-pc': {
    updatedAt: '2026-12-25',
    eyebrow: 'Vidéos iPhone → PC',
    title: 'Transférer des vidéos iPhone vers PC sans câble',
    heading: 'Comment transférer des vidéos d’un iPhone vers un PC sans câble ?',
    description: 'Envoyez vos vidéos 4K ou longues de l’iPhone vers un PC Windows depuis le navigateur : sans câble, sans iTunes, sans cloud, en qualité d’origine (.MOV).',
    lead: 'Les vidéos sont ce qu’il y a de plus pénible à sortir d’un iPhone. Trop lourdes pour un e-mail, compressées par les messageries, bloquées par un iCloud saturé, et l’importation par câble dans Photos de Windows s’arrête souvent au milieu d’un long clip. Sendlyy procède autrement : une page ouverte sur le PC, un QR code scanné avec l’iPhone, et les vidéos passent directement du téléphone à l’ordinateur, dans leur qualité d’origine.',
    steps: [
      ['Ouvrir sendlyy.net sur le PC', 'Dans Chrome ou Edge sur votre PC Windows, allez sur sendlyy.net. Un QR code et un code à 6 chiffres s’affichent. Laissez cet onglet ouvert et visible.'],
      ['Scanner le QR code avec l’iPhone', 'Visez le QR code avec l’appareil photo de l’iPhone et touchez le lien proposé : il s’ouvre dans Safari. Si le scan est peu pratique, ouvrez sendlyy.net sur l’iPhone et saisissez le code à 6 chiffres.'],
      ['Choisir les vidéos et envoyer', 'Touchez le sélecteur de fichiers, ouvrez votre photothèque et sélectionnez une ou plusieurs vidéos. Touchez Envoyer, puis gardez Safari au premier plan, écran allumé, jusqu’à la fin de la barre de progression.'],
      ['Télécharger les vidéos sur le PC', 'Chaque vidéo apparaît sur la page du PC à son arrivée. Cliquez sur Télécharger pour l’enregistrer, par défaut dans le dossier Téléchargements de Windows.']
    ],
    sections: [
      {
        title: 'Pourquoi les vidéos d’iPhone sont plus difficiles à transférer que les photos',
        paragraphs: ['Une photo pèse quelques mégaoctets. Une vidéo joue dans une autre catégorie : selon Apple, une minute filmée en 4K à 60 images par seconde occupe environ 400 Mo, et environ 170 Mo à 30 images par seconde. Dix minutes de spectacle d’école ou de discours de mariage atteignent vite plusieurs gigaoctets.', 'C’est ce poids qui met en échec les méthodes habituelles. L’e-mail refuse la pièce jointe, WhatsApp et les autres messageries recompressent le clip, l’offre gratuite d’iCloud est pleine, et l’importation par câble peut échouer sur un seul gros fichier. Envoyer la vidéo directement d’un appareil à l’autre évite le détour par un serveur et l’attente du téléversement.']
      },
      {
        title: 'Qualité d’origine : le fichier .MOV arrive tel qu’il a été filmé',
        paragraphs: ['Sendlyy ne convertit rien et ne recompresse rien. Le PC reçoit le fichier que l’iPhone lui remet, en général un .MOV enregistré en HEVC (H.265), avec sa définition, sa cadence d’images et son audio inchangés. Pour une longue vidéo, iOS peut afficher brièvement « Préparation » avant le départ : c’est l’iPhone qui prépare le fichier, pas Sendlyy qui le modifie.', 'La difficulté se situe côté Windows : le HEVC n’est pas toujours lisible d’emblée. Si la vidéo s’ouvre avec le son mais une image noire, ou ne s’ouvre pas du tout, installez les Extensions vidéo HEVC depuis le Microsoft Store, ou lisez simplement le fichier avec VLC, gratuit, qui prend en charge le .MOV et le HEVC.']
      },
      {
        title: 'Envoyer des vidéos 4K de plusieurs gigaoctets',
        paragraphs: ['Sendlyy ne fixe pas de plafond de taille, mais les très grosses vidéos dépendent du navigateur et de l’espace libre sur l’appareil qui reçoit. Sur un PC équipé d’un Chrome ou d’un Edge récent, les gros fichiers sont écrits sur le disque au fur et à mesure de leur arrivée au lieu d’être gardés en mémoire : plusieurs Go sont donc possibles. D’autres navigateurs peuvent atteindre leurs limites plus tôt.', 'Un transfert ne se poursuit pas en arrière-plan et ne reprend pas après la fermeture de la page : préparez donc les deux appareils avant un envoi long.'],
        bullets: ['Vérifiez que le PC dispose de plus d’espace libre que le poids total des vidéos', 'Sur l’iPhone, réglez le verrouillage automatique sur Jamais le temps de l’envoi et branchez le chargeur', 'Gardez Safari au premier plan : ne changez pas d’app et ne verrouillez pas le téléphone', 'Restez près de la box ; la bande Wi-Fi 5 GHz est nettement plus rapide', 'Envoyez les très longues vidéos une par une plutôt que vingt à la fois']
      },
      {
        title: 'Si l’iPhone et le PC n’arrivent pas à se connecter',
        paragraphs: ['Sendlyy fonctionne le mieux quand les deux appareils sont sur le même réseau Wi-Fi. Sur certains réseaux, la connexion directe peut échouer : Wi-Fi invité ou d’hôtel qui isole les appareils, VPN actif sur l’un des deux, iPhone repassé discrètement en données mobiles. Coupez le VPN, vérifiez que les deux appareils affichent le même nom de réseau, rechargez la page du PC pour obtenir un nouveau code et réessayez.'],
        links: [{ label: 'Dépanner une connexion qui ne démarre pas', href: '/depannage-connexion-webrtc' }]
      },
      {
        title: 'Où passent vos vidéos, et où elles ne passent pas',
        paragraphs: ['Les vidéos vont de l’iPhone au PC par une connexion WebRTC directe, chiffrée en transit par WebRTC. Le serveur de Sendlyy sert seulement à mettre les deux navigateurs en relation ; les vidéos n’y sont pas stockées. Aucun compte à créer, rien à installer, et le service est gratuit.', 'Une fois les deux appareils connectés, chacun peut envoyer à l’autre. La même session permet donc de renvoyer un fichier du PC vers l’iPhone.']
      },
      {
        title: 'Des photos ou des documents plutôt que des vidéos ?',
        paragraphs: ['La méthode est la même, mais les questions changent : le HEIC pour les images, l’app Fichiers et iCloud Drive pour les documents. Chaque cas a son guide.'],
        links: [{ label: 'Transférer des photos iPhone vers PC', href: '/transfert-photo-iphone-pc' }, { label: 'Transférer des fichiers iPhone vers PC', href: '/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['La vidéo perd-elle en qualité pendant le transfert ?', 'Non. Sendlyy ne la recompresse pas et ne la convertit pas. Une vidéo 4K en HEVC reste un fichier .MOV 4K en HEVC sur le PC.'],
      ['Quelle taille de vidéo peut-on envoyer ?', 'Il n’y a pas de plafond fixe. Tout dépend du navigateur et de l’espace disque libre sur le PC. Avec un Chrome ou un Edge récent, plusieurs Go sont possibles ; au-delà, envoyez les vidéos une par une.'],
      ['Puis-je verrouiller l’iPhone ou changer d’app pendant l’envoi ?', 'Non. iOS met Safari en pause en arrière-plan, ce qui interrompt le transfert. Gardez la page au premier plan et l’écran allumé jusqu’à la fin.'],
      ['Pourquoi ma vidéo n’a-t-elle pas d’image sur Windows ?', 'Le fichier est intact, mais Windows n’a pas le codec HEVC. Installez les Extensions vidéo HEVC du Microsoft Store ou ouvrez la vidéo avec VLC.'],
      ['Les vidéos sont-elles supprimées de l’iPhone ?', 'Non. Le PC reçoit une copie. Les originaux restent dans votre photothèque tant que vous ne les supprimez pas vous-même.'],
      ['Est-ce que cela fonctionne si mes vidéos sont dans iCloud ?', 'Oui, mais si « Optimiser le stockage de l’iPhone » est activé, l’iPhone doit d’abord télécharger l’original depuis iCloud, ce qui peut prendre un moment avant le début de l’envoi.']
    ]
  }
};
