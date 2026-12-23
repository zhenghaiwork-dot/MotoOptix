export interface HeroBackdrop {
  src: string;
  position: string;
}

const DEFAULT_BACKDROP: HeroBackdrop = {
  src: '/editorial/motorcycle-carplay-cockpit-daylight-touring.webp',
  position: 'center 45%',
};

/**
 * Curated daylight photography backdrops for the 21 .solution-hero detail pages.
 * Each image is topic-matched and intentionally differs from any lower BuyingPathDeepDive
 * inline visual on the same page so imagery never repeats within a single view.
 */
export const solutionHeroBackdrops: Record<string, HeroBackdrop> = {
  // Solutions (3)
  distributors: {
    src: '/editorial/private-label-packaging-studio-flatlay.webp',
    position: 'center 48%',
  },
  installers: {
    src: '/editorial/motorcycle-workshop-acc-wiring-bench.webp',
    position: 'center 56%',
  },
  fleets: {
    src: '/editorial/urban-commuter-scooter-city-daylight.webp',
    position: 'center 46%',
  },

  // Applications (4)
  'delivery-courier-motorcycle-camera': {
    src: '/editorial/urban-commuter-scooter-city-daylight.webp',
    position: 'center 46%',
  },
  'touring-adventure-motorcycle-display': {
    src: '/editorial/bmw-gs-oem-cradle-cockpit-daylight.webp',
    position: 'center 48%',
  },
  'motorcycle-installer-program': {
    src: '/editorial/b2b-sample-kit-unboxing-studio.webp',
    position: 'center 52%',
  },
  'scooter-urban-commuter-camera': {
    src: '/editorial/dual-channel-motorcycle-dvr-rain-road.webp',
    position: 'center 46%',
  },

  // Requirements (5)
  'waterproof-motorcycle-camera-system': {
    src: '/editorial/dual-channel-motorcycle-dvr-rain-road.webp',
    position: 'center 46%',
  },
  'acc-hardwired-motorcycle-camera-kit': {
    src: '/editorial/b2b-sample-kit-unboxing-studio.webp',
    position: 'center 52%',
  },
  'motorcycle-screen-sunlight-readability': {
    src: '/editorial/motorcycle-carplay-cockpit-daylight-touring.webp',
    position: 'center 44%',
  },
  'motorcycle-dash-cam-vibration-resistance': {
    src: '/editorial/cruiser-handlebars-carplay-sunvisor-daylight.webp',
    position: 'center 48%',
  },
  'motorcycle-camera-storage-and-footage-retrieval': {
    src: '/editorial/motorcycle-hardware-quality-inspection-lab.webp',
    position: 'center 50%',
  },

  // Support (5)
  'request-spec-sheet-and-sample': {
    src: '/editorial/b2b-sample-kit-unboxing-studio.webp',
    position: 'center 52%',
  },
  'installation-and-after-sales-planning': {
    src: '/editorial/motorcycle-workshop-acc-wiring-bench.webp',
    position: 'center 56%',
  },
  'compliance-document-verification': {
    src: '/editorial/motorcycle-hardware-quality-inspection-lab.webp',
    position: 'center 50%',
  },
  'private-label-artwork-and-boot-logo': {
    src: '/editorial/motorcycle-display-comparison-cockpit-lineup.webp',
    position: 'center 48%',
  },
  'spare-parts-and-replacement-planning': {
    src: '/editorial/b2b-sample-kit-unboxing-studio.webp',
    position: 'center 52%',
  },

  // Compare (4)
  'motorcycle-dvr-vs-smart-display': {
    src: '/editorial/motorcycle-display-comparison-cockpit-lineup.webp',
    position: 'center 48%',
  },
  '5-inch-vs-6-25-inch-motorcycle-display': {
    src: '/editorial/motorcycle-carplay-cockpit-daylight-touring.webp',
    position: 'center 46%',
  },
  'hardwired-dvr-vs-action-camera-for-dealers': {
    src: '/editorial/dual-channel-motorcycle-dvr-rain-road.webp',
    position: 'center 46%',
  },
  'motorcycle-dash-cam-installers-vs-fleets': {
    src: '/editorial/motorcycle-workshop-acc-wiring-bench.webp',
    position: 'center 56%',
  },
};

export function getHeroBackdrop(id: string): HeroBackdrop {
  return solutionHeroBackdrops[id] ?? DEFAULT_BACKDROP;
}

export function editorialSrcSet(src: string): string | undefined {
  if (!src.startsWith('/editorial/') || !src.endsWith('.webp')) return undefined;
  const stem = src.slice(0, -5);
  return `${stem}-640.webp 640w, ${stem}-960.webp 960w, ${src} 1536w`;
}
