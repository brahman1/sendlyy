// Real transfer between two browser pages, in both directions, compared by hash.
// Needs a local Chrome or Edge (set CHROME_PATH to point to another one). Skips
// with a notice when none is found, so it never blocks a machine without a browser.
const { spawn } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const port = 3400 + Math.floor(Math.random() * 400);
const origin = `http://localhost:${port}`;

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].filter(Boolean);
  return candidates.find(candidate => fs.existsSync(candidate));
}

function sha(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

function makeFile(dir, name, size) {
  const buffer = crypto.randomBytes(size);
  const file = path.join(dir, name);
  fs.writeFileSync(file, buffer);
  return { name, file, size, hash: sha(buffer) };
}

// Runs in the page: name, size and SHA-256 of each received { name, blob }.
const describeInPage = async (items) => Promise.all(items.map(async item => {
  const digest = await crypto.subtle.digest('SHA-256', await item.blob.arrayBuffer());
  return { name: item.name, size: item.blob.size, hash: [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('') };
}));

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(`${origin}/api/version`);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  throw new Error('Local server did not start');
}

function assertSame(label, expected, actual) {
  for (const item of expected) {
    const got = actual.find(entry => entry.name === item.name);
    if (!got) throw new Error(`${label}: ${item.name} did not arrive`);
    if (got.size !== item.size) throw new Error(`${label}: ${item.name} size ${got.size}, expected ${item.size}`);
    if (got.hash !== item.hash) throw new Error(`${label}: ${item.name} arrived with different content`);
  }
}

async function main() {
  const executablePath = findBrowser();
  if (!executablePath) {
    console.log('Transfer check SKIPPED — no Chrome or Edge found (set CHROME_PATH).');
    return;
  }
  const puppeteer = require('puppeteer-core');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sendlyy-transfer-'));
  const server = spawn(process.execPath, ['server.js'], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: String(port) },
    stdio: 'ignore'
  });
  let browser;
  try {
    await waitForServer();
    browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-first-run'] });

    // Joining device -> device that shows the code: small files, and one above the
    // 32 MB threshold so the write-to-disk path is exercised too.
    const toReceiver = [
      makeFile(dir, 'photo-1.jpg', 3 * 1024 * 1024 + 17),
      makeFile(dir, 'photo-2.jpg', 1024 * 1024),
      makeFile(dir, 'notes.txt', 42),
      makeFile(dir, 'video.mp4', 40 * 1024 * 1024 + 5)
    ];
    // Device that shows the code -> joining device (second channel).
    const toJoiner = [
      makeFile(dir, 'back-1.pdf', 2 * 1024 * 1024 + 3),
      makeFile(dir, 'back-2.bin', 34 * 1024 * 1024)
    ];

    const receiver = await browser.newPage();
    const errors = [];
    receiver.on('pageerror', error => errors.push(`receiver: ${error.message}`));
    await receiver.goto(`${origin}/app?lang=en`);
    await receiver.waitForFunction(() => /\/s\/\d{6}$/.test(document.getElementById('qr-url').textContent), { polling: 250 });
    // What the QR code encodes: the link plus the pairing key.
    const pairedUrl = await receiver.$eval('#qr-url', element => element.getAttribute('data-full-url'));
    if (!/\/s\/\d{6}#k=[0-9a-f]{16}$/.test(pairedUrl)) throw new Error(`Unexpected QR link: ${pairedUrl}`);

    const joiner = await browser.newPage();
    joiner.on('pageerror', error => errors.push(`joiner: ${error.message}`));
    await joiner.goto(pairedUrl);
    await joiner.waitForFunction(() => typeof paired !== 'undefined' && paired, { timeout: 30000, polling: 250 });
    if (await receiver.$eval('#pair-prompt', element => !element.hidden)) throw new Error('A device that scanned the QR code was asked for approval');

    // Both directions at the same time.
    await (await joiner.$('#file-input')).uploadFile(...toReceiver.map(item => item.file));
    await joiner.waitForFunction(count => selectedFiles.length === count, { polling: 250 }, toReceiver.length);
    await (await receiver.$('#send-here-input')).uploadFile(...toJoiner.map(item => item.file));
    await joiner.evaluate(() => startBatchTransfer());

    const dump = async () => {
      const r = await receiver.evaluate(() => ({ received: receivedFiles.length, busy: rx.busy(), status: statusText.textContent, hidden: document.hidden, sent: [...document.querySelectorAll('.file-card.sent .size')].map(e => e.textContent) })).catch(e => e.message);
      const j = await joiner.evaluate(() => ({ dc: dc && dc.readyState, buffered: dc && dc.bufferedAmount, sending: isBatchSending, index: batchCurrentIndex, loop: sendLoopRunning, label: sendLabel.textContent, hidden: document.hidden, back: receivedBack.length, backState: backChannel && backChannel.readyState })).catch(e => e.message);
      return JSON.stringify({ receiver: r, joiner: j });
    };
    await receiver.waitForFunction(count => receivedFiles.length === count, { timeout: 120000, polling: 250 }, toReceiver.length)
      .catch(async error => { throw new Error(`${error.message} — ${await dump()}`); });
    const atReceiver = await receiver.evaluate(`(${describeInPage})(receivedFiles)`);
    assertSame('to receiver', toReceiver, atReceiver);

    await joiner.waitForFunction(count => receivedBack.length === count, { timeout: 120000, polling: 250 }, toJoiner.length)
      .catch(async error => { throw new Error(`${error.message} — ${await dump()}`); });
    const atJoiner = await joiner.evaluate(`(${describeInPage})(receivedBack)`);
    assertSame('to joiner', toJoiner, atJoiner);

    // Text typed on the receiving page reaches the other device as readable text.
    await receiver.type('#send-text-input', 'https://example.org/a?b=1');
    await receiver.keyboard.press('Enter');
    await joiner.waitForFunction(() => [...document.querySelectorAll('#rx-list .rx-name')].some(element => element.textContent === 'https://example.org/a?b=1'), { timeout: 30000, polling: 250 });

    // A device that only typed the 6-digit code must be approved on the receiving screen.
    const receiver2 = await browser.newPage();
    receiver2.on('pageerror', error => errors.push(`receiver2: ${error.message}`));
    await receiver2.goto(`${origin}/app?lang=en`);
    await receiver2.waitForFunction(() => /\/s\/\d{6}$/.test(document.getElementById('qr-url').textContent), { polling: 250 });
    const code = await receiver2.$eval('#qr-url', element => element.textContent.match(/(\d{6})$/)[1]);
    const typed = await browser.newPage();
    typed.on('pageerror', error => errors.push(`typed: ${error.message}`));
    await typed.goto(`${origin}/s/${code}`);
    await receiver2.waitForFunction(() => !document.getElementById('pair-prompt').hidden, { timeout: 30000, polling: 250 });
    await new Promise(resolve => setTimeout(resolve, 3000)); // longer than the old-page fallback
    if (await typed.evaluate(() => paired)) throw new Error('A typed code was accepted without approval');
    const byCode = [makeFile(dir, 'typed-code.txt', 1234)];
    await (await typed.$('#file-input')).uploadFile(byCode[0].file);
    await typed.waitForFunction(() => selectedFiles.length === 1, { polling: 250 });
    await typed.evaluate(() => startBatchTransfer());
    await new Promise(resolve => setTimeout(resolve, 1500));
    if (await receiver2.evaluate(() => receivedFiles.length)) throw new Error('A file arrived before approval');
    await receiver2.evaluate(() => document.getElementById('pair-accept').click());
    await receiver2.waitForFunction(() => receivedFiles.length === 1, { timeout: 60000, polling: 250 });
    assertSame('typed code', byCode, await receiver2.evaluate(`(${describeInPage})(receivedFiles)`));

    if (errors.length) throw new Error(`Page errors: ${errors.join(' | ')}`);
    console.log(`Transfer OK — ${toReceiver.length} files one way and ${toJoiner.length} the other, identical on arrival (SHA-256); typed code held until approved.`);
  } finally {
    if (browser) await browser.close().catch(() => {});
    server.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(`Transfer check FAILED — ${error.message}`);
  process.exit(1);
});
