# GasFees.org Developer Handoff

Last updated: 2026-04-25

## Purpose

GasFees.org is a search-first gas fee education and tools site rebuilt from WordPress into a modern Next.js App Router application. The site combines migrated editorial content, blockchain/topic landing pages, a multichain EVM gas tracker, lightweight calculators, search, SEO metadata, structured data, and a content pipeline for expanding chain coverage.

Production: `https://gasfees.org`

Repository: `malcogg/gasfeesorg`

---

## Current Tech Stack

- **Framework:** Next.js `16.2.4` App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 via `@tailwindcss/postcss`
- **Runtime UI:** React `19.2.4`
- **Data fetching:** TanStack Query for the live gas tracker
- **Icons:** Lucide React
- **Validation:** Zod content schemas
- **Search index:** Pagefind generated after build
- **Deployment:** Vercel
- **Source content:** WordPress REST import JSON plus local typed content

Useful scripts:

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run wp:import
npm run wp:validate
npm run content:chain-drafts
```

---

## App Routes

### Core Pages

- `/` - search-first homepage with hero search, topic chips, tools, featured guides, and blockchain links.
- `/search` - search results page backed by local content documents.
- `/blog` - blog index for all public posts.
- `/[slug]` - dynamic article template for migrated and newly generated articles.
- `/topics` - topic index.
- `/topics/[slug]` - topic landing page.
- `/blockchains` - blockchain index.
- `/blockchains/[slug]` - blockchain detail page with fee model, FAQ schema, and related guides.
- `/tools` - tool index.
- `/tools/aptos-gas-fee-calculator` - existing Aptos calculator.
- `/charts` - multichain EVM gas fee tracker.
- `/glossary`, `/about`, `/editorial-policy`, `/privacy-policy`, `/terms-of-service` - trust/legal/static pages.

### API Routes

- `/api/gas/evm` - server-side gas fee endpoint that fetches Etherscan API V2 gas oracle data for supported chains and returns normalized quotes to the tracker UI.

### Metadata Routes

- `/sitemap.xml` - generated from static routes, posts, topics, blockchains, and tools.
- `/robots.txt` - allows main site crawling and points to the sitemap.

---

## Main Feature Areas

## 1. Search-First Homepage

The homepage is deliberately minimal and Google-inspired:

- Large centered search bar.
- Short value proposition.
- Topic chips for common searches.
- Tool cards.
- Featured guides.
- Blockchain model links.

Important files:

- `app/page.tsx`
- `components/search-box.tsx`
- `components/content-card.tsx`
- `components/announcement-banner.tsx`

Current banner:

- A top announcement says the site was redesigned and legacy media is being polished.

---

## 2. Migrated WordPress Content

The WordPress import pipeline writes raw migration data into `docs/migration/import/`. The live site reads imported posts from:

- `docs/migration/import/wordpress-posts.json`
- `docs/migration/import/wordpress-categories.json`
- `docs/migration/import/wordpress-tags.json`

Then `content/posts.ts` converts those records into typed `Post` objects.

Current behavior:

- Internal WordPress links are rewritten to local paths.
- Legacy `wp-content` media URLs were unreliable, so inline imported images are replaced with branded placeholders.
- Article cards and hero images use `ContentImage`, which falls back to a branded placeholder.
- Imported WordPress HTML is rendered via the article page template.

Important files:

- `content/posts.ts`
- `components/content-image.tsx`
- `app/[slug]/page.tsx`
- `app/globals.css`
- `scripts/wordpress/import.mjs`
- `scripts/wordpress/validate.mjs`

---

## 3. New Published Chain Posts

New chain posts are now generated from a local registry and included in the public post collection ahead of imported posts.

Important files:

- `content/blockchain-content-registry.json`
- `content/chain-posts.ts`
- `content/posts.ts`
- `scripts/content/generate-chain-drafts.mjs`
- `docs/content-drafts/`

Currently published new posts include:

- `what-are-linea-gas-fees`
- `what-are-zksync-era-gas-fees`
- `what-are-mantle-gas-fees`
- `what-are-blast-gas-fees`
- `what-are-berachain-gas-fees`
- `what-are-sonic-gas-fees`
- `what-are-unichain-gas-fees`
- `what-are-world-chain-gas-fees`
- `what-are-opbnb-gas-fees`

Draft workflow:

1. Update `content/blockchain-content-registry.json`.
2. Run `npm run content:chain-drafts`.
3. Review `docs/content-drafts/blockchain-coverage-report.json`.
4. Edit drafts in `docs/content-drafts/blockchains/`.
5. Promote approved drafts into public content.

Current limitation:

- The generated posts are useful starter pages but should be improved with more chain-specific facts, screenshots, examples, and better internal links over time.

---

## 4. Blockchain Landing Pages

Blockchain pages are typed records in `content/blockchains.ts`.

Current major blockchain pages include:

- Ethereum
- Aptos
- Base
- Arbitrum
- Solana
- Polygon
- Linea
- zkSync Era
- Mantle
- Blast
- Berachain
- Sonic
- Unichain
- World Chain
- opBNB
- BNB Smart Chain

Important files:

- `content/blockchains.ts`
- `app/blockchains/page.tsx`
- `app/blockchains/[slug]/page.tsx`
- `lib/content/index.ts`

The dynamic blockchain page renders:

- Chain type.
- Fee model.
- Summary.
- FAQ schema.
- Related guides from `featuredSlugs` and post tags/categories.

---

## 5. Multichain Gas Fees Tracker

The tracker lives at `/charts`.

It is a dark, CoinMarketCap-style table with:

- Chain name and explorer link.
- Native token.
- Safe/low gas price.
- Average/proposed gas price.
- Fast gas price.
- Base fee when available.
- Gas used ratio.
- Last updated time.
- Estimated simple transfer cost in USD.
- Sortable table columns.
- Search/filter by chain.
- Popular-only toggle.
- Light/dark toggle.
- Refresh button.
- Auto-refresh via TanStack Query.
- Loading skeletons.
- Error handling.
- Quick gas cost estimator for transfer, token transfer, approval, swap, and complex DeFi presets.

Important files:

- `app/charts/page.tsx`
- `components/gas-tracker/gas-fees-table.tsx`
- `hooks/use-evm-gas-fees.ts`
- `app/api/gas/evm/route.ts`
- `lib/gas/chains.ts`
- `lib/gas/etherscan.ts`
- `lib/gas/types.ts`
- `app/providers.tsx`

Data source:

- Etherscan API V2 gas oracle.
- CoinGecko simple price API for native token USD estimates.

Environment variable:

- `ETHERSCAN_API_KEY` is configured in Vercel production.
- The key is intentionally not committed.

Current Etherscan limitation:

- With the current API access, gas oracle data works for a smaller supported set, not every configured EVM chain.
- `lib/gas/chains.ts` includes additional major chains with `gasOracleAvailable: false` so future paid/API-supported coverage can be enabled quickly.

---

## 6. SEO and Structured Data

Current SEO surfaces:

- Central metadata helper in `lib/seo/metadata.ts`.
- JSON-LD helpers in `lib/seo/schema.ts`.
- Article schema on post pages.
- Breadcrumb schema on article and blockchain pages.
- FAQ schema on blockchain pages.
- WebSite and Organization schema on the homepage.
- Generated sitemap.
- Generated robots.
- Redirects and old-domain noindex header behavior in `next.config.ts`.

Important files:

- `lib/seo/metadata.ts`
- `lib/seo/schema.ts`
- `components/json-ld.tsx`
- `app/sitemap.ts`
- `app/robots.ts`
- `next.config.ts`

Recommended SEO upgrades:

- Add richer `BlogPosting` schema with stable image handling after media migration.
- Add `CollectionPage` and `ItemList` schema for `/blog`, `/topics`, `/blockchains`, and `/charts`.
- Add `WebApplication` or `SoftwareApplication` schema for tools and trackers.
- Add an SEO audit script for duplicate titles/descriptions, thin pages, canonical mismatches, and noindex candidates.
- Expand redirect coverage from imported WordPress URL reports.
- Add Search Console verification and monitor indexed pages/404s after publishing batches.

---

## 7. Search

Current search is local and content-driven.

Relevant files:

- `app/search/page.tsx`
- `app/search/search-client.tsx`
- `components/search-box.tsx`
- `lib/content/index.ts`

Search documents include:

- Posts
- Topics
- Blockchains
- Tools

Pagefind is generated in `postbuild`, but current UI also has a simple search document path. A future dev should decide whether to fully integrate Pagefind client search or keep the existing local approach.

---

## 8. Design System

The site uses a warm editorial theme plus dark tracker UI.

Global tokens live in `app/globals.css`:

- `--background`
- `--foreground`
- `--muted`
- `--line`
- `--surface`
- `--surface-alt`
- `--accent`
- `--accent-strong`
- `--accent-soft`

Reusable components:

- `Header`
- `Footer`
- `AnnouncementBanner`
- `SearchBox`
- `ContentCard`
- `ContentImage`
- `PageShell`
- `SectionHeader`
- `JsonLd`
- `GasFeesTable`

---

## Deployment Notes

Production is on Vercel and aliased to:

- `https://gasfees.org`
- `https://www.gasfees.org`

Important Vercel project settings:

- Framework preset must be **Next.js**.
- Build command: `npm run build`.
- Install command: `npm install`.
- Output directory: Next.js default.

The project previously returned Vercel 404s when the framework preset was `Other` and Vercel served `public/` instead of the Next app. Do not change it back.

---

## Known Constraints

- Legacy WordPress media on `old.gasfees.org` is unreliable, so placeholders are used.
- Some generated content is structurally correct but still needs editorial enrichment.
- Etherscan free/API access does not expose gas oracle data for every major EVM chain.
- Several blockchain pages exist before deep custom content has been written for them.
- The content pipeline creates review drafts and registry-driven posts, but there is not yet a full CMS/editor UI.
- There are no dedicated automated tests yet; quality checks currently rely on `lint`, `typecheck`, `build`, and route spot checks.

---

## Required Upgrade Roadmap

The following items should be treated as required product and engineering scope for the next major upgrade, not optional polish.

### Phase 1: Unified Blockchain Registry

Problem: chain metadata is currently split across `content/blockchain-content-registry.json`, `content/blockchains.ts`, and `lib/gas/chains.ts`. This creates drift risk across routes, tracker data, content coverage, draft generation, and internal links.

Requirement:

- Create one canonical registry, preferably `content/blockchain-registry.ts` or `data/blockchain-registry.ts`.
- Use it to power blockchain landing pages, gas tracker chain configuration, content coverage reports, draft generation inputs, internal linking suggestions, logo mappings, route generation, and validation rules.
- Generate dependent artifacts from the registry rather than hand-maintaining overlapping chain definitions.

Acceptance criteria:

- A new chain can be added in one registry record and appear consistently in tracker config, blockchain pages, coverage reports, draft generation, and internal link suggestions.
- Build-time validation fails or warns clearly if duplicate slugs, missing required metadata, missing route targets, or invalid related-chain references exist.
- `content/blockchains.ts`, `lib/gas/chains.ts`, and draft tooling no longer compete as separate sources of truth.

### Phase 2: Data Reliability and Gas Infrastructure

Requirement:

- Add a server-side cache layer for gas API responses.
- Use Next.js server-side caching and revalidation patterns appropriate for Vercel.
- Cache by chain and endpoint type with clear TTLs.
- Avoid over-caching broken upstream responses.
- Include stale/error handling so users can see if data is fresh, stale, or unavailable.

Acceptance criteria:

- Gas responses include `fresh`, `stale`, or `unavailable` state.
- Each quote includes provider, fetched timestamp, cache timestamp, TTL, confidence, and error reason when relevant.
- Upstream errors do not become durable cache hits.
- The tracker remains useful if one chain or one provider fails.

### Phase 3: Provider Fallback Strategy

Requirement:

- Do not rely only on Etherscan-style APIs.
- Add fallback providers for gas data, including direct JSON-RPC support using methods such as `eth_feeHistory` where available.
- Build a provider priority/fallback layer per chain.
- Normalize upstream responses into one internal fee model.
- Record source provider, freshness timestamp, and confidence/availability state for each response.

Acceptance criteria:

- Each chain defines a provider priority list in the registry.
- Etherscan failures can fall back to direct JSON-RPC where configured.
- All providers normalize into the same internal fee model used by UI, calculators, and future charts.
- UI shows source and freshness clearly without exposing provider secrets.

### Phase 4: Content and Registry Validation

Requirement:

Add a validation step that checks:

- Chain registry slugs match route slugs.
- Chain registry entries match tracker config.
- Internal links point to valid routes.
- Topic and blockchain pages do not link to missing pages.
- Generated content references only valid chain slugs.
- Coverage report includes chain pages, blog coverage, missing logos, and missing metadata.

Acceptance criteria:

- `npm run build` or a required prebuild script reports explicit validation errors/warnings.
- Missing internal links and invalid chain references are caught before deploy.
- Coverage reports are stable artifacts developers can review.

### Phase 5: Analytics Instrumentation

Requirement:

Track product and content usage events across the site with a typed event schema.

Minimum events:

- `search_submitted`
- `search_result_clicked`
- `homepage_quick_link_clicked`
- `chain_clicked`
- `tracker_refreshed`
- `calculator_used`
- `calculator_result_displayed`
- `article_cta_clicked`
- `related_link_clicked`
- `gas_state_shown`

Standard event properties:

- `chainSlug`
- `source`
- `query`
- `provider`
- `status`
- `pageType`

Acceptance criteria:

- Events are defined in one typed analytics module.
- UI code does not use ad hoc event names.
- Analytics calls degrade safely if the analytics provider is absent.
- Tracker stale/unavailable states emit structured events.

### Phase 6: Homepage and UI Upgrades

Requirement:

- Improve mobile table UX with stacked cards on small screens or a sticky first column where table comparison must remain visible.
- Add real chain logos for supported networks.
- Add a compact ticker-style gas fee strip on the homepage.
- Add clear status badges for `cheap`, `moderate`, `expensive`, `stale`, and `unavailable`.
- Plan better chart visualizations once historical gas data exists, including chain comparisons and trend charts.

Acceptance criteria:

- `/charts` is readable on mobile without horizontal-scroll frustration.
- Homepage shows a compact gas snapshot strip with graceful stale/unavailable fallback.
- Status colors and labels are consistent across tracker table, homepage strip, calculators, and future chain pages.

### Phase 7: Historical Data and Product Expansion

Requirement:

- Add chain-specific tracker pages under `/charts/<chain>`.
- Add historical storage for gas snapshots.
- Add comparison pages such as `Base vs Arbitrum Gas Fees`, `Ethereum L2 Gas Fees Compared`, and `Cheapest EVM Chains`.
- Add a full EVM gas calculator at `/tools/evm-gas-calculator`.
- Add transaction presets: transfer, token approval, swap, bridge, NFT mint, contract deploy.

Acceptance criteria:

- Historical charts are backed by stored data, not client-only snapshots.
- Calculator outputs share the same normalized gas data model as the tracker.
- Comparison pages have structured metadata, internal links, and useful fallback content when live data is unavailable.

### Phase 8: SEO and Content Quality

Requirement:

- Add schema per page type: `CollectionPage`, `ItemList`, `SoftwareApplication`, `Dataset`, and `FAQPage` only where visible content supports it.
- Enrich the 9 newly published chain posts with unique examples, screenshots, and source links.
- Add content QA scoring for thin sections, duplicate paragraphs, missing internal links, and unsupported claims.
- Add author/editor metadata and stronger E-E-A-T blocks.
- Add redirect audit coverage for old WordPress categories, tags, and renamed pages.

Acceptance criteria:

- New/generated posts have chain-specific sections and do not read as duplicated templates.
- Structured data validates for representative article, collection, tracker, and tool pages.
- Sitemap and canonical URLs are validated before deploy.

---

## Recommended Next Step

The highest-leverage next upgrade is Phase 1: make the unified blockchain registry the single source of truth. After that, implement cache + provider fallback because data reliability is the core product layer. Then layer in analytics and UI upgrades once the data and registry foundations are stable.

Before implementation, review the current repo and identify where chain metadata, tracker configuration, content coverage, and internal linking logic are duplicated. Then propose a refactor that makes the blockchain registry the single source of truth and generate a phased migration plan for that refactor before touching production routes.
