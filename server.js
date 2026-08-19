const express = require('express');
const { WebSocketServer } = require('ws');
const http = require('http');
const path = require('path');
const crypto = require('crypto');

const app    = express();
const server = http.createServer(app);
const wss    = new WebSocketServer({ server });

app.set('trust proxy', 1);

const PORT   = process.env.PORT   || 3000;

function getCanonicalHost(req) {
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host  = req.headers['x-forwarded-host']  || req.get('host');
  if (host && !host.includes('localhost')) {
    return `${proto}://${host}`;
  }
  if (process.env.DOMAIN) return process.env.DOMAIN.replace(/\/+$/, '');
  return `http://localhost:${PORT}`;
}

// ── Room management ────────────────────────────────────────────────────────────
// Map<roomId, { receiver: WebSocket|null, sender: WebSocket|null, createdAt: number, disconnectTimer: Timeout|null }>
const rooms = new Map();

function createRoom() {
  const id = Math.floor(100000 + Math.random() * 900000).toString(); // e.g. "123456"
  rooms.set(id, { receiver: null, sender: null, createdAt: Date.now(), senderDisconnectTimer: null });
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

app.get('/',        (_req, res) => res.sendFile(pub('landing.html')));
app.get('/app',     (_req, res) => res.sendFile(pub('app.html')));
app.get('/privacy', (_req, res) => res.sendFile(pub('privacy.html')));
app.get('/terms', (_req, res) => res.sendFile(pub('terms.html')));
app.get('/contact', (_req, res) => res.sendFile(pub('contact.html')));

// Routes SEO ciblées (redirigent vers la landing page tout en captant les requêtes exactes)
app.get('/transfert-fichier-iphone-vers-pc', (_req, res) => res.sendFile(pub('landing.html')));
app.get('/transfert-photo-iphone-pc',        (_req, res) => res.sendFile(pub('landing.html')));
app.get('/transfert-fichier-android-pc',     (_req, res) => res.sendFile(pub('landing.html')));
app.get('/alternative-airdrop-windows',      (_req, res) => res.sendFile(pub('landing.html')));

app.get('/robots.txt', (req, res) => {
  const host = getCanonicalHost(req);
  res.type('text/plain').send(
    `User-agent: *\nAllow: /\nDisallow: /s/\nDisallow: /api/\nSitemap: ${host}/sitemap.xml`
  );
});

app.get('/ads.txt', (_req, res) => {
  res.sendFile(pub('ads.txt'));
});

app.get('/sitemap.xml', (req, res) => {
  const host  = getCanonicalHost(req);
  const langs = ['fr','en','es','de','pt','it','zh','ja','ar'];
  const today = new Date().toISOString().split('T')[0];
  const urls  = langs.map(l => `
  <url>
    <loc>${host}/?lang=${l}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${l === 'fr' || l === 'en' ? '1.0' : '0.8'}</priority>
    <xhtml:link rel="alternate" hreflang="${l}" href="${host}/?lang=${l}"/>
  </url>`).join('');

  const seoUrls = [
    '/transfert-fichier-iphone-vers-pc',
    '/transfert-photo-iphone-pc',
    '/transfert-fichier-android-pc',
    '/alternative-airdrop-windows',
    '/app',
      '/privacy',
      '/terms',
      '/contact'
  ].map(p => `
  <url>
    <loc>${host}${p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`).join('');

  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${host}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>${urls}${seoUrls}
</urlset>`);
});

// ── Static files ──────────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ── REST API ──────────────────────────────────────────────────────────────────
app.get('/api/room/new', (req, res) => {
  const id   = createRoom();
  const host = getCanonicalHost(req);
  const url  = `${host}/s/${id}`;
  console.log(`[room] created ${id} → ${url}`);
  res.json({ roomId: id, senderUrl: url });
});

app.get('/s/:roomId', (req, res) => {
  const roomId = req.params.roomId;
  const room   = getRoom(roomId);
  if (!room) {
    return res.redirect('/?expired=1');
  }
  res.sendFile(path.join(__dirname, 'public', 'sender.html'));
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

wss.on('connection', (ws) => {
  ws.isAlive = true;
  let myRole   = null;
  let myRoomId = null;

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
