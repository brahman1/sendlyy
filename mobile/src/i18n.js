const translations = {
  fr: {
    back: 'Retour', homeLabel: 'Accueil Sendlyy', directP2P: 'P2P direct',
    heroEyebrow: 'SANS CLOUD · SANS COMPTE', heroTitleStart: 'Tes fichiers,', heroTitleAccent: 'directement.',
    heroSubtitle: 'Transfère des fichiers entre téléphones ou vers un ordinateur. Les fichiers restent entre tes appareils.',
    send: 'Envoyer', sendHint: 'Scanner ou saisir un code', receive: 'Recevoir', receiveHint: 'Créer un QR code temporaire',
    privacyTitle: 'Connexion directe uniquement', privacyText: 'Aucun relais TURN et aucun stockage serveur.',
    sendEyebrow: 'ENVOYER', sendTitle: 'Rejoins l’autre appareil', sendIntro: 'Scanne son QR code ou saisis le code à 6 chiffres affiché.',
    scanQr: 'Scanner le QR code', rearCamera: 'Utilise la caméra arrière', or: 'ou', connectionCode: 'Code de connexion', continue: 'Continuer',
    chooseFiles: 'Choisir des fichiers', fileTypes: 'Photos, vidéos et documents', shareText: 'Partager du texte',
    textPlaceholder: 'Colle un mot de passe, un lien, un code ou une note…', sensitiveText: 'Masquer comme texte sensible', addText: 'Ajouter le texte',
    sendFiles: 'Envoyer les fichiers', sendItems: 'Envoyer {count} élément{s}', preparing: 'Préparation…', remove: 'Retirer',
    receiveEyebrow: 'RECEVOIR', receiveTitle: 'Connecte l’autre appareil', receiveIntro: 'Il peut scanner ce QR code avec Sendlyy ou son navigateur.',
    temporaryCode: 'CODE TEMPORAIRE', copy: 'Copier', copyCode: 'Copier le code', receivedFiles: 'Fichiers reçus', emptyFiles: 'Les fichiers apparaîtront ici.',
    saveAll: 'Enregistrer tout', downloadAll: 'Télécharger tout', receiving: 'Réception', complete: 'Terminé', save: 'Enregistrer', download: 'Télécharger',
    show: 'Afficher', hide: 'Masquer', share: 'Partager', receivedText: 'Texte reçu',
    statusSecure: 'Connexion sécurisée…', statusWaitingReceiver: 'En attente de l’autre appareil…', statusWaitingSender: 'Recherche de l’autre appareil…',
    statusNetworkError: 'Réseau indisponible', statusRetry: 'Connexion interrompue, nouvelle tentative…', statusExpired: 'Ce code a expiré ou est invalide.',
    statusDeviceFound: 'Appareil détecté…', statusPeerLeft: 'L’autre appareil s’est déconnecté.', statusDirectFailed: 'Connexion directe impossible. Essaie le même Wi-Fi.',
    statusConnected: 'Connexion directe établie', statusClosed: 'Connexion directe fermée', statusJoining: 'Connexion à la session…',
    statusCreating: 'Création de la session…', statusCreateFailed: 'Impossible de créer la session. Vérifie Internet.',
    invalidCode: 'Saisis un code valide à 6 chiffres.', scanInstruction: 'Scanne le QR code Sendlyy', cancelScan: 'Annuler le scan',
    scanUnavailable: 'Le scanner n’est pas disponible. Saisis le code manuellement.', peersConnected: 'Les deux appareils sont connectés directement.',
    transferDone: 'Transfert terminé', allSent: 'Tous les éléments ont été envoyés.', transferFailed: 'Le transfert a échoué.', notReady: 'La connexion directe n’est pas prête.',
    interrupted: 'La connexion a été interrompue.', codeCopied: 'Code copié.', textCopied: 'Texte copié.', textAdded: 'Texte ajouté à l’envoi.',
    emptyText: 'Ajoute un texte avant de continuer.', fileReceived: '{name} a été reçu.', shareDialog: 'Enregistrer ou partager', allShareDialog: 'Enregistrer ou partager tous les fichiers',
    allSaved: 'Sélectionne une destination pour enregistrer les fichiers.', language: 'Langue', filesUnit: 'fichier{s}', itemsUnit: 'élément{s}',
  },
  en: {
    back: 'Back', homeLabel: 'Sendlyy home', directP2P: 'Direct P2P',
    heroEyebrow: 'NO CLOUD · NO ACCOUNT', heroTitleStart: 'Your files,', heroTitleAccent: 'directly.',
    heroSubtitle: 'Transfer files between phones or to a computer. Your files stay between your devices.',
    send: 'Send', sendHint: 'Scan or enter a code', receive: 'Receive', receiveHint: 'Create a temporary QR code',
    privacyTitle: 'Direct connection only', privacyText: 'No TURN relay and no server storage.',
    sendEyebrow: 'SEND', sendTitle: 'Join the other device', sendIntro: 'Scan its QR code or enter the 6-digit code shown.',
    scanQr: 'Scan the QR code', rearCamera: 'Uses the rear camera', or: 'or', connectionCode: 'Connection code', continue: 'Continue',
    chooseFiles: 'Choose files', fileTypes: 'Photos, videos and documents', shareText: 'Share text',
    textPlaceholder: 'Paste a password, link, code or note…', sensitiveText: 'Hide as sensitive text', addText: 'Add text',
    sendFiles: 'Send files', sendItems: 'Send {count} item{s}', preparing: 'Preparing…', remove: 'Remove',
    receiveEyebrow: 'RECEIVE', receiveTitle: 'Connect the other device', receiveIntro: 'It can scan this QR code with Sendlyy or its browser.',
    temporaryCode: 'TEMPORARY CODE', copy: 'Copy', copyCode: 'Copy code', receivedFiles: 'Received files', emptyFiles: 'Files will appear here.',
    saveAll: 'Save all', downloadAll: 'Download all', receiving: 'Receiving', complete: 'Done', save: 'Save', download: 'Download',
    show: 'Show', hide: 'Hide', share: 'Share', receivedText: 'Received text',
    statusSecure: 'Securing connection…', statusWaitingReceiver: 'Waiting for the other device…', statusWaitingSender: 'Looking for the other device…',
    statusNetworkError: 'Network unavailable', statusRetry: 'Connection interrupted, trying again…', statusExpired: 'This code has expired or is invalid.',
    statusDeviceFound: 'Device found…', statusPeerLeft: 'The other device disconnected.', statusDirectFailed: 'Direct connection failed. Try the same Wi-Fi network.',
    statusConnected: 'Direct connection established', statusClosed: 'Direct connection closed', statusJoining: 'Joining session…',
    statusCreating: 'Creating session…', statusCreateFailed: 'Unable to create a session. Check your internet connection.',
    invalidCode: 'Enter a valid 6-digit code.', scanInstruction: 'Scan the Sendlyy QR code', cancelScan: 'Cancel scan',
    scanUnavailable: 'The scanner is unavailable. Enter the code manually.', peersConnected: 'Both devices are connected directly.',
    transferDone: 'Transfer complete', allSent: 'All items were sent.', transferFailed: 'Transfer failed.', notReady: 'The direct connection is not ready.',
    interrupted: 'The connection was interrupted.', codeCopied: 'Code copied.', textCopied: 'Text copied.', textAdded: 'Text added to the transfer.',
    emptyText: 'Add some text before continuing.', fileReceived: '{name} was received.', shareDialog: 'Save or share', allShareDialog: 'Save or share all files',
    allSaved: 'Choose a destination to save the files.', language: 'Language', filesUnit: 'file{s}', itemsUnit: 'item{s}',
  },
};

const STORAGE_KEY = 'sendlyy-mobile-language';

export function detectLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && translations[saved]) return saved;
  return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export function setLanguage(language) {
  const next = translations[language] ? language : 'en';
  localStorage.setItem(STORAGE_KEY, next);
  document.documentElement.lang = next;
  return next;
}

export function translate(language, key, variables = {}) {
  let value = translations[language]?.[key] ?? translations.en[key] ?? key;
  for (const [name, replacement] of Object.entries(variables)) value = value.replaceAll(`{${name}}`, String(replacement));
  return value;
}

export function applyStaticTranslations(language) {
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = translate(language, element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = translate(language, element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', translate(language, element.dataset.i18nAriaLabel));
  });
}
