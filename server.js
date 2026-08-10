const express = require('express');
const { WebSocketServer } = require('ws');
const http = require('http');
const path = require('path');
const crypto = require('crypto');

const app    = express();
const server = http.createServer(app);
const wss    = new WebSocketServer({ server });

const PORT   = process.env.PORT   || 3000;
// DOMAIN est défini via variable d'environnement (voir .env.example)
// En prod sur Render : DOMAIN=https://droplocal.onrender.com
const DOMAIN = process.env.DOMAIN || `http://localhost:${PORT}`;

// ── Room management ────────────────────────────────────────────────────────────
// Map<roomId, { receiver: WebSocket|null, sender: WebSocket|null, createdAt: Date }>
const rooms = new Map();

function createRoom() {
  const id = crypto.randomBytes(4).toString('hex'); // e.g. "a1b2c3d4"
  rooms.set(id, { receiver: null, sender: null, createdAt: Date.now() });
  return id;
}

function getRoom(id) {
  return rooms.get(id) || null;
}

function cleanupRooms() {
  const TEN_MIN = 10 * 60 * 1000;
  const now     = Date.now();
  for (const [id, room] of rooms) {
    if (now - room.createdAt > TEN_MIN) {
      // Close any lingering sockets
      [room.receiver, room.sender].forEach(ws => { try { ws && ws.close(); } catch {} });
      rooms.delete(id);
    }
  }
}
setInterval(cleanupRooms, 60_000); // run every minute

// ── Page routes ───────────────────────────────────────────────────────────────
const pub = (f) => path.join(__dirname, 'public', f);

app.get('/',        (_req, res) => res.sendFile(pub('landing.html')));
app.get('/app',     (_req, res) => res.sendFile(pub('app.html')));
app.get('/privacy', (_req, res) => res.sendFile(pub('privacy.html')));

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain').send(
    `User-agent: *\nAllow: /\nDisallow: /s/\nDisallow: /api/\nSitemap: ${DOMAIN}/sitemap.xml`
  );
});

app.get('/ads.txt', (_req, res) => {
  res.sendFile(pub('ads.txt'));
});

app.get('/sitemap.xml', (_req, res) => {
  const langs = ['fr','en','es','de','pt','it','zh','ja','ar'];
  const today = new Date().toISOString().split('T')[0];
  const urls  = langs.map(l => `
  <url>
    <loc>${DOMAIN}/?lang=${l}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${l === 'fr' || l === 'en' ? '1.0' : '0.8'}</priority>
    <xhtml:link rel="alternate" hreflang="${l}" href="${DOMAIN}/?lang=${l}"/>
  </url>`).join('');

  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${DOMAIN}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>${urls}
</urlset>`);
});

// ── Static files ──────────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ── REST API ──────────────────────────────────────────────────────────────────
app.get('/api/room/new', (_req, res) => {
  const id  = createRoom();
  const url = `${DOMAIN}/s/${id}`;
  console.log(`[room] created ${id} → ${url}`);
  res.json({ roomId: id, senderUrl: url });
});

// Serve sender page for /s/:roomId
app.get('/s/:roomId', (req, res) => {
  const roomId = req.params.roomId;
  const room   = getRoom(roomId);
  if (!room) {
    // Session expirée ou ID invalide — redirige vers l'accueil avec message
    return res.redirect('/?expired=1');
  }
  res.sendFile(path.join(__dirname, 'public', 'sender.html'));
});

// ── WebSocket signaling ────────────────────────────────────────────────────────
function safeSend(ws, obj) {
  try { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); } catch {}
}

wss.on('connection', (ws) => {
  let myRole   = null;
  let myRoomId = null;

  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }

    // ── Registration ────────────────────────────────────────────────────────
    if (msg.type === 'register') {
      myRole   = msg.role;   // 'receiver' | 'sender'
      myRoomId = msg.roomId;

      const room = getRoom(myRoomId);
      if (!room) { safeSend(ws, { type: 'error', code: 'room-not-found' }); ws.close(); return; }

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
    if (room && myRole && room[myRole] === ws) {
      console.log(`[signal] ${myRole} left room ${myRoomId}`);
      room[myRole] = null;
      const other = myRole === 'receiver' ? room.sender : room.receiver;
      safeSend(other, { type: 'peer-disconnected' });
    }
  });
});

// ── Start ─────────────────────────────────────────────────────────────────────
server.listen(PORT, '0.0.0.0', () => {
  console.log('\n┌──────────────────────────────────────────────┐');
  console.log('│   📡  Sendlyy — Serveur démarré !             │');
  console.log('├──────────────────────────────────────────────┤');
  console.log(`│  🌐  URL  : ${DOMAIN.padEnd(33)}│`);
  console.log(`│  🔌  Port : ${String(PORT).padEnd(33)}│`);
  console.log('└──────────────────────────────────────────────┘\n');
});
