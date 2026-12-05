# Phase 1 Architecture Notes

## Redirects

- **Source of truth:** `content/redirects-data.ts` (config-safe; no path aliases / Zod)
- **App validation:** `content/redirects.ts` parses the same rules with Zod for in-app use
- **Runtime wiring:** `next.config.ts` imports `toNextConfigRedirects()` from `redirects-data` — do not maintain a second list in the config file.
- **Category/tag maps:** `content/link-rewrites.ts` feeds both HTML rewriting and redirect generation.
- **Catch-alls:** `/category/:path*` and `/tag/:path*` fall back to `/topics/gas-fees` after specific mappings.

## 410 Gone

- Empty cleanup slugs live in `content/gone.ts`.
- `proxy.ts` returns HTTP **410** with `noindex` for those paths (Next.js 16 Proxy convention).
- Gone/cleanup posts are excluded from `indexablePosts`, sitemap, blog, search docs, and `generateStaticParams`.

## Content HTML rewriting

`content/posts.ts` rewrites migrated anchors to:

1. Map `/category/*`, `/tag/*`, and legacy pages to curated hubs.
2. Point media to `old.gasfees.org`.
3. Mark Trezor affiliate anchors with `rel="sponsored nofollow noopener"` and `data-affiliate`.

## Affiliate disclosure

- Config: `content/affiliates.ts`
- UI: `components/affiliate/*`
- Page: `/affiliate-disclosure`
- Article pages show inline disclosure when affiliate markup is present.
- Clicks tracked via `AffiliateClickTracker` → GA4 `affiliate_click`.

## Analytics

Env vars (see `.env.example`):

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`

Events (`lib/analytics/events.ts`):

- `affiliate_click`
- `calculator_use`
- `tracker_interaction`
- `search_submit`
- `cta_click`

No new npm dependencies were added for analytics (uses `next/script` + `gtag`).

## Aptos calculator metadata

Server `page.tsx` owns metadata/canonical/OG/JSON-LD; interactive UI lives in `aptos-calculator.tsx`.
