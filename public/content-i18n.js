(() => {
  'use strict';

  const COPY = {
    fr: {
      skip: 'Aller au contenu', language: 'Langue', home: 'Accueil', navMain: 'Navigation principale', breadcrumb: 'Fil d’Ariane', navSecondary: 'Navigation secondaire', launch: 'Lancer Sendlyy', start: 'Commencer un transfert →', needHelp: 'Besoin d’aide ?', threeSteps: 'En trois étapes', howTo: 'Comment faire', faq: 'Questions fréquentes', related: 'À consulter aussi', read: 'Lire →', promise: 'Sans compte · Sans stockage cloud Sendlyy · Dans le navigateur', ready: 'Prêt à transférer vos fichiers ?', open: 'Ouvrir Sendlyy →',
      helpLead: 'Créez une nouvelle session, gardez les deux pages actives et vérifiez le réseau si la connexion ne démarre pas.',
      aboutLead: 'Sendlyy est un outil web de transfert direct, chiffré et sans compte entre appareils compatibles.',
      termsLead: 'Utilisez Sendlyy légalement, uniquement pour des fichiers que vous êtes autorisé à partager.',
      contactLead: 'Signalez un bug ou proposez une amélioration via le suivi public GitHub, sans publier de données personnelles.',
      termsItems: [['Objet du service', 'Sendlyy aide deux navigateurs à établir une session temporaire. Ce n’est ni une sauvegarde ni un stockage permanent.'], ['Utilisation autorisée', 'Vous devez disposer des droits nécessaires sur les fichiers envoyés et respecter la loi ainsi que les droits des tiers.'], ['Votre responsabilité', 'Vérifiez le destinataire et conservez vos propres sauvegardes. Fermez la session si son lien a été partagé par erreur.'], ['Disponibilité', 'Le fonctionnement dépend des appareils, des navigateurs et du réseau. Un VPN ou un pare-feu peut bloquer WebRTC.']],
      contactItems: [['Avant de signaler un bug', 'Créez une nouvelle session, actualisez les navigateurs et réessayez sans VPN.'], ['Informations utiles', 'Indiquez les appareils, les navigateurs, le message d’erreur et l’étape où le transfert s’arrête.'], ['Respect de la vie privée', 'Les tickets GitHub sont publics. Ne joignez aucun fichier personnel, secret ou confidentiel.']],
      report: 'Ouvrir un ticket sur GitHub →'
    },
    en: {
      skip: 'Skip to content', language: 'Language', home: 'Home', navMain: 'Main navigation', breadcrumb: 'Breadcrumb', navSecondary: 'Secondary navigation', launch: 'Launch Sendlyy', start: 'Start a transfer →', needHelp: 'Need help?', threeSteps: 'In three steps', howTo: 'How to do it', faq: 'Frequently asked questions', related: 'You may also like', read: 'Read →', promise: 'No account · No Sendlyy cloud storage · In your browser', ready: 'Ready to transfer your files?', open: 'Open Sendlyy →',
      helpLead: 'Create a new session, keep both pages active, and check the network if the connection does not start.',
      aboutLead: 'Sendlyy is a direct, encrypted, account-free web transfer tool for compatible devices.',
      termsLead: 'Use Sendlyy lawfully and only for files you are authorized to share.',
      contactLead: 'Report a bug or suggest an improvement through the public GitHub tracker without publishing personal data.',
      termsItems: [['Service purpose', 'Sendlyy helps two browsers establish a temporary session. It is not a backup or permanent storage service.'], ['Permitted use', 'You must have the necessary rights to the files you send and comply with applicable law and third-party rights.'], ['Your responsibility', 'Check the recipient and keep your own backups. Close the session if its link was shared by mistake.'], ['Availability', 'Operation depends on devices, browsers, and the network. A VPN or firewall may block WebRTC.']],
      contactItems: [['Before reporting a bug', 'Create a new session, update both browsers, and try again without a VPN.'], ['Useful information', 'Include the devices, browsers, visible error, and the exact step where the transfer stops.'], ['Protect your privacy', 'GitHub issues are public. Never attach personal, secret, or confidential files.']],
      report: 'Open a GitHub issue →'
    },
    es: {
      skip: 'Saltar al contenido', language: 'Idioma', home: 'Inicio', navMain: 'Navegación principal', breadcrumb: 'Ruta de navegación', navSecondary: 'Navegación secundaria', launch: 'Abrir Sendlyy', start: 'Iniciar transferencia →', needHelp: '¿Necesitas ayuda?', threeSteps: 'En tres pasos', howTo: 'Cómo hacerlo', faq: 'Preguntas frecuentes', related: 'También te puede interesar', read: 'Leer →', promise: 'Sin cuenta · Sin almacenamiento en la nube de Sendlyy · En el navegador', ready: '¿Listo para transferir tus archivos?', open: 'Abrir Sendlyy →',
      helpLead: 'Crea una sesión nueva, mantén ambas páginas activas y comprueba la red si la conexión no se inicia.',
      aboutLead: 'Sendlyy es una herramienta web de transferencia directa, cifrada y sin cuenta para dispositivos compatibles.',
      termsLead: 'Usa Sendlyy legalmente y solo con archivos que tengas permiso para compartir.',
      contactLead: 'Informa de errores o propón mejoras en el registro público de GitHub sin publicar datos personales.',
      termsItems: [['Objeto del servicio', 'Sendlyy ayuda a dos navegadores a crear una sesión temporal. No es una copia de seguridad ni almacenamiento permanente.'], ['Uso permitido', 'Debes tener los derechos necesarios sobre los archivos y respetar la ley y los derechos de terceros.'], ['Tu responsabilidad', 'Comprueba el destinatario y conserva tus propias copias. Cierra la sesión si compartiste el enlace por error.'], ['Disponibilidad', 'El funcionamiento depende de los dispositivos, navegadores y la red. Una VPN o un cortafuegos puede bloquear WebRTC.']],
      contactItems: [['Antes de informar', 'Crea una sesión nueva, actualiza los navegadores y vuelve a probar sin VPN.'], ['Información útil', 'Indica los dispositivos, navegadores, el error visible y el paso exacto donde se detiene.'], ['Protege tu privacidad', 'Los tickets de GitHub son públicos. No adjuntes archivos personales, secretos o confidenciales.']],
      report: 'Abrir un ticket en GitHub →'
    },
    de: {
      skip: 'Zum Inhalt springen', language: 'Sprache', home: 'Startseite', navMain: 'Hauptnavigation', breadcrumb: 'Brotkrümelnavigation', navSecondary: 'Sekundärnavigation', launch: 'Sendlyy starten', start: 'Übertragung starten →', needHelp: 'Hilfe benötigt?', threeSteps: 'In drei Schritten', howTo: 'So funktioniert es', faq: 'Häufig gestellte Fragen', related: 'Das könnte Sie auch interessieren', read: 'Lesen →', promise: 'Kein Konto · Kein Sendlyy-Cloudspeicher · Im Browser', ready: 'Bereit, Dateien zu übertragen?', open: 'Sendlyy öffnen →',
      helpLead: 'Erstellen Sie eine neue Sitzung, lassen Sie beide Seiten aktiv und prüfen Sie das Netzwerk, falls keine Verbindung entsteht.',
      aboutLead: 'Sendlyy ist ein direktes, verschlüsseltes Web-Übertragungstool ohne Konto für kompatible Geräte.',
      termsLead: 'Nutzen Sie Sendlyy rechtmäßig und nur für Dateien, die Sie weitergeben dürfen.',
      contactLead: 'Melden Sie Fehler oder schlagen Sie Verbesserungen im öffentlichen GitHub-Tracker vor, ohne persönliche Daten zu veröffentlichen.',
      termsItems: [['Zweck des Dienstes', 'Sendlyy hilft zwei Browsern, eine temporäre Sitzung aufzubauen. Es ist weder Backup noch dauerhafter Speicher.'], ['Erlaubte Nutzung', 'Sie benötigen die Rechte an den gesendeten Dateien und müssen Gesetze sowie Rechte Dritter beachten.'], ['Ihre Verantwortung', 'Prüfen Sie den Empfänger und behalten Sie eigene Sicherungen. Schließen Sie die Sitzung, wenn der Link versehentlich geteilt wurde.'], ['Verfügbarkeit', 'Die Funktion hängt von Geräten, Browsern und Netzwerk ab. VPN oder Firewall können WebRTC blockieren.']],
      contactItems: [['Vor der Fehlermeldung', 'Erstellen Sie eine neue Sitzung, aktualisieren Sie die Browser und testen Sie ohne VPN.'], ['Hilfreiche Angaben', 'Nennen Sie Geräte, Browser, sichtbare Fehlermeldung und den genauen Abbruchschritt.'], ['Datenschutz', 'GitHub-Issues sind öffentlich. Hängen Sie keine persönlichen, geheimen oder vertraulichen Dateien an.']],
      report: 'GitHub-Issue öffnen →'
    },
    pt: {
      skip: 'Ir para o conteúdo', language: 'Idioma', home: 'Início', navMain: 'Navegação principal', breadcrumb: 'Caminho de navegação', navSecondary: 'Navegação secundária', launch: 'Abrir Sendlyy', start: 'Iniciar transferência →', needHelp: 'Precisa de ajuda?', threeSteps: 'Em três passos', howTo: 'Como fazer', faq: 'Perguntas frequentes', related: 'Veja também', read: 'Ler →', promise: 'Sem conta · Sem armazenamento na nuvem Sendlyy · No navegador', ready: 'Pronto para transferir seus arquivos?', open: 'Abrir Sendlyy →',
      helpLead: 'Crie uma nova sessão, mantenha as duas páginas ativas e verifique a rede se a conexão não iniciar.',
      aboutLead: 'Sendlyy é uma ferramenta web de transferência direta, criptografada e sem conta para dispositivos compatíveis.',
      termsLead: 'Use o Sendlyy legalmente e apenas com arquivos que você tem autorização para compartilhar.',
      contactLead: 'Reporte bugs ou sugira melhorias no rastreador público do GitHub sem publicar dados pessoais.',
      termsItems: [['Objetivo do serviço', 'Sendlyy ajuda dois navegadores a criar uma sessão temporária. Não é backup nem armazenamento permanente.'], ['Uso permitido', 'Você deve ter os direitos necessários sobre os arquivos e respeitar a lei e os direitos de terceiros.'], ['Sua responsabilidade', 'Confirme o destinatário e mantenha seus próprios backups. Feche a sessão se o link for compartilhado por engano.'], ['Disponibilidade', 'O funcionamento depende dos dispositivos, navegadores e rede. VPN ou firewall podem bloquear o WebRTC.']],
      contactItems: [['Antes de reportar', 'Crie uma nova sessão, atualize os navegadores e teste novamente sem VPN.'], ['Informações úteis', 'Informe dispositivos, navegadores, erro visível e a etapa exata em que a transferência para.'], ['Proteja sua privacidade', 'As issues do GitHub são públicas. Não anexe arquivos pessoais, secretos ou confidenciais.']],
      report: 'Abrir uma issue no GitHub →'
    },
    it: {
      skip: 'Vai al contenuto', language: 'Lingua', home: 'Home', navMain: 'Navigazione principale', breadcrumb: 'Percorso di navigazione', navSecondary: 'Navigazione secondaria', launch: 'Avvia Sendlyy', start: 'Avvia trasferimento →', needHelp: 'Serve aiuto?', threeSteps: 'In tre passaggi', howTo: 'Come fare', faq: 'Domande frequenti', related: 'Potrebbe interessarti anche', read: 'Leggi →', promise: 'Nessun account · Nessun cloud Sendlyy · Nel browser', ready: 'Pronto a trasferire i file?', open: 'Apri Sendlyy →',
      helpLead: 'Crea una nuova sessione, mantieni attive entrambe le pagine e controlla la rete se la connessione non parte.',
      aboutLead: 'Sendlyy è uno strumento web di trasferimento diretto, cifrato e senza account per dispositivi compatibili.',
      termsLead: 'Usa Sendlyy legalmente e solo per file che sei autorizzato a condividere.',
      contactLead: 'Segnala un bug o proponi un miglioramento nel tracker GitHub pubblico senza pubblicare dati personali.',
      termsItems: [['Scopo del servizio', 'Sendlyy aiuta due browser a creare una sessione temporanea. Non è un backup né uno spazio permanente.'], ['Uso consentito', 'Devi avere i diritti necessari sui file inviati e rispettare la legge e i diritti di terzi.'], ['La tua responsabilità', 'Controlla il destinatario e conserva i tuoi backup. Chiudi la sessione se il link è stato condiviso per errore.'], ['Disponibilità', 'Il funzionamento dipende da dispositivi, browser e rete. VPN o firewall possono bloccare WebRTC.']],
      contactItems: [['Prima della segnalazione', 'Crea una nuova sessione, aggiorna i browser e riprova senza VPN.'], ['Informazioni utili', 'Indica dispositivi, browser, errore visibile e il passaggio esatto in cui il trasferimento si ferma.'], ['Proteggi la privacy', 'Le issue GitHub sono pubbliche. Non allegare file personali, segreti o riservati.']],
      report: 'Apri una issue su GitHub →'
    },
    zh: {
      skip: '跳至主要内容', language: '语言', home: '首页', navMain: '主导航', breadcrumb: '面包屑导航', navSecondary: '辅助导航', launch: '启动 Sendlyy', start: '开始传输 →', needHelp: '需要帮助？', threeSteps: '三个步骤', howTo: '操作方法', faq: '常见问题', related: '你可能还想了解', read: '阅读 →', promise: '无需账户 · 不使用 Sendlyy 云存储 · 浏览器内完成', ready: '准备好传输文件了吗？', open: '打开 Sendlyy →',
      helpLead: '如果无法连接，请创建新会话、保持两个页面处于活动状态，并检查网络。',
      aboutLead: 'Sendlyy 是一款直接、加密、无需账户的网页传输工具，适用于兼容设备。',
      termsLead: '请合法使用 Sendlyy，并且只传输你有权分享的文件。',
      contactLead: '可通过公开的 GitHub 跟踪器报告问题或提出建议，请勿公开个人数据。',
      termsItems: [['服务用途', 'Sendlyy 帮助两个浏览器建立临时会话，不提供备份或永久存储。'], ['允许的使用方式', '你必须拥有所传文件的必要权利，并遵守法律和第三方权利。'], ['你的责任', '请确认接收者并自行保留备份。如果链接被误分享，请关闭会话。'], ['可用性', '运行情况取决于设备、浏览器和网络。VPN 或防火墙可能会阻止 WebRTC。']],
      contactItems: [['报告前请先尝试', '创建新会话、更新浏览器，并在关闭 VPN 后重试。'], ['有用的信息', '请说明设备、浏览器、可见错误以及传输停止的具体步骤。'], ['保护隐私', 'GitHub Issue 是公开的。请勿附加个人、秘密或机密文件。']],
      report: '在 GitHub 上提交问题 →'
    },
    ja: {
      skip: '本文へ移動', language: '言語', home: 'ホーム', navMain: 'メインナビゲーション', breadcrumb: 'パンくずリスト', navSecondary: 'サブナビゲーション', launch: 'Sendlyyを起動', start: '転送を開始 →', needHelp: 'お困りですか？', threeSteps: '3つの手順', howTo: '使い方', faq: 'よくある質問', related: '関連ページ', read: '読む →', promise: 'アカウント不要 · Sendlyyクラウド保存なし · ブラウザで完結', ready: 'ファイルを転送しますか？', open: 'Sendlyyを開く →',
      helpLead: '接続できない場合は、新しいセッションを作成し、両方のページを開いたままネットワークを確認してください。',
      aboutLead: 'Sendlyyは、対応デバイス間で直接かつ暗号化された転送を行う、アカウント不要のWebツールです。',
      termsLead: 'Sendlyyは法律を守り、共有する権利のあるファイルにのみ使用してください。',
      contactLead: '個人情報を公開せず、公開GitHubトラッカーから不具合報告や改善提案を送れます。',
      termsItems: [['サービスの目的', 'Sendlyyは2つのブラウザ間に一時セッションを作成します。バックアップや永続ストレージではありません。'], ['許可される利用', '送信ファイルに必要な権利を持ち、法律と第三者の権利を守る必要があります。'], ['利用者の責任', '受信者を確認し、自分でバックアップを保管してください。リンクを誤って共有した場合はセッションを閉じてください。'], ['可用性', '動作はデバイス、ブラウザ、ネットワークに依存します。VPNやファイアウォールがWebRTCを遮断する場合があります。']],
      contactItems: [['報告する前に', '新しいセッションを作成し、ブラウザを更新してVPNなしで再試行してください。'], ['役立つ情報', 'デバイス、ブラウザ、表示されたエラー、停止した正確な手順を記載してください。'], ['プライバシー保護', 'GitHub Issueは公開されます。個人・秘密・機密ファイルを添付しないでください。']],
      report: 'GitHub Issueを開く →'
    },
    ar: {
      skip: 'انتقل إلى المحتوى', language: 'اللغة', home: 'الرئيسية', navMain: 'التنقل الرئيسي', breadcrumb: 'مسار التنقل', navSecondary: 'التنقل الثانوي', launch: 'تشغيل Sendlyy', start: 'بدء النقل ←', needHelp: 'هل تحتاج إلى مساعدة؟', threeSteps: 'في ثلاث خطوات', howTo: 'طريقة الاستخدام', faq: 'الأسئلة الشائعة', related: 'قد يهمك أيضًا', read: 'اقرأ ←', promise: 'بلا حساب · بلا تخزين سحابي لدى Sendlyy · داخل المتصفح', ready: 'هل أنت جاهز لنقل ملفاتك؟', open: 'افتح Sendlyy ←',
      helpLead: 'أنشئ جلسة جديدة، وأبقِ الصفحتين نشطتين، وتحقق من الشبكة إذا لم يبدأ الاتصال.',
      aboutLead: 'Sendlyy أداة ويب للنقل المباشر والمشفّر بلا حساب بين الأجهزة المتوافقة.',
      termsLead: 'استخدم Sendlyy بشكل قانوني وللملفات التي يحق لك مشاركتها فقط.',
      contactLead: 'أبلغ عن خلل أو اقترح تحسينًا عبر متتبع GitHub العام من دون نشر بيانات شخصية.',
      termsItems: [['هدف الخدمة', 'يساعد Sendlyy متصفحين على إنشاء جلسة مؤقتة، وليس خدمة نسخ احتياطي أو تخزين دائم.'], ['الاستخدام المسموح', 'يجب أن تملك الحقوق اللازمة للملفات وأن تلتزم بالقانون وحقوق الآخرين.'], ['مسؤوليتك', 'تحقق من المستلم واحتفظ بنسخك الاحتياطية. أغلق الجلسة إذا تمت مشاركة الرابط بالخطأ.'], ['التوفر', 'يعتمد التشغيل على الأجهزة والمتصفحات والشبكة. قد تحظر شبكة VPN أو جدار الحماية WebRTC.']],
      contactItems: [['قبل الإبلاغ', 'أنشئ جلسة جديدة وحدّث المتصفحات وحاول مجددًا من دون VPN.'], ['معلومات مفيدة', 'اذكر الأجهزة والمتصفحات والخطأ الظاهر والخطوة الدقيقة التي يتوقف عندها النقل.'], ['احمِ خصوصيتك', 'بلاغات GitHub عامة. لا ترفق ملفات شخصية أو سرية أو حساسة.']],
      report: 'فتح بلاغ على GitHub ←'
    }
  };

  const PAGE_KEYS = {
    '/transfert-fichier-iphone-vers-pc': 'guideLinkIphoneFiles',
    '/transfert-photo-iphone-pc': 'guideLinkIphonePhotos',
    '/transfert-fichier-android-pc': 'guideLinkAndroidFiles',
    '/alternative-airdrop-windows': 'guideLinkAirDrop',
    '/aide': 'footerHelp',
    '/a-propos': 'footerAbout',
    '/privacy': 'privacyTitle',
    '/terms': 'footerTerms',
    '/contact': 'footerContact'
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { COPY, PAGE_KEYS };
    return;
  }

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const section = (title, body) => `<section class="content-section"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(body)}</p></section>`;

  function stepsArticle(i, c) {
    const steps = [1, 2, 3].map(number => `<li><span>${number}</span><div><h3>${escapeHtml(i[`step${number}Title`].replace(/^\d+\.\s*/, ''))}</h3><p>${escapeHtml(i[`step${number}Desc`])}</p></div></li>`).join('');
    return `<section class="content-section"><p class="section-kicker">${escapeHtml(c.threeSteps)}</p><h2>${escapeHtml(c.howTo)}</h2><ol class="steps">${steps}</ol></section>`;
  }

  function faqArticle(i, c) {
    const items = (i.faqItems || []).map(item => `<details><summary>${escapeHtml(item.q)}</summary><p>${escapeHtml(item.a)}</p></details>`).join('');
    return items ? `<section class="content-section"><h2>${escapeHtml(c.faq)}</h2><div class="faq-list">${items}</div></section>` : '';
  }

  function featureArticle(i) {
    const items = [
      [i.featureP2p, i.featureP2pDesc],
      [i.featureSpeed, i.featureSpeedDesc],
      [i.featureZero, i.featureZeroDesc]
    ];
    return items.map(([title, body]) => section(title, body)).join('');
  }

  function localizedArticle(path, kind, i, c) {
    if (kind === 'guide') return stepsArticle(i, c) + section(i.whyTitle, i.guideDesc) + featureArticle(i) + faqArticle(i, c);
    if (path === '/aide') return stepsArticle(i, c) + faqArticle(i, c);
    if (path === '/a-propos') return section(i.guideTitle, i.guideDesc) + featureArticle(i) + faqArticle(i, c);
    if (path === '/privacy') {
      return Array.from({ length: 6 }, (_, index) => section(i[`privacyH${index + 1}`], i[`privacyP${index + 1}`])).join('');
    }
    if (path === '/terms') return c.termsItems.map(([title, body]) => section(title, body)).join('');
    if (path === '/contact') {
      return c.contactItems.map(([title, body]) => section(title, body)).join('') + `<section class="content-section"><a class="button secondary" href="https://github.com/brahman1/droplocal/issues" rel="noopener noreferrer">${escapeHtml(c.report)}</a></section>`;
    }
    return '';
  }

  function applyContentI18n() {
    const lang = window.detectLang();
    const i = window.I18N[lang] || window.I18N.en;
    const c = COPY[lang] || COPY.en;
    const path = document.body.dataset.pagePath;
    const kind = document.body.dataset.pageKind;
    const titleKey = PAGE_KEYS[path];
    const sourcePageTitle = document.getElementById('page-title').textContent.trim();
    const pageTitle = i[titleKey] || sourcePageTitle || 'Sendlyy';
    const lead = kind === 'guide' ? i.guideDesc : path === '/aide' ? c.helpLead : path === '/a-propos' ? c.aboutLead : path === '/privacy' ? i.privacyP2 : path === '/terms' ? c.termsLead : c.contactLead;

    window.setLang(lang);
    document.querySelectorAll('[data-content-i18n]').forEach(element => {
      const key = element.dataset.contentI18n;
      const value = c[key] || ({ about: i.footerAbout, help: i.footerHelp, privacy: i.footerPrivacy, terms: i.footerTerms, contact: i.footerContact, rights: i.footerRights })[key];
      if (value) element.textContent = value;
    });

    const language = document.getElementById('content-language');
    language.value = lang;
    language.setAttribute('aria-label', c.language);
    document.querySelector('.site-header nav').setAttribute('aria-label', c.navMain);
    document.querySelector('.breadcrumb').setAttribute('aria-label', c.breadcrumb);
    document.querySelector('.site-footer nav').setAttribute('aria-label', c.navSecondary);
    document.querySelector('.brand').setAttribute('aria-label', `Sendlyy — ${c.home}`);
    document.getElementById('page-title').textContent = pageTitle;
    document.getElementById('page-lead').textContent = lead;
    document.getElementById('page-eyebrow').textContent = kind === 'guide' ? i.guideLabel.replace(/^\S+\s*/, '') : pageTitle;
    document.getElementById('breadcrumb-title').textContent = pageTitle;
    document.title = `${pageTitle} | Sendlyy`;

    document.querySelectorAll('[data-related-path]').forEach(link => {
      const relatedPath = link.dataset.relatedPath;
      const relatedKey = PAGE_KEYS[relatedPath];
      const read = link.querySelector('span');
      link.firstChild.textContent = i[relatedKey] || 'Sendlyy';
      if (read) read.textContent = c.read;
    });

    const source = document.getElementById('source-article');
    const localized = document.getElementById('localized-article');
    if (lang === 'fr') {
      source.hidden = false;
      localized.hidden = true;
    } else {
      source.hidden = true;
      localized.innerHTML = localizedArticle(path, kind, i, c);
      localized.hidden = false;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const language = document.getElementById('content-language');
    language.addEventListener('change', event => {
      window.setLang(event.target.value);
      applyContentI18n();
    });
    applyContentI18n();
  });
})();
