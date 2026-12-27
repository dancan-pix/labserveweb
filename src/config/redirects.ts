/**
 * Addresses from labsciinc.com and labserve.consulting, sent to the page that
 * replaced them. The table with reasons is docs/website-migration/
 * legacy-url-mapping.md.
 */
const moved: Record<string, string> = {
  // labsciinc.com
  '/contactus': '/contact-us',
  '/helpdesk': '/contact-us',
  '/operational-qualification': '/services/qualification',
  '/insights': '/resources',
  '/blog': '/resources',
  '/blog/compliance-4/iso-17025-5-hidden-pitfalls-and-how-to-dodge-them-1':
    '/resources/iso-17025-5-hidden-pitfalls',
  '/blog/:path*': '/resources',

  // labserve.consulting
  '/about': '/about-us',
  '/ais': '/services/plans',
  '/laboratory-instrumentation-compliance-services': '/services/compliance',
  '/elevate-your-labs-performance-with-expert-support': '/services',
  '/laboratory-instrument-services-blog': '/resources',
  '/power-quality-ups': '/services/power-quality',
  '/training-service-agreement': '/services/consulting',
  // Retired article, so its old address leads to the article list.
  '/having-troubles-keeping-it-real-with-your-twitter-followers': '/resources',
  '/legal': '/policies/legal',
  '/privacy-policy': '/policies/privacy',
  '/professional-privacy-policy': '/policies/privacy',
  '/wpautoterms/professional-privacy-policy': '/policies/privacy',
  '/terms-and-conditions': '/policies/terms',
  '/wpautoterms/terms-and-conditions': '/policies/terms',
};

/** On labserve.consulting each article sat at the root of the site. */
const articleSlugs = [
  'a-vapor-volume-calculator-saves-time-and-capital',
  'agilent-gc-troubleshooting-guide',
  'can-you-send-back-a-brand-new-laboratory-instrument',
  'does-your-laboratory-instrument-have-gas',
  'every-laboratory-can-be-improved-but-wont-be',
  'good-chemist-vs-bad-chemist-which-one-are-you',
  'is-your-laboratory-recession-proof',
  'laboratory-consultation-services',
  'laboratory-growth-and-maintaining-older-analytical-equipment',
  'laboratory-instrument-contract-consideration',
  'laboratory-power-quality-and-its-affect-on-analytical-equipment',
  'laboratory-process-automation',
  'refurbished-laboratory-instruments',
  'simple-gas-chromatograph-troubleshooting-procedure',
  'top-laboratory-sustainability-trends-for-2023',
  'troubleshooting-a-flame-ionization-detector-fid',
  'troubleshooting-a-vacuum-degasser-liquid-chromatography',
  'unlocking-flexibility-and-value-of-analytical-instrument-services-ais',
  'why-does-agilent-try-to-sell-me-2-filaments',
  'why-does-your-service-person-double-check-your-work',
];

export const legacyRedirects = [
  ...Object.entries(moved).map(([source, destination]) => ({
    source,
    destination,
    permanent: true,
  })),
  ...articleSlugs.map(slug => ({
    source: '/' + slug,
    destination: '/resources/' + slug,
    permanent: true,
  })),
];
