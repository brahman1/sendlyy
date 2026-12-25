const SITE_ORIGIN = 'https://sendlyy.net';
const LANGUAGES = new Set(['fr', 'en', 'es', 'de', 'pt', 'it', 'zh', 'ja', 'ar']);
const ROOM_TTL_MS = 15 * 60 * 1000;
const SENDER_GRACE_MS = 15 * 1000;

// Anonymous usage counters: daily totals per event and language only.
// No IP, cookie, identifier, file name or file size is ever stored.
const CLIENT_EVENTS = new Set(['transfer_ok', 'transfer_failed', 'ice_failed']);
const SERVER_EVENTS = new Set(['room_created', 'room_home', 'peer_joined']);
const STATS_RETENTION_DAYS = 400;

function statsLang(value) {
  return LANGUAGES.has(value) ? value : 'xx';
}

function recordStat(env, ctx, event, lang) {
  if (!env.STATS || (!CLIENT_EVENTS.has(event) && !SERVER_EVENTS.has(event))) return Promise.resolve();
  const task = env.STATS.getByName('global')
    .fetch('https://stats.internal/increment', { method: 'POST', body: JSON.stringify({ event, lang: statsLang(lang) }) })
    .catch(() => {});
  if (ctx?.waitUntil) ctx.waitUntil(task);
  return task;
}

function tokensMatch(given, expected) {
  if (!given || !expected || given.length !== expected.length) return false;
  let diff = 0;
  for (let index = 0; index < given.length; index += 1) diff |= given.charCodeAt(index) ^ expected.charCodeAt(index);
  return diff === 0;
}

// Per-IP limits (free Workers Rate Limiting bindings). The IP is only used as a
// short-lived counter key by Cloudflare: it is never stored by Sendlyy.
// They stop scripts from creating rooms in a loop, guessing six-digit codes or
// inflating the counters. A missing binding simply disables the limit.
async function rateLimited(limiter, request) {
  if (!limiter) return false;
  try {
    const { success } = await limiter.limit({ key: request.headers.get('cf-connecting-ip') || 'unknown' });
    return !success;
  } catch {
    return false;
  }
}

function tooManyRequests() {
  return withHeaders(Response.json({ error: 'too-many-requests' }, { status: 429 }), { 'Retry-After': '60', 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
}

const LEGACY_HTML_ROUTES = new Map([
  ['/landing.html', '/'],
  ['/privacy.html', '/privacy'],
  ['/terms.html', '/terms'],
  ['/contact.html', '/contact'],
  ['/app.html', '/app'],
  ['/sender.html', '/']
]);

// Only our own scripts, styles and connections: the pages load nothing from other sites.
// 'unsafe-inline' stays because the pages keep their scripts and styles inline.
const CONTENT_SECURITY_POLICY = "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://sendlyy.net; media-src 'self' blob:; connect-src 'self' wss://sendlyy.net https://cloudflareinsights.com; frame-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'";

function securityHeaders(headers) {
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Content-Security-Policy', CONTENT_SECURITY_POLICY);
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  return headers;
}

function withHeaders(response, extra = {}) {
  const headers = securityHeaders(new Headers(response.headers));
  for (const [name, value] of Object.entries(extra)) headers.set(name, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function redirect(location, status = 301) {
  return withHeaders(new Response(null, { status, headers: { location } }));
}

async function asset(env, request, assetPath, extraHeaders = {}) {
  const target = new URL(assetPath, request.url);
  const response = await env.ASSETS.fetch(new Request(target, request));
  return withHeaders(response, extraHeaders);
}

// Opens the sender page in the receiver's language (read by detectLang in i18n.js).
function withRoomLang(html, lang) {
  if (!LANGUAGES.has(lang)) return html;
  return html.replace(/<html\b[^>]*>/i, `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}" data-room-lang="${lang}">`);
}

function localizedPath(pathname, lang) {
  if (lang === 'fr') return pathname;
  return pathname === '/' ? `/${lang}` : `/${lang}${pathname}`;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const requestHost = request.headers.get('host') || url.host;

    if (
      url.protocol === 'http:' &&
      request.headers.has('cf-ray') &&
      /^(?:www\.)?sendlyy\.net$/i.test(requestHost)
    ) {
      return redirect(`${SITE_ORIGIN}${url.pathname}${url.search}`);
    }

    if (url.hostname === 'www.sendlyy.net') {
      return redirect(`${SITE_ORIGIN}${url.pathname}${url.search}`);
    }

    // Recover clients that cached the former permanent redirect from
    // /app?lang=en to /en/app (and the equivalent sender URL).
    const localizedAppMatch = url.pathname.match(/^\/(fr|en|es|de|pt|it|zh|ja|ar)\/app$/);
    if (localizedAppMatch) {
      const params = new URLSearchParams(url.search);
      params.set('lang', localizedAppMatch[1]);
      return redirect(`/app?${params.toString()}`, 302);
    }

    const localizedSenderMatch = url.pathname.match(/^\/(fr|en|es|de|pt|it|zh|ja|ar)\/s\/(\d{6})$/);
    if (localizedSenderMatch) {
      const params = new URLSearchParams(url.search);
      params.set('lang', localizedSenderMatch[1]);
      return redirect(`/s/${localizedSenderMatch[2]}?${params.toString()}`, 302);
    }

    // API calls carry ?lang= for the room language and counters: never redirect them to /<lang>/api/...
    const isOperationalRoute = url.pathname === '/app' || /^\/s\/\d{6}$/.test(url.pathname) || url.pathname.startsWith('/api/');
    if ((request.method === 'GET' || request.method === 'HEAD') && !isOperationalRoute && url.searchParams.has('lang')) {
      const lang = url.searchParams.get('lang');
      if (LANGUAGES.has(lang)) {
        url.searchParams.delete('lang');
        const targetPath = localizedPath(url.pathname, lang);
        const query = url.searchParams.toString();
        return redirect(`${targetPath}${query ? `?${query}` : ''}`);
      }
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname.length > 1 && url.pathname.endsWith('/')) {
      return redirect(`${url.pathname.replace(/\/+$/, '')}${url.search}`);
    }

    if (LEGACY_HTML_ROUTES.has(url.pathname)) return redirect(LEGACY_HTML_ROUTES.get(url.pathname));

    if (url.pathname === '/api/room/new' && request.method === 'GET') {
      if (await rateLimited(env.LIMIT_ROOMS, request)) return tooManyRequests();
      // The receiver's language is stored with the room so the sender link needs no ?lang=.
      const roomLang = LANGUAGES.has(url.searchParams.get('lang')) ? url.searchParams.get('lang') : null;
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const roomId = String(crypto.getRandomValues(new Uint32Array(1))[0] % 900000 + 100000);
        const initialized = await env.ROOMS.getByName(roomId).fetch('https://room.internal/initialize', { method: 'POST', body: JSON.stringify({ lang: roomLang }) });
        if (initialized.status === 409) continue;
        if (!initialized.ok) break;
        // Rooms the home page opens by itself are counted apart from deliberate ones.
        recordStat(env, ctx, url.searchParams.get('src') === 'home' ? 'room_home' : 'room_created', url.searchParams.get('lang'));
        const publicOrigin = /^(?:localhost|127\.0\.0\.1)$/.test(url.hostname) ? url.origin : SITE_ORIGIN;
        return withHeaders(Response.json({ roomId, senderUrl: `${publicOrigin}/s/${roomId}` }), { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
      }
      return withHeaders(new Response('Unable to create room', { status: 503 }), { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    }

    const websocketMatch = url.pathname.match(/^\/api\/room\/(\d{6})\/websocket$/);
    if (websocketMatch) {
      if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return new Response('Expected WebSocket upgrade', { status: 426 });
      if (await rateLimited(env.LIMIT_JOIN, request)) return tooManyRequests();
      return env.ROOMS.getByName(websocketMatch[1]).fetch(request);
    }

    const apiHeaders = { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' };

    if (url.pathname === '/api/event') {
      if (request.method !== 'POST') return withHeaders(Response.json({ error: 'method-not-allowed' }, { status: 405 }), apiHeaders);
      if (await rateLimited(env.LIMIT_EVENTS, request)) return tooManyRequests();
      let body;
      try {
        const text = await request.text();
        if (text.length > 200) throw new Error('too large');
        body = JSON.parse(text);
      } catch {
        return withHeaders(Response.json({ error: 'bad-request' }, { status: 400 }), apiHeaders);
      }
      if (!CLIENT_EVENTS.has(body?.event)) return withHeaders(Response.json({ error: 'unknown-event' }, { status: 400 }), apiHeaders);
      recordStat(env, ctx, body.event, body.lang);
      return withHeaders(new Response(null, { status: 204 }), apiHeaders);
    }

    if (url.pathname === '/api/stats' && request.method === 'GET') {
      const given = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
      if (!tokensMatch(given, env.STATS_TOKEN)) return withHeaders(Response.json({ error: 'unauthorized' }, { status: 401 }), apiHeaders);
      const days = Math.min(Math.max(Number.parseInt(url.searchParams.get('days') || '30', 10) || 30, 1), STATS_RETENTION_DAYS);
      const response = await env.STATS.getByName('global').fetch(`https://stats.internal/read?days=${days}`);
      return withHeaders(response, apiHeaders);
    }

    if (url.pathname === '/api/version') {
      const response = await env.ASSETS.fetch(new Request(new URL('/version.json', request.url), request));
      return withHeaders(response, { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    }

    if (url.pathname.startsWith('/api/')) {
      return withHeaders(Response.json({ error: 'not-found' }, { status: 404 }), { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    }

    const senderMatch = url.pathname.match(/^\/s\/(\d{6})$/);
    if (senderMatch) {
      if (await rateLimited(env.LIMIT_JOIN, request)) return tooManyRequests();
      const status = await env.ROOMS.getByName(senderMatch[1]).fetch('https://room.internal/status');
      if (!status.ok) {
        const lang = url.searchParams.get('lang');
        const homePath = lang && LANGUAGES.has(lang) && lang !== 'fr' ? `/${lang}` : '/';
        return redirect(`${homePath}?expired=1`, 302);
      }
      const { lang: roomLang } = await status.json().catch(() => ({}));
      const page = await env.ASSETS.fetch(new Request(new URL('/sender.html', request.url)));
      return withHeaders(new Response(withRoomLang(await page.text(), roomLang), { status: page.status, headers: page.headers }), { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    }

    if (url.pathname === '/app') {
      return asset(env, request, '/app.html', { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    }

    if (url.pathname === '/') return asset(env, request, '/index.html', { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' });

    const direct = await env.ASSETS.fetch(request);
    if (direct.status !== 404) {
      const immutable = /\.(?:png|jpg|jpeg|webp|svg|ico|css|js|woff2)$/i.test(url.pathname);
      return withHeaders(direct, { 'Cache-Control': immutable ? 'public, max-age=604800, stale-while-revalidate=86400' : 'public, max-age=300' });
    }

    const page = await env.ASSETS.fetch(new Request(new URL(`${url.pathname}/index.html`, request.url), request));
    if (page.ok) return withHeaders(page, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' });

    return asset(env, request, '/404.html', { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, follow', 'Cache-Control': 'no-store' }).then(response => new Response(response.body, { status: 404, headers: response.headers }));
  }
};

export class Room {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const now = Date.now();

    if (url.pathname === '/initialize' && request.method === 'POST') {
      const currentExpiry = await this.ctx.storage.get('expiresAt');
      if (currentExpiry && currentExpiry > now) return new Response('Room already exists', { status: 409 });
      const expiresAt = now + ROOM_TTL_MS;
      const { lang } = await request.json().catch(() => ({}));
      await this.ctx.storage.put({ expiresAt, senderDisconnectedAt: null, lang: LANGUAGES.has(lang) ? lang : null });
      await this.ctx.storage.setAlarm(expiresAt);
      return new Response(null, { status: 204 });
    }

    const expiresAt = await this.ctx.storage.get('expiresAt');
    if (!expiresAt || expiresAt <= now) return new Response('Room expired', { status: 404 });
    if (url.pathname === '/status') return Response.json({ lang: (await this.ctx.storage.get('lang')) || null });

    if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return new Response('Expected WebSocket upgrade', { status: 426 });
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.serializeAttachment({ role: null });
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  sockets(role) {
    return this.ctx.getWebSockets().filter(socket => socket.deserializeAttachment()?.role === role);
  }

  send(role, payload) {
    const text = JSON.stringify(payload);
    for (const socket of this.sockets(role)) {
      try { socket.send(text); } catch {}
    }
  }

  async webSocketMessage(socket, rawMessage) {
    let message;
    try { message = JSON.parse(typeof rawMessage === 'string' ? rawMessage : new TextDecoder().decode(rawMessage)); } catch { return; }

    if (message.type === 'ping') {
      socket.send(JSON.stringify({ type: 'pong' }));
      return;
    }

    if (message.type === 'register') {
      if (!['sender', 'receiver'].includes(message.role)) return socket.close(1008, 'Invalid role');
      for (const previous of this.sockets(message.role)) {
        if (previous !== socket) try { previous.close(1012, 'Replaced by a newer connection'); } catch {}
      }
      socket.serializeAttachment({ role: message.role });
      if (message.role === 'sender') {
        await this.ctx.storage.put('senderDisconnectedAt', null);
        if (!(await this.ctx.storage.get('senderCounted'))) {
          await this.ctx.storage.put('senderCounted', true);
          await recordStat(this.env, null, 'peer_joined', message.lang);
        }
        this.send('receiver', { type: 'sender-connected' });
        this.send('sender', { type: 'receiver-ready' });
      } else if (this.sockets('sender').length) {
        this.send('receiver', { type: 'sender-connected' });
        this.send('sender', { type: 'receiver-ready' });
      }
      return;
    }

    const role = socket.deserializeAttachment()?.role;
    if (!role) return;
    // The receiver switched language: senders who open the link afterwards follow it.
    if (message.type === 'set-lang' && role === 'receiver' && LANGUAGES.has(message.lang)) await this.ctx.storage.put('lang', message.lang);
    if (message.type === 'offer') this.send('receiver', message);
    if (message.type === 'answer') this.send('sender', message);
    if (message.type === 'ice-candidate') this.send(role === 'sender' ? 'receiver' : 'sender', message);
  }

  async webSocketClose(socket) {
    const role = socket.deserializeAttachment()?.role;
    if (role === 'sender' && this.sockets('sender').length === 0) {
      const disconnectedAt = Date.now();
      await this.ctx.storage.put('senderDisconnectedAt', disconnectedAt);
      const expiresAt = await this.ctx.storage.get('expiresAt');
      await this.ctx.storage.setAlarm(Math.min(expiresAt, disconnectedAt + SENDER_GRACE_MS));
    } else if (role === 'receiver') {
      this.send('sender', { type: 'peer-disconnected' });
    }
  }

  async webSocketError(socket) {
    await this.webSocketClose(socket);
  }

  async alarm() {
    const now = Date.now();
    const expiresAt = await this.ctx.storage.get('expiresAt');
    if (!expiresAt || expiresAt <= now) {
      for (const socket of this.ctx.getWebSockets()) try { socket.close(1001, 'Session expired'); } catch {}
      await this.ctx.storage.deleteAll();
      return;
    }

    const disconnectedAt = await this.ctx.storage.get('senderDisconnectedAt');
    if (disconnectedAt && now - disconnectedAt >= SENDER_GRACE_MS && this.sockets('sender').length === 0) {
      this.send('receiver', { type: 'peer-disconnected' });
      await this.ctx.storage.put('senderDisconnectedAt', null);
    }
    await this.ctx.storage.setAlarm(expiresAt);
  }
}

export class Stats {
  constructor(ctx) {
    this.ctx = ctx;
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS daily (day TEXT NOT NULL, event TEXT NOT NULL, lang TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, event, lang))');
  }

  async fetch(request) {
    const url = new URL(request.url);
    const today = new Date().toISOString().slice(0, 10);

    if (url.pathname === '/increment' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { return new Response(null, { status: 400 }); }
      if (!CLIENT_EVENTS.has(body.event) && !SERVER_EVENTS.has(body.event)) return new Response(null, { status: 400 });
      this.sql.exec('INSERT INTO daily (day, event, lang, count) VALUES (?, ?, ?, 1) ON CONFLICT (day, event, lang) DO UPDATE SET count = count + 1', today, body.event, statsLang(body.lang));
      const cutoff = new Date(Date.now() - STATS_RETENTION_DAYS * 86400000).toISOString().slice(0, 10);
      this.sql.exec('DELETE FROM daily WHERE day < ?', cutoff);
      return new Response(null, { status: 204 });
    }

    if (url.pathname === '/read') {
      const days = Number.parseInt(url.searchParams.get('days') || '30', 10);
      const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
      const rows = this.sql.exec('SELECT day, event, lang, count FROM daily WHERE day >= ? ORDER BY day DESC, event, lang', since).toArray();
      const totals = {};
      const byLang = {};
      for (const row of rows) {
        totals[row.event] = (totals[row.event] || 0) + row.count;
        byLang[row.lang] = byLang[row.lang] || {};
        byLang[row.lang][row.event] = (byLang[row.lang][row.event] || 0) + row.count;
      }
      return Response.json({ since, until: today, totals, byLang, rows });
    }

    return new Response(null, { status: 404 });
  }
}
