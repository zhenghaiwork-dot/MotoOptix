import { execSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { loadEnv } from 'vite';

const mode = process.env.NODE_ENV === 'development' ? 'development' : 'production';
const env = loadEnv(mode, process.cwd(), '');
const siteUrl = process.env.SITE_URL || env.SITE_URL || 'https://example.com';

// Build a single-pass Git commit mtime map (~30ms) so unchanged pages keep stable <lastmod>
function buildGitLastmodMap() {
  const map = new Map();
  let latestCommit = new Date().toISOString();
  try {
    const out = execSync('git log --name-only --format=COMMIT:%cI -n 200', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      maxBuffer: 4 * 1024 * 1024,
    });
    let currentDate = latestCommit;
    let firstCommit = true;
    for (const rawLine of out.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('COMMIT:')) {
        currentDate = new Date(line.slice(7)).toISOString();
        if (firstCommit) {
          latestCommit = currentDate;
          firstCommit = false;
        }
      } else if (!map.has(line)) {
        map.set(line, currentDate);
      }
    }
  } catch {
    // Fallback when built outside a git checkout
  }
  return { map, latestCommit };
}

const { map: gitDates, latestCommit } = buildGitLastmodMap();

function fileLastmod(relPath) {
  if (gitDates.has(relPath)) return gitDates.get(relPath);
  if (existsSync(relPath)) return statSync(relPath).mtime.toISOString();
  return null;
}

function newestDate(paths) {
  let best = null;
  for (const p of paths) {
    const d = fileLastmod(p);
    if (d && (!best || d > best)) best = d;
  }
  return best || latestCommit;
}

function resolveRouteLastmod(pageUrl) {
  let pathname;
  try {
    pathname = new URL(pageUrl).pathname;
  } catch {
    pathname = pageUrl;
  }
  const clean = pathname.replace(/^\/|\/$/g, '');
  if (!clean) return newestDate(['src/pages/index.astro', 'src/data/site.ts']);
  if (clean.startsWith('products/')) {
    const slug = clean.slice('products/'.length);
    return newestDate([`src/content/products/${slug}.mdx`, `src/content/products/${slug}.md`, 'src/pages/products/[id].astro']);
  }
  if (clean.startsWith('resources/')) {
    const slug = clean.slice('resources/'.length);
    return newestDate([`src/content/resources/${slug}.md`, `src/content/resources/${slug}.mdx`, 'src/pages/resources/[id].astro']);
  }
  if (clean.startsWith('collections/')) {
    const slug = clean.slice('collections/'.length);
    return newestDate([`src/pages/collections/${slug}.astro`]);
  }
  if (clean.startsWith('solutions/')) return newestDate(['src/pages/solutions/[id].astro', 'src/data/site.ts', 'src/data/hero-backdrops.ts']);
  if (clean.startsWith('applications/')) return newestDate(['src/pages/applications/[id].astro', 'src/data/site.ts', 'src/data/buying-path-details.ts']);
  if (clean.startsWith('requirements/')) return newestDate(['src/pages/requirements/[id].astro', 'src/data/site.ts', 'src/data/buying-path-details.ts']);
  if (clean.startsWith('support/')) return newestDate(['src/pages/support/[id].astro', 'src/data/site.ts', 'src/data/buying-path-details.ts']);
  if (clean.startsWith('compare/')) return newestDate(['src/pages/compare/[id].astro', 'src/data/site.ts']);
  if (clean.endsWith('-alternative')) return newestDate([`src/pages/${clean}.astro`, 'src/data/alternatives.ts', 'src/components/AlternativePage.astro']);
  if (clean === 'fitment') return newestDate(['src/pages/fitment.astro', 'src/data/fitment.ts']);
  return newestDate([`src/pages/${clean}.astro`]);
}

export default defineConfig({
  site: siteUrl,
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/inquiry-success/') && !page.includes('/form-error/'),
      serialize: (item) => ({
        ...item,
        lastmod: resolveRouteLastmod(item.url),
      }),
    }),
  ],
  output: 'static',
});
