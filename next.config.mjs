import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Hardening headers. NOTE: `output: 'export'` produces plain static files, and
// GitHub Pages can't send custom headers — so these apply to `next dev` /
// `next start` and must be mirrored at the host (see public/_headers for
// Cloudflare Pages / Netlify) to protect production.
export const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
];

const isExport = process.env.NODE_ENV === 'production';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // app/global-not-found.tsx: with one root layout per language there is no shared
  // layout for a regular not-found.tsx to render in.
  experimental: { globalNotFound: true },
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: __dirname,
  // Next always ships polyfills for features every browser has had since March 2022
  // (Safari 15.4, the last to get them), whatever browserslist says. The layout
  // already needs that version for its `svh` units, so leave them out.
  webpack: (config) => {
    config.resolve.alias[path.join(__dirname, 'node_modules/next/dist/build/polyfills/polyfill-module')] = false;
    return config;
  },
  // `headers()` is unsupported with a static export (Next warns on build), so
  // it's only registered for the dev server.
  ...(!isExport && {
    async headers() {
      return [{ source: '/:path*', headers: securityHeaders }];
    },
  }),
};

export default nextConfig;
