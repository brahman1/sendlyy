// Sendlyy — connection failure help and anonymous counters.
// Counters send only an event name and the interface language: no identifier,
// no file name, no file size. Transfers stay direct between devices (no relay).
(function () {
  const CONNECT_TIMEOUT_MS = 20000;
  const reported = new Set();
  let guardTimer = null;
  let panel = null;
  // Defaults match the website. The mobile app overrides them with configure():
  // its own language, absolute links to sendlyy.net, and no counters unless it
  // talks to the same origin.
  const settings = { lang: null, origin: '', countEvents: true };

  const STRINGS = {
    fr: {
      title: 'Les deux appareils ne se trouvent pas',
      intro: 'Sendlyy relie directement vos appareils sur le réseau local, sans serveur intermédiaire. Ce réseau semble bloquer la connexion directe. Essayez :',
      tips: [
        'Mettez le téléphone et l’ordinateur sur le même Wi-Fi (pas l’un en 4G/5G et l’autre en Wi-Fi).',
        'Wi-Fi invité, d’hôtel, d’école ou d’entreprise ? Il isole souvent les appareils : activez le partage de connexion du téléphone et connectez l’ordinateur à ce point d’accès. Tout reste local.',
        'Désactivez temporairement le VPN, le proxy ou le « relais privé » sur les deux appareils.',
        'Gardez la page Sendlyy ouverte et l’écran allumé pendant la connexion.'
      ],
      retry: 'Réessayer',
      help: 'Guide de dépannage'
    },
    en: {
      title: 'The two devices can’t find each other',
      intro: 'Sendlyy links your devices directly over the local network, with no server in between. This network seems to block direct connections. Try this:',
      tips: [
        'Put the phone and the computer on the same Wi-Fi (not one on 4G/5G and the other on Wi-Fi).',
        'Guest, hotel, school or office Wi-Fi? It often isolates devices: turn on the phone’s hotspot and connect the computer to it. Everything stays local.',
        'Temporarily turn off any VPN, proxy or “Private Relay” on both devices.',
        'Keep the Sendlyy page open and the screen on while connecting.'
      ],
      retry: 'Try again',
      help: 'Troubleshooting guide'
    },
    es: {
      title: 'Los dos dispositivos no se encuentran',
      intro: 'Sendlyy conecta tus dispositivos directamente en la red local, sin servidor intermedio. Esta red parece bloquear la conexión directa. Prueba esto:',
      tips: [
        'Conecta el móvil y el ordenador a la misma red Wi-Fi (no uno con datos 4G/5G y el otro con Wi-Fi).',
        '¿Wi-Fi de invitados, hotel, escuela u oficina? Suele aislar los dispositivos: activa el punto de acceso (compartir conexión) del móvil y conecta el ordenador a él. Todo sigue siendo local.',
        'Desactiva temporalmente la VPN, el proxy o el «Relay privado» en ambos dispositivos.',
        'Mantén abierta la página de Sendlyy y la pantalla encendida durante la conexión.'
      ],
      retry: 'Reintentar',
      help: 'Guía de solución de problemas'
    },
    de: {
      title: 'Die beiden Geräte finden sich nicht',
      intro: 'Sendlyy verbindet deine Geräte direkt im lokalen Netzwerk, ohne Server dazwischen. Dieses Netzwerk scheint direkte Verbindungen zu blockieren. Versuche Folgendes:',
      tips: [
        'Verbinde Handy und Computer mit demselben WLAN (nicht eines über 4G/5G und das andere über WLAN).',
        'Gäste-, Hotel-, Schul- oder Firmen-WLAN? Es isoliert Geräte oft voneinander: Aktiviere den Hotspot des Handys und verbinde den Computer damit. Alles bleibt lokal.',
        'Deaktiviere vorübergehend VPN, Proxy oder „Privat-Relay“ auf beiden Geräten.',
        'Lass die Sendlyy-Seite geöffnet und den Bildschirm an, bis die Verbindung steht.'
      ],
      retry: 'Erneut versuchen',
      help: 'Hilfe zur Fehlerbehebung'
    },
    pt: {
      title: 'Os dois aparelhos não se encontram',
      intro: 'O Sendlyy liga seus aparelhos diretamente pela rede local, sem servidor intermediário. Esta rede parece bloquear a conexão direta. Tente o seguinte:',
      tips: [
        'Coloque o celular e o computador na mesma rede Wi-Fi (não um no 4G/5G e o outro no Wi-Fi).',
        'Wi-Fi de visitantes, hotel, escola ou empresa? Ele costuma isolar os aparelhos: ative o roteador/ponto de acesso do celular e conecte o computador a ele. Tudo continua local.',
        'Desative temporariamente a VPN, o proxy ou a «Retransmissão Privada» nos dois aparelhos.',
        'Mantenha a página do Sendlyy aberta e a tela ligada durante a conexão.'
      ],
      retry: 'Tentar novamente',
      help: 'Guia de solução de problemas'
    },
    it: {
      title: 'I due dispositivi non si trovano',
      intro: 'Sendlyy collega i tuoi dispositivi direttamente sulla rete locale, senza server intermedi. Questa rete sembra bloccare la connessione diretta. Prova così:',
      tips: [
        'Collega telefono e computer alla stessa rete Wi-Fi (non uno in 4G/5G e l’altro in Wi-Fi).',
        'Wi-Fi ospiti, d’albergo, scolastico o aziendale? Spesso isola i dispositivi: attiva l’hotspot del telefono e collega il computer a quella rete. Tutto resta locale.',
        'Disattiva temporaneamente VPN, proxy o «Relay privato» su entrambi i dispositivi.',
        'Tieni aperta la pagina di Sendlyy e lo schermo acceso durante la connessione.'
      ],
      retry: 'Riprova',
      help: 'Guida alla risoluzione dei problemi'
    },
    zh: {
      title: '两台设备无法互相找到',
      intro: 'Sendlyy 通过局域网直接连接你的设备，中间没有服务器。当前网络似乎阻止了直接连接。请尝试：',
      tips: [
        '让手机和电脑连接同一个 Wi-Fi（不要一台用 4G/5G、另一台用 Wi-Fi）。',
        '使用的是访客、酒店、学校或公司 Wi-Fi？这类网络常会隔离设备：打开手机的个人热点，让电脑连接这个热点。所有数据仍在本地传输。',
        '在两台设备上暂时关闭 VPN、代理或“专用代理”。',
        '连接期间保持 Sendlyy 页面打开、屏幕常亮。'
      ],
      retry: '重试',
      help: '故障排除指南'
    },
    ja: {
      title: '2台のデバイスがお互いを見つけられません',
      intro: 'Sendlyy はサーバーを介さず、ローカルネットワーク上でデバイス同士を直接つなぎます。このネットワークは直接接続をブロックしているようです。次をお試しください：',
      tips: [
        'スマホとパソコンを同じ Wi-Fi に接続してください（片方が 4G/5G、もう片方が Wi-Fi ではつながりません）。',
        'ゲスト用・ホテル・学校・会社の Wi-Fi ですか？端末同士が分離されていることが多いので、スマホのテザリング（インターネット共有）をオンにして、パソコンをそのアクセスポイントに接続してください。データはローカルのままです。',
        '両方のデバイスで VPN、プロキシ、「プライベートリレー」を一時的にオフにしてください。',
        '接続中は Sendlyy のページを開いたまま、画面をオンにしておいてください。'
      ],
      retry: 'もう一度試す',
      help: 'トラブルシューティングガイド'
    },
    ar: {
      title: 'الجهازان لا يعثران على بعضهما',
      intro: 'يربط Sendlyy أجهزتك مباشرة عبر الشبكة المحلية دون أي خادم وسيط. يبدو أن هذه الشبكة تمنع الاتصال المباشر. جرّب ما يلي:',
      tips: [
        'اربط الهاتف والحاسوب بشبكة Wi-Fi نفسها (وليس أحدهما على 4G/5G والآخر على Wi-Fi).',
        'هل تستخدم شبكة ضيوف أو فندق أو مدرسة أو شركة؟ غالبًا ما تعزل هذه الشبكات الأجهزة عن بعضها: فعّل نقطة الاتصال (مشاركة الإنترنت) في الهاتف واربط الحاسوب بها. يبقى كل شيء محليًا.',
        'أوقف مؤقتًا الـVPN أو الوكيل (Proxy) أو «الترحيل الخاص» على الجهازين.',
        'أبقِ صفحة Sendlyy مفتوحة والشاشة مضاءة أثناء الاتصال.'
      ],
      retry: 'إعادة المحاولة',
      help: 'دليل حل المشكلات'
    }
  };

  function lang() {
    try {
      if (settings.lang) return settings.lang();
      return typeof detectLang === 'function' ? detectLang() : 'en';
    } catch { return 'en'; }
  }

  function configure(options = {}) {
    Object.assign(settings, options);
  }

  function strings() {
    return STRINGS[lang()] || STRINGS.en;
  }

  function report(event) {
    if (!settings.countEvents || reported.has(event)) return;
    reported.add(event);
    const body = JSON.stringify({ event, lang: lang() });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon('/api/event', body)) return;
    } catch {}
    try { fetch('/api/event', { method: 'POST', body, keepalive: true }).catch(() => {}); } catch {}
  }

  function helpPath() {
    const code = lang();
    const path = code === 'fr' ? '/depannage-connexion-webrtc' : `/${code}/depannage-connexion-webrtc`;
    return settings.origin + path;
  }

  function hideFailure() {
    if (panel) { panel.remove(); panel = null; }
  }

  function showFailure(onRetry) {
    if (panel) return;
    const s = strings();
    panel = document.createElement('div');
    panel.id = 'connection-help';
    panel.setAttribute('role', 'alertdialog');
    panel.setAttribute('aria-labelledby', 'connection-help-title');
    panel.dir = (window.I18N && I18N[lang()] && I18N[lang()].dir) || (lang() === 'ar' ? 'rtl' : 'ltr');
    panel.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(5,5,12,.72);backdrop-filter:blur(6px)';
    const card = document.createElement('div');
    card.style.cssText = 'max-width:460px;width:100%;max-height:calc(100vh - 32px);overflow:auto;background:var(--surface,#16161f);color:var(--text,#e2e8f0);border:1px solid var(--border,#2a2a3a);border-radius:16px;padding:22px;font-size:.9rem;line-height:1.5;box-shadow:0 20px 60px rgba(0,0,0,.45)';
    const title = document.createElement('h2');
    title.id = 'connection-help-title';
    title.style.cssText = 'margin:0 0 8px;font-size:1.1rem';
    title.textContent = '📡 ' + s.title;
    const intro = document.createElement('p');
    intro.style.cssText = 'margin:0 0 12px;opacity:.85';
    intro.textContent = s.intro;
    const list = document.createElement('ol');
    list.style.cssText = 'margin:0 0 16px;padding-inline-start:20px;display:grid;gap:8px';
    for (const tip of s.tips) {
      const item = document.createElement('li');
      item.textContent = tip;
      list.appendChild(item);
    }
    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;align-items:center';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = s.retry;
    retry.style.cssText = 'border:none;border-radius:99px;padding:10px 18px;font:inherit;font-weight:600;color:#fff;cursor:pointer;background:linear-gradient(135deg,var(--accent,#6c63ff),var(--accent2,#a78bfa))';
    retry.addEventListener('click', () => { hideFailure(); (onRetry || (() => location.reload()))(); });
    const help = document.createElement('a');
    help.href = helpPath();
    help.target = '_blank';
    help.rel = 'noopener';
    help.textContent = s.help + ' →';
    help.style.cssText = 'color:var(--accent2,#a78bfa)';
    actions.append(retry, help);
    card.append(title, intro, list, actions);
    panel.appendChild(card);
    document.body.appendChild(panel);
    retry.focus();
  }

  // Watch a peer connection: show help if no data channel opens in time,
  // or if ICE reports a failure. `isOpen` returns true once transfer is possible.
  function watch(pc, isOpen, options = {}) {
    clearTimeout(guardTimer);
    const fail = () => {
      if (isOpen() || pc.signalingState === 'closed') return;
      clearTimeout(guardTimer);
      if (options.countFailure) report('ice_failed');
      showFailure(options.onRetry);
    };
    pc.addEventListener('connectionstatechange', () => { if (pc.connectionState === 'failed') fail(); });
    pc.addEventListener('iceconnectionstatechange', () => { if (pc.iceConnectionState === 'failed') fail(); });
    guardTimer = setTimeout(fail, options.timeoutMs || CONNECT_TIMEOUT_MS);
  }

  function connected() {
    clearTimeout(guardTimer);
    hideFailure();
  }

  window.SendlyyHelp = { configure, report, watch, connected, showFailure, hideFailure, STRINGS };
})();
