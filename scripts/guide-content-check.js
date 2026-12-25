// Validates seo-guides/<lang>.js files: structure, length, uniqueness and links.
// Usage: node scripts/guide-content-check.js [lang ...]
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const GUIDE_PATHS = [
  '/transfert-fichier-iphone-vers-pc', '/transfert-photo-iphone-pc', '/transfert-fichier-android-pc',
  '/alternative-airdrop-windows', '/transfert-fichier-pc-telephone', '/transfert-fichier-android-iphone',
  '/partage-texte-entre-appareils', '/depannage-connexion-webrtc', '/comparatif-localsend-pairdrop-snapdrop',
  '/transfert-video-iphone-pc'
];
const LANGUAGES = ['fr', 'en', 'es', 'de', 'pt', 'it', 'zh', 'ja', 'ar'];
const INDEXABLE = new Set(['/', ...GUIDE_PATHS, '/aide', '/a-propos', '/privacy', '/terms', '/contact']);
const CJK = new Set(['zh', 'ja']);

function localizedPath(pathname, lang) {
  if (lang === 'fr') return pathname;
  return pathname === '/' ? `/${lang}` : `/${lang}${pathname}`;
}

function bodyText(guide) {
  return [
    guide.lead,
    ...(guide.steps || []).flat(),
    ...(guide.sections || []).flatMap(section => [section.title, ...(section.paragraphs || []), ...(section.bullets || [])]),
    ...(guide.sections || []).flatMap(section => section.table ? section.table.rows.flat() : []),
    ...(guide.faq || []).flat()
  ].join(' ');
}

function measure(text, lang) {
  // CJK has no spaces: count characters and treat ~2.5 characters as one word.
  return CJK.has(lang) ? Math.round(text.replace(/\s/g, '').length / 2.5) : text.split(/\s+/).filter(Boolean).length;
}

function check(lang) {
  const file = path.join(__dirname, '..', 'seo-guides', `${lang}.js`);
  if (!fs.existsSync(file)) return console.log(`${lang}: no file yet`);
  delete require.cache[require.resolve(file)];
  const guides = require(file);
  const own = lang === 'fr' || lang === 'en' ? GUIDE_PATHS.filter(p => p !== '/transfert-photo-iphone-pc') : GUIDE_PATHS;
  for (const pathname of Object.keys(guides)) assert.ok(GUIDE_PATHS.includes(pathname), `${lang}: unknown guide path ${pathname}`);
  const seenSections = new Map();
  for (const pathname of own) {
    const guide = guides[pathname];
    const where = `${lang}${pathname}`;
    assert.ok(guide, `${where}: missing guide`);
    for (const key of ['updatedAt', 'eyebrow', 'title', 'heading', 'description', 'lead']) assert.ok(typeof guide[key] === 'string' && guide[key].trim(), `${where}: missing ${key}`);
    assert.match(guide.updatedAt, /^\d{4}-\d{2}-\d{2}$/, `${where}: bad updatedAt`);
    assert.ok(!/sendlyy\s*$/i.test(guide.title) && !guide.title.includes('|'), `${where}: title must not contain the site name suffix`);
    const descriptionLength = CJK.has(lang) ? guide.description.length * 2 : guide.description.length;
    assert.ok(descriptionLength >= 90 && descriptionLength <= 175, `${where}: description length ${guide.description.length}`);
    assert.ok(Array.isArray(guide.steps) && guide.steps.length >= 3 && guide.steps.length <= 5, `${where}: 3-5 steps expected`);
    for (const step of guide.steps) assert.ok(Array.isArray(step) && step.length === 2 && step.every(Boolean), `${where}: step must be [title, body]`);
    assert.ok(Array.isArray(guide.sections) && guide.sections.length >= 4, `${where}: at least 4 sections expected`);
    for (const section of guide.sections) {
      assert.ok(section.title && Array.isArray(section.paragraphs) && section.paragraphs.length, `${where}: section needs title and paragraphs`);
      const previous = seenSections.get(section.title);
      assert.ok(!previous, `${where}: section title "${section.title}" already used in ${previous}`);
      seenSections.set(section.title, pathname);
      for (const link of section.links || []) {
        if (/^https?:/.test(link.href)) continue;
        const base = lang === 'fr' ? link.href : link.href.replace(new RegExp(`^/${lang}(?=/|$)`), '') || '/';
        assert.ok(INDEXABLE.has(base) && link.href === localizedPath(base, lang), `${where}: link ${link.href} must be a localized indexable path`);
      }
    }
    if (pathname === '/comparatif-localsend-pairdrop-snapdrop') {
      const tables = guide.sections.filter(section => section.table).map(section => section.table);
      assert.equal(tables.length, 1, `${where}: exactly one comparison table expected`);
      const [table] = tables;
      assert.ok(table.caption && table.head.length === 5 && table.head.slice(1).join() === 'Sendlyy,LocalSend,PairDrop,Snapdrop', `${where}: table head must be [criterion, Sendlyy, LocalSend, PairDrop, Snapdrop]`);
      assert.ok(table.rows.length >= 6, `${where}: at least 6 table rows expected`);
      for (const row of table.rows) assert.ok(row.length === 5 && row.every(cell => typeof cell === 'string' && cell.trim()), `${where}: each row needs a label and 4 cells`);
    }
    assert.ok(Array.isArray(guide.faq) && guide.faq.length >= 4, `${where}: at least 4 FAQ entries expected`);
    for (const item of guide.faq) assert.ok(Array.isArray(item) && item.length === 2 && item.every(Boolean), `${where}: FAQ entry must be [question, answer]`);
    const words = measure(bodyText(guide), lang);
    assert.ok(words >= 550, `${where}: body too short (${words} words, 550 minimum)`);
    console.log(`${where}: ${words} words, ${guide.sections.length} sections, ${guide.faq.length} FAQ`);
  }
}

const requested = process.argv.slice(2);
for (const lang of requested.length ? requested : LANGUAGES) check(lang);
console.log('Guide content OK');
