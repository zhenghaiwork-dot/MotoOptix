import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const SITE = (process.env.SITE_URL || 'https://motooptix.com').replace(/\/$/, '');
const HOST = new URL(SITE).host;
const KEY = readFileSync('public/motooptix-indexnow-key.txt', 'utf8').trim();
const KEY_LOCATION = `${SITE}/motooptix-indexnow-key.txt`;

function getAllSitemapUrls() {
  const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function getChangedUrls() {
  if (process.argv.includes('--all')) return getAllSitemapUrls();
  const changedFiles = execSync('git diff --name-only HEAD~1 HEAD', { encoding: 'utf8' })
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  const urls = new Set();
  for (const f of changedFiles) {
    if (f.startsWith('src/content/products/')) {
      const slug = f.replace(/^src\/content\/products\/|\.(mdx|md)$/g, '');
      urls.add(`${SITE}/products/${slug}/`);
      urls.add(`${SITE}/products/`);
    } else if (f.startsWith('src/content/resources/')) {
      const slug = f.replace(/^src\/content\/resources\/|\.(mdx|md)$/g, '');
      urls.add(`${SITE}/resources/${slug}/`);
      urls.add(`${SITE}/resources/`);
    } else if (f.startsWith('src/pages/collections/')) {
      const slug = f.replace(/^src\/pages\/collections\/|\.astro$/g, '');
      urls.add(`${SITE}/collections/${slug}/`);
    } else if (f.startsWith('src/pages/') && f.endsWith('.astro') && !f.includes('[')) {
      const slug = f.replace(/^src\/pages\/|\.astro$/g, '');
      urls.add(slug === 'index' ? `${SITE}/` : `${SITE}/${slug}/`);
    } else if (f === 'src/data/fitment.ts') {
      urls.add(`${SITE}/fitment/`);
    } else if (f === 'src/data/alternatives.ts') {
      urls.add(`${SITE}/chigee-alternative/`);
      urls.add(`${SITE}/carpuride-alternative/`);
      urls.add(`${SITE}/innovv-alternative/`);
    }
  }
  return [...urls];
}

const urlList = getChangedUrls();
if (!urlList.length) {
  console.log('IndexNow: no public route changes detected in HEAD~1..HEAD (pass --all to push full sitemap).');
  process.exit(0);
}

if (process.argv.includes('--dry-run')) {
  console.log(`IndexNow dry-run (${urlList.length} URLs):`, urlList);
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
});
console.log(`IndexNow submitted ${urlList.length} URL(s) -> HTTP ${res.status}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
