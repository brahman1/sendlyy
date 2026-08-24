const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const { SEO_PAGES } = require('../seo-pages');

const port = 3197;
const localOrigin = `http://127.0.0.1:${port}`;
const publicOrigin = 'https://sendlyy.net';
const child = spawn(process.execPath, ['server.js'], {
  cwd: require('node:path').join(__dirname, '..'),
  env: { ...process.env, PORT: String(port), NODE_ENV: 'production', DOMAIN: publicOrigin },
  stdio: ['ignore', 'pipe', 'pipe']
});

let serverOutput = '';
child.stdout.on('data', chunk => { serverOutput += chunk; });
child.stderr.on('data', chunk => { serverOutput += chunk; });

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(`${localOrigin}/robots.txt`);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error(`Le serveur de test n'a pas démarré.\n${serverOutput}`);
}

function getMeta(html, attribute, value) {
  const pattern = new RegExp(`<meta[^>]+${attribute}=["']${value}["'][^>]+content=["']([^"']+)["'][^>]*>`, 'i');
  const reverse = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+${attribute}=["']${value}["'][^>]*>`, 'i');
  return html.match(pattern)?.[1] || html.match(reverse)?.[1] || '';
}

function validateJsonLd(html, pathname) {
  const blocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(blocks.length > 0, `${pathname}: données structurées absentes`);
  for (const block of blocks) assert.doesNotThrow(() => JSON.parse(block[1]), `${pathname}: JSON-LD invalide`);
}

async function run() {
  await waitForServer();

  const indexablePaths = ['/', ...SEO_PAGES.keys()];
  const titles = new Set();
  const descriptions = new Set();
  const internalLinks = new Set();

  for (const pathname of indexablePaths) {
    const response = await fetch(`${localOrigin}${pathname}`, { redirect: 'manual' });
    assert.equal(response.status, 200, `${pathname}: statut attendu 200`);
    const html = await response.text();
    const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
    const expectedCanonical = `${publicOrigin}${pathname}`;
    assert.equal(canonical, expectedCanonical, `${pathname}: canonical incorrecte`);
    assert.match(html, /<html[^>]+lang=["']fr["']/i, `${pathname}: langue HTML absente`);
    assert.match(html, /<h1(?:\s|>)/i, `${pathname}: H1 absent`);
    assert.doesNotMatch(html, /pub-0000000000000000|ipapi\.co/i, `${pathname}: configuration temporaire détectée`);
    if (pathname !== '/') {
      assert.match(html, /id=["']content-language["']/i, `${pathname}: sélecteur de langue absent`);
      assert.match(html, /src=["']\/content-i18n\.js\?v=\d+-\d+["']/i, `${pathname}: traduction du contenu absente ou non versionnée`);
      assert.match(html, /href=["']\/content\.css\?v=\d+-\d+["']/i, `${pathname}: styles non versionnés`);
    }

    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
    const description = getMeta(html, 'name', 'description');
    const robots = getMeta(html, 'name', 'robots');
    assert.ok(title && title.length >= 20, `${pathname}: title trop faible`);
    assert.ok(description && description.length >= 80, `${pathname}: description trop faible`);
    assert.doesNotMatch(robots, /noindex/i, `${pathname}: page canonique en noindex`);
    assert.ok(!titles.has(title), `${pathname}: title dupliqué`);
    assert.ok(!descriptions.has(description), `${pathname}: description dupliquée`);
    titles.add(title);
    descriptions.add(description);
    validateJsonLd(html, pathname);
    for (const match of html.matchAll(/<a[^>]+href=["']([^"']+)["']/gi)) {
      if (match[1].startsWith('/') && !match[1].startsWith('//')) internalLinks.add(match[1].split('#')[0] || '/');
    }
  }

  for (const pathname of internalLinks) {
    const response = await fetch(`${localOrigin}${pathname}`, { redirect: 'manual' });
    assert.equal(response.status, 200, `${pathname}: lien interne non canonique ou cassé`);
  }

  const landingHtml = await (await fetch(`${localOrigin}/`)).text();
  assert.match(landingHtml, /<div[^>]+class=["']guide-links["'][^>]+role=["']navigation["']/i, 'les guides ne doivent pas utiliser la navigation fixe du header');
  assert.doesNotMatch(landingHtml, /<nav[^>]+class=["']guide-links["']/i, 'le bloc guides risque de recouvrir le hero');

  const contentI18nResponse = await fetch(`${localOrigin}/content-i18n.js`);
  assert.equal(contentI18nResponse.status, 200, 'script multilingue des pages absent');
  const contentI18n = await contentI18nResponse.text();
  for (const language of ['fr', 'en', 'es', 'de', 'pt', 'it', 'zh', 'ja', 'ar']) {
    assert.match(contentI18n, new RegExp(`\\n\\s{4}${language}: \\{`), `contenu manquant pour la langue ${language}`);
  }

  const i18nAssetResponse = await fetch(`${localOrigin}/i18n.js?v=20260824-2`);
  assert.equal(i18nAssetResponse.status, 200, 'fichier de traduction indisponible');
  assert.match(i18nAssetResponse.headers.get('cache-control') || '', /max-age=0.*must-revalidate/i, 'les traductions ne doivent pas rester périmées dans le cache');

  const sitemapResponse = await fetch(`${localOrigin}/sitemap.xml`);
  assert.equal(sitemapResponse.status, 200);
  assert.match(sitemapResponse.headers.get('content-type') || '', /xml/);
  const sitemap = await sitemapResponse.text();
  for (const pathname of indexablePaths) {
    assert.ok(sitemap.includes(`<loc>${publicOrigin}${pathname}</loc>`), `${pathname}: absente du sitemap`);
  }
  assert.doesNotMatch(sitemap, /\?lang=|\.html<|\/app<|<changefreq>|<priority>/i, 'sitemap: URL ou balise inutile détectée');

  const redirects = new Map([
    ['/landing.html', '/'],
    ['/privacy.html', '/privacy'],
    ['/terms.html', '/terms'],
    ['/contact.html', '/contact'],
    ['/app.html', '/app'],
    ['/?lang=en', '/'],
    ['/transfert-fichier-iphone-vers-pc/', '/transfert-fichier-iphone-vers-pc']
  ]);
  for (const [pathname, location] of redirects) {
    const response = await fetch(`${localOrigin}${pathname}`, { redirect: 'manual' });
    assert.equal(response.status, 301, `${pathname}: redirection permanente attendue`);
    assert.equal(response.headers.get('location'), location, `${pathname}: destination incorrecte`);
  }

  const appResponse = await fetch(`${localOrigin}/app`);
  assert.equal(appResponse.status, 200);
  assert.match(appResponse.headers.get('x-robots-tag') || '', /noindex/);
  assert.match(await appResponse.text(), /<meta[^>]+name=["']robots["'][^>]+noindex/i, '/app doit rester hors index');

  const roomResponse = await fetch(`${localOrigin}/api/room/new`);
  assert.equal(roomResponse.status, 200, 'création de session indisponible');
  const room = await roomResponse.json();
  assert.match(room.roomId, /^\d{6}$/, 'identifiant de session invalide');
  assert.equal(room.senderUrl, `${publicOrigin}/s/${room.roomId}`, 'URL publique de session incorrecte');
  const senderResponse = await fetch(`${localOrigin}/s/${room.roomId}`);
  assert.equal(senderResponse.status, 200, 'page émetteur indisponible');
  assert.match(senderResponse.headers.get('x-robots-tag') || '', /noindex/);
  assert.match(await senderResponse.text(), /<meta[^>]+name=["']robots["'][^>]+noindex/i, 'les sessions doivent rester hors index');

  const notFound = await fetch(`${localOrigin}/page-qui-n-existe-pas`);
  assert.equal(notFound.status, 404);
  assert.match(notFound.headers.get('x-robots-tag') || '', /noindex/);
  assert.match(await notFound.text(), /<meta[^>]+noindex/i);

  const robots = await (await fetch(`${localOrigin}/robots.txt`)).text();
  assert.doesNotMatch(robots, /Disallow: \/s\//, 'les sessions doivent être explorables pour que noindex soit lu');
  assert.match(robots, /Disallow: \/api\//);
  assert.match(robots, new RegExp(`Sitemap: ${publicOrigin.replaceAll('.', '\\.')}/sitemap\\.xml`));

  console.log(`SEO OK — ${indexablePaths.length} pages canoniques vérifiées.`);
}

run()
  .catch(error => {
    console.error(error.stack || error.message);
    process.exitCode = 1;
  })
  .finally(() => {
    child.kill('SIGTERM');
  });
