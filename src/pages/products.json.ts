import type { APIRoute } from 'astro';
import { getProducts, toPublicB2BRecord } from '../lib/products';
import { site } from '../data/site';

export const GET: APIRoute = async ({ site: astroSite }) => {
  const origin = astroSite?.origin || 'https://example.com';
  const products = await getProducts();

  const payload = {
    brand: site.brand,
    descriptor: site.descriptor,
    website: `${origin}/`,
    catalog_url: `${origin}/products/`,
    llms_txt: `${origin}/llms.txt`,
    contact_url: `${origin}/contact/`,
    inquiry_email: site.email,
    business_model: 'Wholesale supply, paid sample evaluation, and light private-label fulfillment for motorcycle dealers, workshops, fleets, and regional brands.',
    evidence_policy: 'Specifications are tagged by evidence status (supplier-listed, marketing-claim, conflicting, sample-verified, document-verified). Pricing, MOQ and lead time are confirmed per configuration at quotation.',
    collections: [
      { name: 'Motorcycle CarPlay & Smart Displays', url: `${origin}/collections/motorcycle-carplay-displays/` },
      { name: 'BMW Motorcycle CarPlay & Cradle Displays', url: `${origin}/collections/bmw-motorcycle-carplay/` },
      { name: 'Motorcycle Dash Cams', url: `${origin}/collections/motorcycle-dash-cams/` },
      { name: 'Dual-Channel Motorcycle DVRs', url: `${origin}/collections/dual-channel-motorcycle-dvrs/` },
      { name: 'Motorcycle Helmet & Commuter Cameras', url: `${origin}/collections/motorcycle-helmet-cameras/` },
      { name: 'Motorcycle Camera Mounts, Harnesses & Spare Kits', url: `${origin}/collections/motorcycle-camera-accessories/` },
    ],
    product_count: products.length,
    products: products.map((product) => toPublicB2BRecord(product, origin)),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
