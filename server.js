const express = require('express');
const { WebSocketServer } = require('ws');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { SITE_ORIGIN, SEO_PAGES, LANGUAGES, LANGUAGE_LOCALES, localizedPath, getModifiedDate, renderSeoPage, renderHomePage, renderNotFound } = require('./seo-pages');

const app    = express();
const server = http.createServer(app);
const wss    = new WebSocketServer({ server });

app.set('trust proxy', 1);

// Same policy as the Worker, so local tests run under the rules production enforces.
app.use((_req, res, next) => {
  res.set('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://sendlyy.net; media-src 'self' blob:; connect-src 'self' wss://sendlyy.net https://cloudflareinsights.com; frame-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'");
  next();
});
app.disable('x-powered-by');

const PORT   = process.env.PORT   || 3000;

function getCanonicalHost(req) {
  if (process.env.NODE_ENV === 'production') return SITE_ORIGIN;
  if (process.env.DOMAIN) return process.env.DOMAIN.replace(/\/+$/, '');
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host  = req.headers['x-forwarded-host']  || req.get('host');
  if (host && !host.includes('localhost')) {
    return `${proto}://${host}`;
  }
  return `http://localhost:${PORT}`;
}

// ── Room management ────────────────────────────────────────────────────────────
// Map<roomId, { receiver: WebSocket|null, sender: WebSocket|null, createdAt: number, disconnectTimer: Timeout|null }>
const rooms = new Map();

function createRoom(lang) {
  const id = Math.floor(100000 + Math.random() * 900000).toString(); // e.g. "123456"
  // The receiver's language opens the sender page in the same language (no ?lang= in the link).
  rooms.set(id, { receiver: null, sender: null, createdAt: Date.now(), senderDisconnectTimer: null, lang: LANGUAGES.includes(lang) ? lang : null });
  return id;
}

function getRoom(id) {
  return rooms.get(id) || null;
}

function cleanupRooms() {
  const FIFTEEN_MIN = 15 * 60 * 1000;
  const now         = Date.now();
  for (const [id, room] of rooms) {
    if (now - room.createdAt > FIFTEEN_MIN) {
      if (room.senderDisconnectTimer) clearTimeout(room.senderDisconnectTimer);
      [room.receiver, room.sender].forEach(ws => { try { ws && ws.close(); } catch {} });
      rooms.delete(id);
    }
  }
}
setInterval(cleanupRooms, 60_000);

// ── Page routes ───────────────────────────────────────────────────────────────
const pub = (f) => path.join(__dirname, 'public', f);

// Une seule forme d'URL est indexable : sans slash final et sans nom de fichier.
app.use((req, res, next) => {
  if (req.path === '/' && typeof req.query.lang === 'string') {
    const params = new URLSearchParams(req.query);
    params.delete('lang');
    const remainingQuery = params.toString();
    return res.redirect(301, remainingQuery ? `/?${remainingQuery}` : '/');
  }
  if ((req.method === 'GET' || req.method === 'HEAD') && req.path.length > 1 && req.path.endsWith('/')) {
    const cleanPath = req.path.replace(/\/+$/, '');
    const query = req.originalUrl.slice(req.path.length);
    return res.redirect(301, `${cleanPath}${query}`);
  }
  next();
});

const legacyHtmlRoutes = {
  '/landing.html': '/',
  '/privacy.html': '/privacy',
  '/terms.html': '/terms',
  '/contact.html': '/contact',
  '/app.html': '/app',
  '/sender.html': '/'
};
for (const [oldPath, newPath] of Object.entries(legacyHtmlRoutes)) {
  app.get(oldPath, (_req, res) => res.redirect(301, newPath));
}

app.get('/',        (_req, res) => res.sendFile(pub('landing.html')));
app.get('/fr',      (_req, res) => res.redirect(301, '/'));
for (const lang of LANGUAGES.filter(lang => lang !== 'fr')) {
  app.get(`/${lang}`, (_req, res) => {
    res.set('Cache-Control', 'public, max-age=0, must-revalidate');
    res.type('html').send(renderHomePage(lang));
  });
}
app.get('/app',     (_req, res) => {
  res.set('X-Robots-Tag', 'noindex, nofollow');
  res.sendFile(pub('app.html'));
});

for (const [pagePath, page] of SEO_PAGES) {
  app.get(pagePath, (_req, res) => {
    res.set('Cache-Control', 'public, max-age=0, must-revalidate');
    res.type('html').send(renderSeoPage(page));
  });
  app.get(`/fr${pagePath}`, (_req, res) => res.redirect(301, pagePath));
  for (const lang of LANGUAGES.filter(lang => lang !== 'fr')) {
    app.get(`/${lang}${pagePath}`, (_req, res) => {
      res.set('Cache-Control', 'public, max-age=0, must-revalidate');
      res.type('html').send(renderSeoPage(page, lang));
    });
  }
}

app.get('/robots.txt', (req, res) => {
  const host = getCanonicalHost(req);
  const searchBots = ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended'];
  const groups = searchBots.map(bot => `User-agent: ${bot}\nAllow: /\nDisallow: /api/`).join('\n\n');
  res.type('text/plain').send(`${groups}\n\nUser-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${host}/sitemap.xml\n`);
});

app.get('/ads.txt', (_req, res) => {
  res.sendFile(pub('ads.txt'));
});

app.get('/sitemap.xml', (req, res) => {
  const host = getCanonicalHost(req);
  const basePaths = ['/', ...SEO_PAGES.keys()];
  const urls = LANGUAGES.flatMap(lang => basePaths.map(pagePath => {
    const alternates = LANGUAGES.map(alternateLang => `    <xhtml:link rel="alternate" hreflang="${LANGUAGE_LOCALES[alternateLang]}" href="${host}${localizedPath(pagePath, alternateLang)}"/>`).join('\n');
    return `  <url>\n    <loc>${host}${localizedPath(pagePath, lang)}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${host}${localizedPath(pagePath, 'fr')}"/>\n    <lastmod>${getModifiedDate(pagePath, lang)}</lastmod>\n  </url>`;
  })).join('\n');

  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`);
});

// ── Static files ──────────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
  setHeaders(res, filePath) {
    if (/\.(?:html|css|js)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    }
  }
}));

// ── REST API ──────────────────────────────────────────────────────────────────
app.get('/api/version', (_req, res) => {
  res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  res.json({ commit: process.env.RENDER_GIT_COMMIT || null });
});

app.get('/api/room/new', (req, res) => {
  res.set('X-Robots-Tag', 'noindex, nofollow');
  const id   = createRoom(req.query.lang);
  const host = getCanonicalHost(req);
  const url  = `${host}/s/${id}`;
  console.log(`[room] created ${id} → ${url}`);
  recordStat(req.query.src === 'home' ? 'room_home' : 'room_created', req.query.lang);
  res.json({ roomId: id, senderUrl: url });
});

// Local mirror of the Worker's anonymous counters (in memory, development only).
const CLIENT_EVENTS = new Set(['transfer_ok', 'transfer_failed', 'ice_failed']);
const localStats = new Map();
function recordStat(event, lang) {
  const key = `${new Date().toISOString().slice(0, 10)}|${event}|${LANGUAGES.includes(lang) ? lang : 'xx'}`;
  localStats.set(key, (localStats.get(key) || 0) + 1);
}

app.post('/api/event', express.text({ type: '*/*', limit: '200b' }), (req, res) => {
  res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  let body;
  try { body = JSON.parse(req.body); } catch { return res.status(400).json({ error: 'bad-request' }); }
  if (!CLIENT_EVENTS.has(body?.event)) return res.status(400).json({ error: 'unknown-event' });
  recordStat(body.event, body.lang);
  res.status(204).end();
});

app.get('/api/stats', (req, res) => {
  res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  const token = process.env.STATS_TOKEN;
  if (!token || req.get('authorization') !== `Bearer ${token}`) return res.status(401).json({ error: 'unauthorized' });
  const rows = [...localStats].map(([key, count]) => { const [day, event, lang] = key.split('|'); return { day, event, lang, count }; });
  res.json({ rows });
});

app.get('/s/:roomId', (req, res) => {
  res.set('X-Robots-Tag', 'noindex, nofollow');
  const roomId = req.params.roomId;
  const room   = getRoom(roomId);
  if (!room) {
    return res.redirect('/?expired=1');
  }
  const html = fs.readFileSync(path.join(__dirname, 'public', 'sender.html'), 'utf8');
  if (!room.lang) return res.type('html').send(html);
  res.type('html').send(html.replace(/<html\b[^>]*>/i, `<html lang="${room.lang}" dir="${room.lang === 'ar' ? 'rtl' : 'ltr'}" data-room-lang="${room.lang}">`));
});

app.use('/api', (_req, res) => {
  res.set('X-Robots-Tag', 'noindex');
  res.status(404).json({ error: 'not-found' });
});

app.use((_req, res) => {
  res.set('X-Robots-Tag', 'noindex, follow');
  res.status(404).type('html').send(renderNotFound());
});

// ── WebSocket signaling with Heartbeat & Mobile Disconnect Grace Period ─────────
function safeSend(ws, obj) {
  try { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); } catch {}
}

// Keep-alive ping interval
const pingInterval = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (ws.isAlive === false) return ws.terminate();
    ws.isAlive = false;
    try { ws.ping(); } catch {}
  });
}, 15000);

wss.on('close', () => clearInterval(pingInterval));

wss.on('connection', (ws, request) => {
  ws.isAlive = true;
  let myRole   = null;
  let myRoomId = request.url?.match(/^\/api\/room\/(\d{6})\/websocket(?:\?|$)/)?.[1] || null;

  ws.on('pong', () => { ws.isAlive = true; });

  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }

    if (msg.type === 'ping') {
      ws.isAlive = true;
      return safeSend(ws, { type: 'pong' });
    }

    // ── Registration ────────────────────────────────────────────────────────
    if (msg.type === 'register') {
      myRole   = msg.role;   // 'receiver' | 'sender'
      myRoomId = msg.roomId;

      const room = getRoom(myRoomId);
      if (!room) { safeSend(ws, { type: 'error', code: 'room-not-found' }); ws.close(); return; }

      // If sender was in grace period disconnect, cancel timer
      if (myRole === 'sender' && room.senderDisconnectTimer) {
        clearTimeout(room.senderDisconnectTimer);
        room.senderDisconnectTimer = null;
        console.log(`[signal] sender reconnected to room ${myRoomId} within grace period`);
      }

      room[myRole] = ws;
      console.log(`[signal] ${myRole} joined room ${myRoomId}`);

      if (myRole === 'sender' && room.receiver) {
        safeSend(room.receiver, { type: 'sender-connected' });
        safeSend(ws, { type: 'receiver-ready' });
      }
      if (myRole === 'receiver' && room.sender) {
        safeSend(ws, { type: 'sender-connected' });
        safeSend(room.sender, { type: 'receiver-ready' });
      }
      return;
    }

    // ── WebRTC signaling relay ──────────────────────────────────────────────
    const room = getRoom(myRoomId);
    if (!room) return;

    switch (msg.type) {
      case 'offer':         safeSend(room.receiver, msg); break;
      case 'answer':        safeSend(room.sender,   msg); break;
      case 'ice-candidate':
        safeSend(myRole === 'sender' ? room.receiver : room.sender, msg); break;
      case 'set-lang':
        // The receiver switched language: senders who open the link afterwards follow it.
        if (myRole === 'receiver' && LANGUAGES.includes(msg.lang)) room.lang = msg.lang;
        break;
    }
  });

  ws.on('close', () => {
    if (!myRoomId) return;
    const room = getRoom(myRoomId);
    if (!room || room[myRole] !== ws) return;

    console.log(`[signal] ${myRole} websocket closed for room ${myRoomId}`);
    room[myRole] = null;

    if (myRole === 'sender') {
      // Grace period (15s) for sender (e.g. mobile photo picker tab backgrounding)
      if (room.senderDisconnectTimer) clearTimeout(room.senderDisconnectTimer);
      room.senderDisconnectTimer = setTimeout(() => {
        if (!room.sender && room.receiver) {
          console.log(`[signal] sender grace period expired for room ${myRoomId}, notifying receiver`);
          safeSend(room.receiver, { type: 'peer-disconnected' });
        }
      }, 15000);
    } else if (myRole === 'receiver') {
      safeSend(room.sender, { type: 'peer-disconnected' });
    }
  });
});

// ── Start ─────────────────────────────────────────────────────────────────────
server.listen(PORT, '0.0.0.0', () => {
  const displayUrl = process.env.DOMAIN || `http://localhost:${PORT}`;
  console.log('\n┌──────────────────────────────────────────────┐');
  console.log('│   📡  Sendlyy — Serveur démarré !             │');
  console.log('├──────────────────────────────────────────────┤');
  console.log(`│  🌐  URL  : ${displayUrl.padEnd(33)}│`);
  console.log(`│  🔌  Port : ${String(PORT).padEnd(33)}│`);
  console.log('└──────────────────────────────────────────────┘\n');
});
