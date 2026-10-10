const SITE_ORIGIN = 'https://sendlyy.net';
const LANGUAGES = new Set(['fr', 'en', 'es', 'de', 'pt', 'it', 'zh', 'ja', 'ar']);
const ROOM_TTL_MS = 15 * 60 * 1000;
const SENDER_GRACE_MS = 15 * 1000;

const LEGACY_HTML_ROUTES = new Map([
  ['/landing.html', '/'],
  ['/privacy.html', '/privacy'],
  ['/terms.html', '/terms'],
  ['/contact.html', '/contact'],
  ['/app.html', '/app'],
  ['/sender.html', '/']
]);

function securityHeaders(headers) {
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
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

function localizedPath(pathname, lang) {
  if (lang === 'fr') return pathname;
  return pathname === '/' ? `/${lang}` : `/${lang}${pathname}`;
}

export default {
  async fetch(request, env) {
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

    const isOperationalRoute = url.pathname === '/app' || /^\/s\/\d{6}$/.test(url.pathname);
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
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const roomId = String(crypto.getRandomValues(new Uint32Array(1))[0] % 900000 + 100000);
        const initialized = await env.ROOMS.getByName(roomId).fetch('https://room.internal/initialize', { method: 'POST' });
        if (initialized.status === 409) continue;
        if (!initialized.ok) break;
        const publicOrigin = /^(?:localhost|127\.0\.0\.1)$/.test(url.hostname) ? url.origin : SITE_ORIGIN;
        return withHeaders(Response.json({ roomId, senderUrl: `${publicOrigin}/s/${roomId}` }), { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
      }
      return withHeaders(new Response('Unable to create room', { status: 503 }), { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    }

    const websocketMatch = url.pathname.match(/^\/api\/room\/(\d{6})\/websocket$/);
    if (websocketMatch) {
      if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return new Response('Expected WebSocket upgrade', { status: 426 });
      return env.ROOMS.getByName(websocketMatch[1]).fetch(request);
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
      const status = await env.ROOMS.getByName(senderMatch[1]).fetch('https://room.internal/status');
      if (!status.ok) {
        const lang = url.searchParams.get('lang');
        const homePath = lang && LANGUAGES.has(lang) && lang !== 'fr' ? `/${lang}` : '/';
        return redirect(`${homePath}?expired=1`, 302);
      }
      return asset(env, request, '/sender.html', { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    }

    if (url.pathname === '/app') {
      return asset(env, request, '/app.html', { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    }

    if (url.pathname === '/') return asset(env, request, '/index.html', { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' });

    const direct = await env.ASSETS.fetch(request);
    if (direct.status !== 404) {
      const immutable = /\.(?:png|jpg|jpeg|webp|svg|ico|css|js)$/i.test(url.pathname);
      return withHeaders(direct, { 'Cache-Control': immutable ? 'public, max-age=604800, stale-while-revalidate=86400' : 'public, max-age=300' });
    }

    const page = await env.ASSETS.fetch(new Request(new URL(`${url.pathname}/index.html`, request.url), request));
    if (page.ok) return withHeaders(page, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' });

    return asset(env, request, '/404.html', { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, follow', 'Cache-Control': 'no-store' }).then(response => new Response(response.body, { status: 404, headers: response.headers }));
  }
};

export class Room {
  constructor(ctx) {
    this.ctx = ctx;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const now = Date.now();

    if (url.pathname === '/initialize' && request.method === 'POST') {
      const currentExpiry = await this.ctx.storage.get('expiresAt');
      if (currentExpiry && currentExpiry > now) return new Response('Room already exists', { status: 409 });
      const expiresAt = now + ROOM_TTL_MS;
      await this.ctx.storage.put({ expiresAt, senderDisconnectedAt: null });
      await this.ctx.storage.setAlarm(expiresAt);
      return new Response(null, { status: 204 });
    }

    const expiresAt = await this.ctx.storage.get('expiresAt');
    if (!expiresAt || expiresAt <= now) return new Response('Room expired', { status: 404 });
    if (url.pathname === '/status') return new Response(null, { status: 204 });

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
