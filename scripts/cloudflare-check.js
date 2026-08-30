const { spawn } = require('node:child_process');
const path = require('node:path');
const assert = require('node:assert/strict');
const WebSocket = require('ws');

const port = 3198;
const origin = `http://127.0.0.1:${port}`;
const wrangler = path.join(__dirname, '..', 'node_modules', 'wrangler', 'bin', 'wrangler.js');
const child = spawn(process.execPath, [wrangler, 'dev', '--port', String(port), '--local'], {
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

  const receiver = await connect(roomId, 'receiver');
  const senderConnected = waitForMessage(receiver, 'sender-connected');
  const sender = await connect(roomId, 'sender');
  await senderConnected;
  const answerPromise = waitForMessage(sender, 'answer');
  receiver.send(JSON.stringify({ type: 'answer', sdp: 'cloudflare-smoke-test' }));
  assert.equal((await answerPromise).sdp, 'cloudflare-smoke-test');
  receiver.close();
  sender.close();

  const legacy = await fetch(`${origin}/landing.html`, { redirect: 'manual' });
  assert.equal(legacy.status, 301);
  assert.equal(legacy.headers.get('location'), '/');
  const trailing = await fetch(`${origin}/transfert-photo-iphone-pc/`, { redirect: 'manual' });
  assert.equal(trailing.status, 301);
  assert.equal(trailing.headers.get('location'), '/transfert-photo-iphone-pc');
  const missing = await fetch(`${origin}/definitely-missing`);
  assert.equal(missing.status, 404);
  assert.match(missing.headers.get('x-robots-tag') || '', /noindex/);

  console.log('Cloudflare OK — static assets, SEO routes, Durable Object room and WebSocket relay verified.');
}

run().catch(error => {
  console.error(error.stack || error.message);
  console.error(output);
  process.exitCode = 1;
}).finally(() => child.kill('SIGTERM'));
