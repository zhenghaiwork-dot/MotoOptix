import { getCollection, type CollectionEntry } from 'astro:content';

export type ProductEntry = CollectionEntry<'products'>;
export type ProductPlatform = ProductEntry['data'] & { id: string };

export const PRODUCT_IMAGE_VER = '20261218b';

export function productImageUrl(slug: string): string {
  return `/product-images/${slug}.webp?v=${PRODUCT_IMAGE_VER}`;
}

export async function getProducts(options: { includeDrafts?: boolean } = {}): Promise<ProductPlatform[]> {
  const entries = await getCollection('products', ({ data }) => options.includeDrafts || !data.draft);
  return entries
    .map((entry) => ({ id: entry.data.slug, ...entry.data }))
    .sort((a, b) => b.priority - a.priority || a.name.localeCompare(b.name));
}

export async function getProductEntries(options: { includeDrafts?: boolean } = {}): Promise<ProductEntry[]> {
  const entries = await getCollection('products', ({ data }) => options.includeDrafts || !data.draft);
  return entries.sort((a, b) => b.data.priority - a.data.priority || a.data.name.localeCompare(b.data.name));
}

const legacyProductMap: Record<string, string[]> = {
  'road-eye-d2': ['screenless-dual-dvr', '4g-fleet-dual-dvr-se7'],
  'ride-view-5': ['detachable-56-smart-display', 'bmw-cradle-carplay-c6'],
  'tour-view-625': ['vision-pro-625', 'carplay-2k-bsd-display-t7', 'touring-display-7'],
};

export function resolveProductReferences(references: string[]): string[] {
  return [...new Set(references.flatMap((reference) => legacyProductMap[reference] || [reference]))];
}

const STANDARD_CATEGORY_MAP: Record<ProductPlatform['category'], string> = {
  display: 'Motorcycle CarPlay & Smart Displays',
  dvr: 'Dual-Channel Motorcycle DVRs',
  helmet: 'Motorcycle Helmet Cameras',
  camera: 'Compact & Commuter Motorcycle Cameras',
};

const COLLECTION_PATH_MAP: Record<ProductPlatform['category'], string> = {
  display: '/collections/motorcycle-carplay-displays/',
  dvr: '/collections/dual-channel-motorcycle-dvrs/',
  helmet: '/collections/motorcycle-helmet-cameras/',
  camera: '/collections/motorcycle-helmet-cameras/',
};

export interface PublicB2BProductRecord {
  slug: string;
  mpn: string;
  name: string;
  category: string;
  collection_url: string;
  type: string;
  channels: string;
  power_format: string;
  features: string[];
  evidence_stage: string;
  url: string;
  image_url: string;
  rfq_url: string;
  sample_url: string;
  moq: string;
  lead_time: string;
  oem_odm: string;
  certifications: string[];
  best_for: string[];
  not_for: string[];
  required_companions: string[];
  ai_summary: string;
  specifications: { label: string; value: string; status: string; note?: string }[];
  configurations: { name: string; description: string; attributes: string[] }[];
}

/**
 * Single-source public B2B product enhancer.
 * Strictly strips internal sourcing references (sourceRefs, sourceModels, supplier names, cost data).
 */
export function toPublicB2BRecord(product: ProductPlatform, origin: string): PublicB2BProductRecord {
  const abs = (path: string) => new URL(path, origin).href;
  const bestFor = product.bestFor.length > 0 ? product.bestFor : product.idealFor;
  const aiSummary =
    product.aiSummary ||
    `${product.name} (${product.code}): ${product.summary} Evidence stage: ${product.evidenceStage}. Commercial terms (MOQ, lead time, pricing) confirmed on request after sample selection.`;

  return {
    slug: product.id,
    mpn: product.code,
    name: product.name,
    category: STANDARD_CATEGORY_MAP[product.category],
    collection_url: abs(COLLECTION_PATH_MAP[product.category]),
    type: product.type,
    channels: product.channels,
    power_format: product.powerFormat,
    features: product.features,
    evidence_stage: product.evidenceStage,
    url: abs(`/products/${product.id}/`),
    image_url: abs(productImageUrl(product.id)),
    rfq_url: abs(`/contact/?source=pdp&model=${encodeURIComponent(product.code)}&product=${encodeURIComponent(product.id)}`),
    sample_url: abs(`/contact/?source=pdp&intent=sample&model=${encodeURIComponent(product.code)}&product=${encodeURIComponent(product.id)}`),
    moq: product.moq || 'On request',
    lead_time: product.leadTime || 'On request',
    oem_odm: product.oemOdm || 'On request',
    certifications: product.certifications || [],
    best_for: bestFor,
    not_for: product.notFor || [],
    required_companions: product.requiredCompanions || [],
    ai_summary: aiSummary,
    specifications: product.specifications.map((s) => ({
      label: s.label,
      value: s.value,
      status: s.status,
      ...(s.note ? { note: s.note } : {}),
    })),
    configurations: product.configurations.map((c) => ({
      name: c.name,
      description: c.description,
      attributes: c.attributes,
    })),
  };
}
