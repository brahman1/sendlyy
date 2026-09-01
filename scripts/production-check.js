const assert = require('node:assert/strict');
const http = require('node:http');
const https = require('node:https');
const { Resolver } = require('node:dns').promises;
const WebSocket = require('ws');

const origin = 'https://sendlyy.net';

function connect(roomId, role) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(`wss://sendlyy.net/api/room/${roomId}/websocket`);
    const timer = setTimeout(() => reject(new Error(`${role} WebSocket timeout`)), 8000);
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
    const timer = setTimeout(() => reject(new Error(`Missing ${type}`)), 8000);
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

function requestThroughAddress(url, address) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, {
      lookup(_hostname, options, callback) {
        if (options?.all) callback(null, [{ address, family: 4 }]);
        else callback(null, address, 4);
      }
    }, response => {
      response.resume();
      resolve({ status: response.statusCode, headers: response.headers });
    });
    request.once('error', reject);
  });
}

function requestHttp(url) {
  return new Promise((resolve, reject) => {
    const request = http.get(url, response => {
      response.resume();
      resolve({ status: response.statusCode, headers: response.headers });
    });
    request.once('error', reject);
  });
}

async function run() {
  for (const pathname of ['/', '/app', '/en', '/transfert-photo-iphone-pc', '/robots.txt', '/sitemap.xml']) {
    const response = await fetch(`${origin}${pathname}`);
    assert.equal(response.status, 200, `${pathname}: ${response.status}`);
    assert.doesNotMatch(response.headers.get('x-render-origin-server') || '', /render/i, `${pathname}: Render still detected`);
  }

  const version = await (await fetch(`${origin}/api/version`)).json();
  assert.equal(version.platform, 'cloudflare-workers');

  const roomResponse = await fetch(`${origin}/api/room/new`);
  assert.equal(roomResponse.status, 200);
  const { roomId } = await roomResponse.json();
  assert.equal((await fetch(`${origin}/s/${roomId}`)).status, 200);

  const receiver = await connect(roomId, 'receiver');
  const senderConnected = waitForMessage(receiver, 'sender-connected');
  const sender = await connect(roomId, 'sender');
  await senderConnected;
  const relayed = waitForMessage(sender, 'answer');
  receiver.send(JSON.stringify({ type: 'answer', sdp: 'production-cloudflare-check' }));
  assert.equal((await relayed).sdp, 'production-cloudflare-check');
  receiver.close();
  sender.close();

  const resolver = new Resolver();
  resolver.setServers(['1.1.1.1']);
  const [wwwAddress] = await resolver.resolve4('www.sendlyy.net');
  const www = await requestThroughAddress('https://www.sendlyy.net/transfert-photo-iphone-pc?source=test', wwwAddress);
  assert.equal(www.status, 301);
  assert.equal(www.headers.location, `${origin}/transfert-photo-iphone-pc?source=test`);

  const httpApex = await requestHttp('http://sendlyy.net/transfert-photo-iphone-pc?source=test');
  assert.equal(httpApex.status, 301);
  assert.equal(httpApex.headers.location, `${origin}/transfert-photo-iphone-pc?source=test`);

  console.log(`Production Cloudflare OK — ${version.commit || 'commit inconnu'}, pages, redirections HTTPS/www, session et WebSocket vérifiés.`);
}

run().catch(error => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
