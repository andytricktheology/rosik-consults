/// <reference types="@cloudflare/workers-types" />
/**
 * Cloudflare Worker entry point (Workers project + static assets).
 *
 * Deployed by `npx wrangler deploy` using wrangler.jsonc, which points the
 * static `dist/` build at this script. Every request goes through this fetch
 * handler:
 *
 *   1. Legacy WordPress URLs  → 301 redirects (mirrors public/_redirects)
 *   2. POST /api/refer-a-debt → form handler (src/shared/refer-a-debt.ts → Resend)
 *   3. Everything else        → static assets (the Astro build in dist/)
 *
 * Security headers and per-path cache rules are applied here (a Workers
 * project does NOT interpret the Pages-style _headers file).
 */
import { handleReferADebt, type ReferADebtEnv } from './shared/refer-a-debt';

interface Env extends ReferADebtEnv {
  ASSETS: Fetcher;
}

/** Legacy WordPress route → new URL (trailing slash is normalized out). */
const LEGACY_REDIRECTS: Record<string, string> = {
  '/home': '/',
  '/hr-and-management-consulting': '/services/hr-and-management-consulting/',
  '/services/corporate-training': '/services/corporate-training-2/',
};

/** Per-path cache rules (mirrors public/_headers). */
const CACHE_RULES: [prefix: string, value: string][] = [
  ['/images/', 'public, max-age=31536000, immutable'],
  ['/docs/', 'public, max-age=604800'],
  ['/_astro/', 'public, max-age=31536000, immutable'],
];

/** Site-wide security headers (mirrors public/_headers). */
const SECURITY_HEADERS: Record<string, string> = {
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    /* 1. Legacy WordPress routes → permanent redirect */
    const normalized =
      url.pathname.length > 1 && url.pathname.endsWith('/')
        ? url.pathname.slice(0, -1)
        : url.pathname;
    const redirectTarget = LEGACY_REDIRECTS[normalized];
    if (redirectTarget) {
      return Response.redirect(url.origin + redirectTarget, 301);
    }

    /* 2. Refer-a-Debt form endpoint */
    if (url.pathname === '/api/refer-a-debt') {
      if (request.method === 'POST') {
        return handleReferADebt(request, env);
      }
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'POST' },
      });
    }

    /* 3. Static site */
    const response = await env.ASSETS.fetch(request);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      response.headers.set(name, value);
    }
    const cacheRule = CACHE_RULES.find(([prefix]) => url.pathname.startsWith(prefix));
    if (cacheRule) {
      response.headers.set('Cache-Control', cacheRule[1]);
    }
    return response;
  },
};
