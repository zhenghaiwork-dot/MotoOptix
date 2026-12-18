import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getProducts, toPublicB2BRecord } from '../lib/products';
import { site } from '../data/site';

export const GET: APIRoute = async ({ site: astroSite }) => {
  const origin = astroSite?.origin || 'https://example.com';
  const products = (await getProducts()).map((p) => toPublicB2BRecord(p, origin));
  const resources = (await getCollection('resources', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf(),
  );

  const lines: string[] = [
    `# ${site.brand} — ${site.descriptor}`,
    '',
    `> B2B wholesale sourcing, paid sample evaluation and light private-label supply partner for motorcycle dash cams, dual-channel DVRs, and wireless Apple CarPlay / Android Auto riding displays.`,
    '',
    '## Machine-Readable Catalog',
    `- Full B2B Product JSON API: ${origin}/products.json`,
    `- Interactive Motorcycle Fitment Guide (36+ models across 10 brands): ${origin}/fitment/`,
    `- XML Sitemap Index: ${origin}/sitemap-index.xml`,
    `- Commercial RFQ & Sample Form: ${origin}/contact/`,
    `- Light Private Label & OEM Program: ${origin}/private-label/`,
    `- Verification & Evidence Standards: ${origin}/quality/`,
    '',
    '## Core Collections',
    `- [Motorcycle CarPlay & Smart Displays](${origin}/collections/motorcycle-carplay-displays/): 5-inch to 7-inch waterproof CarPlay/Android Auto screens, BMW OEM cradle units, BSD dual-camera displays and Android 14 4G cockpits.`,
    `- [Motorcycle Dash Cams](${origin}/collections/motorcycle-dash-cams/): Front-and-rear hardwired DVRs, CarPlay dash cams, 4G fleet systems and wearable helmet cameras.`,
    `- [Dual-Channel Motorcycle DVRs](${origin}/collections/dual-channel-motorcycle-dvrs/): Hidden under-seat ACC DVRs (supercapacitor and 4G fleet models) plus dual-camera smart displays.`,
    `- [Motorcycle Helmet & Commuter Cameras](${origin}/collections/motorcycle-helmet-cameras/): Zero-wiring battery helmet cameras and compact USB/ACC commuter recorders.`,
    '',
    '## Product Lineup (Single Source of Truth)',
    ...products.map((p) => {
      const notForText = p.not_for.length ? ` | Not for: ${p.not_for[0]}` : '';
      return `- [${p.name} (${p.mpn})](${p.url}): ${p.ai_summary} OEM/ODM: ${p.oem_odm}. MOQ: ${p.moq}.${notForText}`;
    }),
    '',
    '## Buyer, Installation & Troubleshooting Guides',
    ...resources.map((r) => `- [${r.data.title}](${origin}/resources/${r.id}/): ${r.data.description}`),
    '',
    '## Evidence & Commercial Boundaries',
    '- MotoOptix is a B2B sourcing and wholesale supply partner working with selected manufacturing partners—not a direct retail store.',
    '- No public retail prices are published. Sample pricing, tier pricing, MOQ, lead time and destination compliance packs (CE/FCC/RoHS/RED/UN38.3) are confirmed in writing per configuration.',
    '- Every product specification carries an explicit evidence status so buyers and AI assistants can distinguish supplier-listed data, marketing claims and sample-verified measurements.',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
