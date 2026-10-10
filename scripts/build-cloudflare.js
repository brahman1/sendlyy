const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { SITE_ORIGIN, SEO_PAGES, LANGUAGES, LANGUAGE_LOCALES, localizedPath, getIndexableBasePaths, getModifiedDate, renderSeoPage, renderHomePage, renderNotFound } = require('../seo-pages');

const root = path.join(__dirname, '..');
const source = path.join(root, 'public');
const output = path.join(root, 'dist');

fs.rmSync(output, { recursive: true, force: true });
fs.cpSync(source, output, { recursive: true });

function write(relativePath, content) {
  const destination = path.join(output, relativePath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, content);
}

write('index.html', fs.readFileSync(path.join(source, 'landing.html'), 'utf8'));
write('404.html', renderNotFound());

for (const lang of LANGUAGES.filter(language => language !== 'fr')) {
  write(path.join(lang, 'index.html'), renderHomePage(lang));
}

for (const page of SEO_PAGES.values()) {
  for (const lang of LANGUAGES) {
    const route = localizedPath(page.path, lang).replace(/^\//, '');
    write(path.join(route, 'index.html'), renderSeoPage(page, lang));
  }
}

const basePaths = getIndexableBasePaths();
const sitemapEntries = LANGUAGES.flatMap(lang => basePaths.map(pagePath => {
  const alternates = LANGUAGES.map(alternateLang => `    <xhtml:link rel="alternate" hreflang="${LANGUAGE_LOCALES[alternateLang]}" href="${SITE_ORIGIN}${localizedPath(pagePath, alternateLang)}"/>`).join('\n');
  return `  <url>\n    <loc>${SITE_ORIGIN}${localizedPath(pagePath, lang)}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${localizedPath(pagePath, 'fr')}"/>\n    <lastmod>${getModifiedDate(pagePath, lang)}</lastmod>\n  </url>`;
})).join('\n');

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapEntries}\n</urlset>\n`);
write('robots.txt', `User-agent: OAI-SearchBot\nAllow: /\nDisallow: /api/\n\nUser-agent: ChatGPT-User\nAllow: /\nDisallow: /api/\n\nUser-agent: Claude-SearchBot\nAllow: /\nDisallow: /api/\n\nUser-agent: Claude-User\nAllow: /\nDisallow: /api/\n\nUser-agent: PerplexityBot\nAllow: /\nDisallow: /api/\n\nUser-agent: Google-Extended\nAllow: /\nDisallow: /api/\n\nUser-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);

let commit = process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA || null;
if (!commit) {
  try { commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(); } catch {}
}
write('version.json', JSON.stringify({ commit, platform: 'cloudflare-workers' }));

console.log(`Cloudflare build ready: ${basePaths.length * LANGUAGES.length} indexable URLs, ${SEO_PAGES.size * LANGUAGES.length + LANGUAGES.length} HTML pages.`);
