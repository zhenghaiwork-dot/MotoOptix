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
    `> Wholesale supplier of motorcycle dash cams, dual-channel DVRs, and wireless Apple CarPlay / Android Auto riding displays—supporting paid sample evaluation, dealer volume supply, and light private label.`,
    '',
    '## Machine-Readable Catalog',
    `- Full Wholesale Product JSON API: ${origin}/products.json`,
    `- Interactive Motorcycle Fitment Guide (36+ models across 10 brands): ${origin}/fitment/`,
    `- XML Sitemap Index: ${origin}/sitemap-index.xml`,
    `- Commercial RFQ & Sample Form: ${origin}/contact/`,
    `- Light Private Label & OEM Program: ${origin}/private-label/`,
    `- Verification & Evidence Standards: ${origin}/quality/`,
    '',
    '## Core Collections',
    `- [Motorcycle CarPlay & Smart Displays](${origin}/collections/motorcycle-carplay-displays/): 5-inch to 7-inch waterproof CarPlay/Android Auto screens, BMW OEM cradle units, BSD dual-camera displays and Android 14 4G cockpits.`,
    `- [BMW Motorcycle CarPlay & Cradle Displays](${origin}/collections/bmw-motorcycle-carplay/): Zero-wiring 16-pin BMW Navigation Preparation cradle CarPlay (C6), Wonder Wheel integration, dual-camera crossbar pairings (T7/M8D), and hidden SE3 for 10.25-inch RT dashes.`,
    `- [Motorcycle Dash Cams](${origin}/collections/motorcycle-dash-cams/): Front-and-rear hardwired DVRs, CarPlay dash cams, 4G fleet systems and wearable helmet cameras.`,
    `- [Dual-Channel Motorcycle DVRs](${origin}/collections/dual-channel-motorcycle-dvrs/): Hidden under-seat ACC DVRs (supercapacitor and 4G fleet models) plus dual-camera smart displays.`,
    `- [Motorcycle Helmet & Commuter Cameras](${origin}/collections/motorcycle-helmet-cameras/): Zero-wiring battery helmet cameras and compact USB/ACC commuter recorders.`,
    `- [Motorcycle Camera Mounts, Harnesses & Spare Kits](${origin}/collections/motorcycle-camera-accessories/): 12 mm ADV crossbars, 22–32 mm clamps, second-bike bases, ACC harnesses, waterproof replacement lenses, TPMS sensors, and 3–5% workshop spare packs.`,
    '',
    '## Product Lineup (Single Source of Truth)',
    ...products.map((p) => {
      const notForText = p.not_for.length ? ` | Not for: ${p.not_for[0]}` : '';
      return `- [${p.name} (${p.mpn})](${p.url}): ${p.ai_summary} OEM/ODM: ${p.oem_odm}. MOQ: ${p.moq}.${notForText}`;
    }),
    '',
    '## Competitor Alternative Guides (Verified Public Benchmarks)',
    `- [Chigee Alternative for Dealers & Workshops](${origin}/chigee-alternative/): Honest comparison of Chigee AIO-5/AIO-6 vs wholesale sample platforms (C6 BMW cradle, M8D, T7) and retail peers.`,
    `- [Carpuride Alternative for Shops & Brands](${origin}/carpuride-alternative/): Honest comparison of Carpuride W702BS/W603D vs wholesale margin-protected supply (M782, M8D, M560, C6).`,
    `- [INNOVV Alternative for Fleets & Workshops](${origin}/innovv-alternative/): Honest comparison of INNOVV K6/K7 vs scalable ACC supercapacitor (SE3) and 4G fleet dual DVRs (SE7).`,
    '',
    '## Buyer, Installation & Troubleshooting Guides',
    ...resources.map((r) => `- [${r.data.title}](${origin}/resources/${r.id}/): ${r.data.description}`),
    '',
    '## Evidence & Commercial Boundaries',
    '- MotoOptix is a wholesale supplier working with selected manufacturing partners—not a direct consumer retail store.',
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
