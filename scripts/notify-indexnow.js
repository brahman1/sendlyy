const { SITE_ORIGIN, getIndexablePaths } = require('../seo-pages');

const key = '5666ed15c134617ec0783b7976031d00';
const urlList = getIndexablePaths().map(pathname => `${SITE_ORIGIN}${pathname}`);
const payload = {
  host: new URL(SITE_ORIGIN).host,
  key,
  keyLocation: `${SITE_ORIGIN}/${key}.txt`,
  urlList
};

if (process.argv.includes('--dry-run')) {
  console.log(JSON.stringify({ ...payload, count: urlList.length }, null, 2));
  process.exit(0);
}

fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})
  .then(async response => {
    const body = await response.text();
    if (![200, 202].includes(response.status)) throw new Error(`IndexNow ${response.status}: ${body}`);
    console.log(`IndexNow: ${urlList.length} URL envoyées (${response.status}).`);
  })
  .catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
