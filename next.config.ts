import type { NextConfig } from 'next';

import { legacyRedirects } from './src/config/redirects';

/**
 * Next.js configuration.
 *
 * `cacheComponents` + `partialPrefetching` come from create-next-app and are
 * the Next 16 defaults. The site's content is file-based and compiled in, so
 * nearly every route prerenders; `use cache` is only needed where a route
 * reads something at request time (docs/ARCHITECTURE.md).
 *
 * `typedRoutes` is deliberately OFF until Phase 4 — see docs/DECISIONS.md.
 * Navigation entries legitimately point at routes that are not built yet and
 * are served by the Coming Soon catch-all, which statically typed links would
 * reject.
 */
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async redirects() {
    return legacyRedirects;
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
