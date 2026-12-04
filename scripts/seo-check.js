const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { SEO_PAGES, LANGUAGES, LANGUAGE_LOCALES, localizedPath, getIndexablePaths, getModifiedDate } = require('../seo-pages');
const { I18N } = require('../public/i18n');
const { PRIVACY } = require('../privacy-i18n');

const port = 3197;
const localOrigin = `http://127.0.0.1:${port}`;
const publicOrigin = 'https://sendlyy.net';
const child = spawn(process.execPath, ['server.js'], {
  cwd: path.join(__dirname, '..'),
  env: { ...process.env, PORT: String(port), NODE_ENV: 'production', DOMAIN: publicOrigin, RENDER_GIT_COMMIT: 'test-commit' },
  stdio: ['ignore', 'pipe', 'pipe']
});
let serverOutput = '';
child.stdout.on('data', chunk => { serverOutput += chunk; });
child.stderr.on('data', chunk => { serverOutput += chunk; });

async function waitForServer() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try { if ((await fetch(`${localOrigin}/robots.txt`)).ok) return; } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error(`Le serveur de test n'a pas démarré.\n${serverOutput}`);
}

function meta(html, name) {
  return html.match(new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']+)["']`, 'i'))?.[1]
    || html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+name=["']${name}["']`, 'i'))?.[1] || '';
}
function canonical(html) { return html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1] || ''; }
function validateStructuredData(html, pathname) {
  const blocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(blocks.length, `${pathname}: données structurées absentes`);
  for (const block of blocks) assert.doesNotThrow(() => JSON.parse(block[1]), `${pathname}: JSON-LD invalide`);
}

async function run() {
  await waitForServer();
  const basePaths = ['/', ...SEO_PAGES.keys()];
  const allPaths = getIndexablePaths();
  assert.equal(allPaths.length, 135, '135 URL indexables attendues');
  const internalLinks = new Set();
  const guideImages = new Set();

  for (const lang of LANGUAGES) {
    const titles = new Set();
    const descriptions = new Set();
    const bodies = new Map();
    for (const basePath of basePaths) {
      const pathname = localizedPath(basePath, lang);
      const response = await fetch(`${localOrigin}${pathname}`, { redirect: 'manual' });
      assert.equal(response.status, 200, `${pathname}: statut attendu 200`);
      const html = await response.text();
      if (basePath === '/' && lang === 'en') {
        assert.match(html, /PC files to phone/);
        assert.match(html, /Troubleshoot a WebRTC connection/);
        assert.doesNotMatch(html, /<span>Fichiers PC vers téléphone<\/span>/);
      }
      if (basePath !== '/') {
        assert.ok(html.includes(`href="/app?lang=${lang}"`), `${pathname}: application doit conserver la langue`);
        assert.ok(!html.includes('href="/app"'), `${pathname}: lien application sans langue`);
        assert.ok(html.includes(`"dateModified":"${getModifiedDate(basePath, lang)}"`), `${pathname}: date JSON-LD incorrecte`);
      }
      if (basePath === '/comparatif-localsend-pairdrop-snapdrop') {
        assert.match(html, /<table class="compare-table">/, `${pathname}: tableau comparatif absent`);
        for (const name of ['LocalSend', 'PairDrop', 'Snapdrop']) assert.ok(html.includes(`<th scope="col">${name}</th>`), `${pathname}: colonne ${name} absente`);
      }
      if (basePath === '/transfert-photo-iphone-pc' && ['fr', 'en'].includes(lang)) {
        assert.match(html, /HEIC/);
        assert.match(html, /TURN/);
        assert.match(html, lang === 'fr' ? /Télécharger tout/ : /Download all/);
        assert.match(html, lang === 'fr' ? /six chiffres/ : /six-digit/);
      }
      assert.match(html, new RegExp(`<html[^>]+lang=["']${lang}["']`, 'i'), `${pathname}: langue HTML incorrecte`);
      if (lang === 'ar') assert.match(html, /<html[^>]+dir=["']rtl["']/i, `${pathname}: direction RTL absente`);
      assert.equal(canonical(html), `${publicOrigin}${pathname}`, `${pathname}: canonical incorrecte`);
      assert.match(html, /<h1(?:\s|>)/i, `${pathname}: H1 absent`);
      assert.doesNotMatch(meta(html, 'robots'), /noindex/i, `${pathname}: noindex interdit`);
      for (const alternateLang of LANGUAGES) {
        const expected = `${publicOrigin}${localizedPath(basePath, alternateLang)}`;
        assert.ok(html.includes(`hreflang="${LANGUAGE_LOCALES[alternateLang]}" href="${expected}"`), `${pathname}: hreflang ${alternateLang} absent`);
      }
      assert.ok(html.includes(`hreflang="x-default" href="${publicOrigin}${basePath}"`), `${pathname}: x-default absent`);
      const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
      const description = meta(html, 'description');
      assert.ok(title?.length >= 12, `${pathname}: title trop faible`);
      assert.ok(description.length >= (['zh', 'ja'].includes(lang) ? 20 : 40), `${pathname}: description trop faible`);
      assert.ok(!titles.has(title), `${pathname}: title dupliqué dans ${lang}`);
      assert.ok(!descriptions.has(description), `${pathname}: description dupliquée dans ${lang}`);
      titles.add(title); descriptions.add(description);
      validateStructuredData(html, pathname);
      if (basePath !== '/') {
        assert.match(html, /class=["']nav-logo["']/, `${pathname}: navigation harmonisée absente`);
        assert.match(html, /class=["']nav-right["']/, `${pathname}: actions de navigation harmonisées absentes`);
        assert.match(html, /class=["']footer-inner["']/, `${pathname}: pied de page harmonisé absent`);
        assert.ok(html.includes('/content.css?v=20261204-2'), `${pathname}: feuille de style harmonisée absente`);
      }
      if (SEO_PAGES.get(basePath)?.kind === 'guide') {
        const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)?.[1] || '';
        const body = article.replace(/<figure[\s\S]*?<\/figure>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
        const cjk = (body.match(/[぀-ヿ㐀-鿿]/g) || []).length;
        const words = body.replace(/[぀-ヿ㐀-鿿]/g, ' ').split(/\s+/).filter(Boolean).length + Math.round(cjk / 2.5);
        assert.ok(words >= 500, `${pathname}: corps trop court (${words} mots)`);
        assert.ok(!bodies.has(body), `${pathname}: corps identique à ${bodies.get(body)}`);
        bodies.set(body, pathname);
        assert.notEqual(getModifiedDate(basePath, lang), '2026-08-24', `${pathname}: updatedAt propre au guide absent`);
        for (const img of article.matchAll(/<img\b[^>]*>/gi)) {
          const alt = img[0].match(/\balt=["']([^"']*)["']/i)?.[1]?.trim();
          const src = img[0].match(/\bsrc=["']([^"']+)["']/i)?.[1];
          assert.ok(alt, `${pathname}: image sans alt`);
          assert.ok(src?.startsWith('/guides/') && fs.existsSync(path.join(__dirname, '..', 'public', src)), `${pathname}: image introuvable ${src}`);
          assert.match(img[0], /\bwidth=["']\d+["'][^>]*\bheight=["']\d+["']|\bheight=["']\d+["'][^>]*\bwidth=["']\d+["']/i, `${pathname}: dimensions d’image absentes`);
          guideImages.add(src);
        }
        assert.equal((article.match(/<img\b/gi) || []).length, 3, `${pathname}: 3 captures attendues`);
      }
      if (basePath === '/') {
        assert.match(html, /id=["']transfer-choice["']/, `${pathname}: choix envoyer/recevoir absent`);
        assert.match(html, /data-send-choice/, `${pathname}: action Envoyer absente`);
        assert.match(html, /data-send-code-form/, `${pathname}: formulaire de code absent`);
        assert.ok(html.includes(`/app?lang=${lang}`), `${pathname}: action Recevoir non localisée`);
        assert.match(html, /home-transfer\.js/, `${pathname}: logique du choix de transfert absente`);
        assert.match(html, /class=["']hero-inner["']/, `${pathname}: modèle complet de la landing absent`);
        for (const sectionId of ['hero', 'how', 'why', 'security', 'speed', 'guides', 'compare', 'faq', 'cta-banner']) {
          assert.match(html, new RegExp(`<section[^>]+id=["']${sectionId}["']`, 'i'), `${pathname}: section ${sectionId} absente`);
        }
        assert.ok(html.includes(I18N[lang].heroTitle), `${pathname}: titre principal non traduit côté serveur`);
        assert.ok(html.includes(I18N[lang].howTitle), `${pathname}: contenu de landing non traduit côté serveur`);
        assert.doesNotMatch(html, /content\.css/i, `${pathname}: ancien modèle de landing encore utilisé`);
      }
      if (basePath === '/privacy') {
        const privacy = PRIVACY[lang];
        assert.ok(html.includes(privacy.date), `${pathname}: date de confidentialité absente`);
        assert.ok(html.includes(privacy.highlight), `${pathname}: résumé de confidentialité absent`);
        for (const [sectionTitle] of privacy.sections) assert.ok(html.includes(sectionTitle), `${pathname}: section de confidentialité absente: ${sectionTitle}`);
        assert.ok(html.includes('href="https://www.cloudflare.com/policies/privacy/"'), `${pathname}: lien Cloudflare absent`);
        assert.ok(html.includes('href="https://policies.google.com/privacy"'), `${pathname}: lien Google absent`);
        assert.ok(html.includes(`href="${localizedPath('/contact', lang)}"`), `${pathname}: lien Contact localisé absent`);
        assert.doesNotMatch(html, /Render\.com|août 2025|August 2025/i, `${pathname}: ancienne infrastructure ou date encore présente`);
      }
      for (const match of html.matchAll(/<a[^>]+href=["']([^"']+)["']/gi)) {
        if (match[1].startsWith('/') && !match[1].startsWith('//')) internalLinks.add(match[1].split(/[?#]/)[0] || '/');
      }
    }
  }

  for (const src of guideImages) {
    const response = await fetch(`${localOrigin}${src}`);
    assert.equal(response.status, 200, `${src}: capture non servie`);
    assert.match(response.headers.get('content-type') || '', /image\/webp/, `${src}: type MIME incorrect`);
  }

  for (const pathname of internalLinks) {
    const response = await fetch(`${localOrigin}${pathname}`, { redirect: 'manual' });
    assert.equal(response.status, 200, `${pathname}: lien interne cassé ou non canonique`);
  }

  const frenchHome = await (await fetch(`${localOrigin}/`)).text();
  assert.match(frenchHome, /<meta[^>]+name=["']msvalidate\.01["'][^>]+content=["']99C4C515386915FF99D97F8441DA90B8["']/i, 'balise de vérification Bing absente');

  const sitemap = await (await fetch(`${localOrigin}/sitemap.xml`)).text();
  assert.match(sitemap, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  assert.equal((sitemap.match(/<url>/g) || []).length, allPaths.length, 'nombre d’URL incorrect dans le sitemap');
  for (const pathname of allPaths) assert.ok(sitemap.includes(`<loc>${publicOrigin}${pathname}</loc>`), `${pathname}: absente du sitemap`);
  for (const lang of LANGUAGES) {
    for (const basePath of basePaths) {
      const entry = sitemap.split('<url>').find(value => value.includes(`<loc>${publicOrigin}${localizedPath(basePath, lang)}</loc>`));
      assert.ok(entry?.includes(`<lastmod>${getModifiedDate(basePath, lang)}</lastmod>`), 'date sitemap incorrecte');
    }
  }
  assert.doesNotMatch(sitemap, /\?lang=|\.html<|\/app</i, 'sitemap: URL non indexable détectée');

  const robots = await (await fetch(`${localOrigin}/robots.txt`)).text();
  for (const bot of ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended']) {
    assert.match(robots, new RegExp(`User-agent: ${bot}\\nAllow: /`), `${bot}: autorisation explicite absente`);
  }
  assert.match(robots, /Disallow: \/api\//);
  assert.match(robots, /Sitemap: https:\/\/sendlyy\.net\/sitemap\.xml/);

  const key = '5666ed15c134617ec0783b7976031d00';
  const keyResponse = await fetch(`${localOrigin}/${key}.txt`);
  assert.equal(keyResponse.status, 200, 'clé IndexNow inaccessible');
  assert.equal((await keyResponse.text()).trim(), key, 'clé IndexNow invalide');
  assert.equal((await (await fetch(`${localOrigin}/api/version`)).json()).commit, 'test-commit', 'version de déploiement non exposée');

  for (const [from, to] of [['/fr', '/'], ['/fr/aide', '/aide'], ['/landing.html', '/'], ['/privacy.html', '/privacy'], ['/transfert-photo-iphone-pc/', '/transfert-photo-iphone-pc']]) {
    const response = await fetch(`${localOrigin}${from}`, { redirect: 'manual' });
    assert.equal(response.status, 301, `${from}: redirection permanente attendue`);
    assert.equal(response.headers.get('location'), to, `${from}: destination incorrecte`);
  }

  const appResponse = await fetch(`${localOrigin}/app`);
  assert.match(appResponse.headers.get('x-robots-tag') || '', /noindex/);
  const appHtml = await appResponse.text();
  assert.match(appHtml, /homeLink\.href = lang === 'fr' \? '\/' : `\/\$\{lang\}`/, 'retour accueil localisé absent de l’application');
  assert.doesNotMatch(appHtml, /searchParams\.set\('lang'/, 'le lien et le QR code d’envoi ne doivent plus contenir ?lang=');
  assert.match(appHtml, /\/api\/room\/new\?lang=/, 'la langue du receveur doit être transmise à la session');
  for (const lang of LANGUAGES) {
    for (const key of ['senderTextPlaceholder', 'senderAddText', 'senderDeleteFile', 'senderPaused']) {
      assert.ok(I18N[lang][key], `${lang}: traduction ${key} absente`);
    }
  }
  for (const lang of LANGUAGES) {
    const localizedApp = await fetch(`${localOrigin}/app?lang=${lang}`, { redirect: 'manual' });
    assert.equal(localizedApp.status, 200, `/app?lang=${lang}: statut attendu 200`);
  }
  const room = await (await fetch(`${localOrigin}/api/room/new`)).json();
  const plainSender = await fetch(`${localOrigin}/s/${room.roomId}`);
  assert.match(plainSender.headers.get('x-robots-tag') || '', /noindex/);
  assert.doesNotMatch(await plainSender.text(), /data-room-lang/, 'session sans langue : page d’envoi non forcée');
  const arabicRoom = await (await fetch(`${localOrigin}/api/room/new?lang=ar`)).json();
  assert.ok(!arabicRoom.senderUrl.includes('lang='), 'lien d’envoi sans ?lang= attendu');
  assert.match(await (await fetch(`${localOrigin}/s/${arabicRoom.roomId}`)).text(), /<html lang="ar" dir="rtl" data-room-lang="ar">/, 'page d’envoi pas dans la langue du receveur');
  const notFound = await fetch(`${localOrigin}/page-introuvable`);
  assert.equal(notFound.status, 404);
  assert.match(notFound.headers.get('x-robots-tag') || '', /noindex/);
  console.log(`SEO OK — ${allPaths.length} URL, 9 langues, hreflang, sitemap, robots IA et IndexNow vérifiés.`);
}

run().catch(error => { console.error(error.stack || error.message); process.exitCode = 1; }).finally(() => child.kill('SIGTERM'));
