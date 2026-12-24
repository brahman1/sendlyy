const { spawn } = require('node:child_process');
const path = require('node:path');
const assert = require('node:assert/strict');
const WebSocket = require('ws');

const port = 3198;
const origin = `http://127.0.0.1:${port}`;
const wrangler = path.join(__dirname, '..', 'node_modules', 'wrangler', 'bin', 'wrangler.js');
const statsToken = 'local-stats-check-token';
const child = spawn(process.execPath, [wrangler, 'dev', '--port', String(port), '--local', '--var', `STATS_TOKEN:${statsToken}`], {
  cwd: path.join(__dirname, '..'),
  stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, NO_COLOR: '1' }
});

let output = '';
child.stdout.on('data', chunk => { output += chunk; });
child.stderr.on('data', chunk => { output += chunk; });

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try { if ((await fetch(`${origin}/robots.txt`)).ok) return; } catch {}
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error(`Wrangler did not start.\n${output}`);
}

function connect(roomId, role) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(`ws://127.0.0.1:${port}/api/room/${roomId}/websocket`);
    const timer = setTimeout(() => reject(new Error(`${role} WebSocket timeout`)), 5000);
    socket.once('open', () => {
      clearTimeout(timer);
      socket.send(JSON.stringify({ type: 'register', role, roomId }));
      resolve(socket);
    });
    socket.once('error', reject);
  });
}

function waitForMessage(socket, type) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Missing WebSocket message: ${type}`)), 5000);
    const handler = raw => {
      const message = JSON.parse(raw.toString());
      if (message.type !== type) return;
      clearTimeout(timer);
      socket.off('message', handler);
      resolve(message);
    };
    socket.on('message', handler);
  });
}

async function run() {
  await waitForServer();

  for (const pathname of ['/', '/en', '/transfert-photo-iphone-pc', '/en/transfert-photo-iphone-pc', '/app', '/robots.txt', '/sitemap.xml']) {
    const response = await fetch(`${origin}${pathname}`, { redirect: 'manual' });
    assert.equal(response.status, 200, `${pathname}: expected 200`);
    assert.doesNotMatch(response.headers.get('server') || '', /render/i, `${pathname}: Render header detected`);
  }

  for (const lang of ['fr', 'en', 'es', 'de', 'pt', 'it', 'zh', 'ja', 'ar']) {
    const localizedApp = await fetch(`${origin}/app?lang=${lang}`, { redirect: 'manual' });
    assert.equal(localizedApp.status, 200, `/app?lang=${lang}: expected 200 without a localized-path redirect`);
    assert.match(localizedApp.headers.get('x-robots-tag') || '', /noindex/);

    const legacyLocalizedApp = await fetch(`${origin}/${lang}/app`, { redirect: 'manual' });
    assert.equal(legacyLocalizedApp.status, 302, `/${lang}/app: expected compatibility redirect`);
    assert.equal(legacyLocalizedApp.headers.get('location'), `/app?lang=${lang}`);
  }

  const newRoom = await fetch(`${origin}/api/room/new`);
  assert.equal(newRoom.status, 200);
  assert.match(newRoom.headers.get('x-robots-tag') || '', /noindex/);
  const { roomId, senderUrl } = await newRoom.json();
  assert.match(roomId, /^\d{6}$/);
  // Wrangler can preserve the configured custom-domain hostname in local mode.
  // Both URLs point to the same room contract; production must keep the public URL.
  assert.ok(
    senderUrl === `${origin}/s/${roomId}` || senderUrl === `https://sendlyy.net/s/${roomId}`,
    `Unexpected sender URL: ${senderUrl}`
  );
  assert.equal((await fetch(`${origin}/s/${roomId}`)).status, 200);
  const localizedSender = await fetch(`${origin}/s/${roomId}?lang=en`, { redirect: 'manual' });
  assert.equal(localizedSender.status, 200, 'localized sender URL must not redirect to /en/s/...');
  const legacyLocalizedSender = await fetch(`${origin}/en/s/${roomId}`, { redirect: 'manual' });
  assert.equal(legacyLocalizedSender.status, 302, 'cached localized sender URL must be recovered');
  assert.equal(legacyLocalizedSender.headers.get('location'), `/s/${roomId}?lang=en`);
  assert.doesNotMatch(await (await fetch(`${origin}/s/${roomId}`)).text(), /data-room-lang/, 'room without language must not force the sender page');
  const arabicRoomResponse = await fetch(`${origin}/api/room/new?lang=ar`, { redirect: 'manual' });
  assert.equal(arabicRoomResponse.status, 200, '/api/room/new?lang= must not redirect to /<lang>/api/...');
  const arabicRoom = await arabicRoomResponse.json();
  assert.ok(!arabicRoom.senderUrl.includes('lang='), 'sender URL must not carry ?lang=');
  assert.match(await (await fetch(`${origin}/s/${arabicRoom.roomId}`)).text(), /<html lang="ar" dir="rtl" data-room-lang="ar">/, 'sender page must open in the receiver language');

  const receiver = await connect(roomId, 'receiver');
  receiver.send(JSON.stringify({ type: 'set-lang', lang: 'de' }));
  await new Promise(resolve => setTimeout(resolve, 300));
  assert.match(await (await fetch(`${origin}/s/${roomId}`)).text(), /data-room-lang="de"/, 'receiver language change must reach the room');
  const senderConnected = waitForMessage(receiver, 'sender-connected');
  const sender = await connect(roomId, 'sender');
  await senderConnected;
  const answerPromise = waitForMessage(sender, 'answer');
  receiver.send(JSON.stringify({ type: 'answer', sdp: 'cloudflare-smoke-test' }));
  assert.equal((await answerPromise).sdp, 'cloudflare-smoke-test');
  receiver.close();
  sender.close();

  // Anonymous counters: strict allow-list, no identifiers, token-protected reading.
  const postEvent = body => fetch(`${origin}/api/event`, { method: 'POST', body });
  assert.equal((await postEvent(JSON.stringify({ event: 'transfer_ok', lang: 'ar' }))).status, 204);
  assert.equal((await postEvent(JSON.stringify({ event: 'ice_failed', lang: 'not-a-lang' }))).status, 204);
  assert.equal((await postEvent(JSON.stringify({ event: 'room_created' }))).status, 400, 'server-only events must be rejected from clients');
  assert.equal((await postEvent(JSON.stringify({ event: 'anything' }))).status, 400);
  assert.equal((await postEvent('not json')).status, 400);
  assert.equal((await postEvent(JSON.stringify({ event: 'transfer_ok', lang: 'fr', pad: 'x'.repeat(300) }))).status, 400, 'oversized events must be rejected');
  assert.equal((await fetch(`${origin}/api/event`)).status, 405);
  assert.equal((await fetch(`${origin}/api/stats`)).status, 401);
  assert.equal((await fetch(`${origin}/api/stats`, { headers: { authorization: 'Bearer wrong' } })).status, 401);
  await new Promise(resolve => setTimeout(resolve, 300));
  const statsResponse = await fetch(`${origin}/api/stats?days=1`, { headers: { authorization: `Bearer ${statsToken}` } });
  assert.equal(statsResponse.status, 200);
  assert.match(statsResponse.headers.get('x-robots-tag') || '', /noindex/);
  const stats = await statsResponse.json();
  for (const event of ['room_created', 'peer_joined', 'transfer_ok', 'ice_failed']) assert.ok(stats.totals[event] >= 1, `stats: ${event} not counted`);
  assert.ok(stats.byLang.ar?.transfer_ok >= 1, 'stats: language not kept');
  assert.ok(stats.byLang.xx?.ice_failed >= 1, 'stats: unknown language must be stored as xx');
  for (const row of stats.rows) assert.deepEqual(Object.keys(row).sort(), ['count', 'day', 'event', 'lang'], 'stats rows must stay aggregated');

  const legacy = await fetch(`${origin}/landing.html`, { redirect: 'manual' });
  assert.equal(legacy.status, 301);
  assert.equal(legacy.headers.get('location'), '/');
  const trailing = await fetch(`${origin}/transfert-photo-iphone-pc/`, { redirect: 'manual' });
  assert.equal(trailing.status, 301);
  assert.equal(trailing.headers.get('location'), '/transfert-photo-iphone-pc');
  const missing = await fetch(`${origin}/definitely-missing`);
  assert.equal(missing.status, 404);
  assert.match(missing.headers.get('x-robots-tag') || '', /noindex/);

  const expiredEnglishRoom = await fetch(`${origin}/s/000000?lang=en`, { redirect: 'manual' });
  assert.equal(expiredEnglishRoom.status, 302);
  assert.equal(expiredEnglishRoom.headers.get('location'), '/en?expired=1');

  // Last, because it exhausts the per-IP budget: room creation is rate limited.
  const burst = await Promise.all(Array.from({ length: 30 }, () => fetch(`${origin}/api/room/new`).then(response => response.status)));
  assert.ok(burst.includes(429), `room creation must be rate limited, got ${[...new Set(burst)].join(',')}`);
  assert.ok(burst.includes(200), 'room creation must still work below the limit');

  console.log('Cloudflare OK — static assets, SEO routes, Durable Object room, WebSocket relay and rate limit verified.');
}

run().catch(error => {
  console.error(error.stack || error.message);
  console.error(output);
  process.exitCode = 1;
}).finally(() => child.kill('SIGTERM'));
