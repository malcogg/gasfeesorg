# GasFees.org Phase 0 Audit

**Date:** 2026-12-05  
**Scope:** Repo map, URL/route inventory, SEO risks, Core Web Vitals, secrets  
**Status:** Phase 0 complete. **Phase 1 implemented** on branch `phase-1-seo-foundation` (see `docs/phase-1-architecture.md`).

---

## Executive summary

The Next.js App Router rebuild is structurally sound for SEO (canonical helper, sitemap, robots, Article/Breadcrumb/FAQ JSON-LD helpers, root-slug preservation). The highest risks are **indexable empty/thin migrated pages**, **hundreds of unbroken WordPress `/category/*` internal links**, **incomplete legacy page 301s**, **templated near-duplicate chain articles**, and **existing Trezor affiliate URLs without a disclosure/affiliate system**. Analytics, Search Console verification, OG images, and event tracking are absent. No hardcoded API secrets were found; Etherscan is correctly env-gated.

---

## 1. Repository map

### Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js `16.2.4` App Router |
| UI | React `19.2.4`, Tailwind CSS v4 |
| Validation | Zod (`lib/content/schemas.ts`) |
| Live data | TanStack Query + `/api/gas/evm` |
| Search | In-memory docs on `/search` + Pagefind postbuild index |
| Deploy | Vercel (`.vercel/project.json` present) |
| Domain | `https://gasfees.org` (`lib/site.ts`) |

### Routing (`app/`)

| Route | Purpose |
| --- | --- |
| `/` | Search-first homepage |
| `/search` | Client search over content documents |
| `/blog` | Full post index |
| `/[slug]` | Articles (WordPress import + generated chain posts) |
| `/topics`, `/topics/[slug]` | Topic hubs (5) |
| `/blockchains`, `/blockchains/[slug]` | Blockchain hubs (16) |
| `/tools`, `/tools/aptos-gas-fee-calculator` | Tool index + Aptos calculator |
| `/charts` | Multichain EVM gas tracker |
| `/glossary`, `/about`, `/editorial-policy`, `/privacy-policy`, `/terms-of-service` | Trust/static |
| `/api/gas/evm` | Dynamic gas oracle API |
| `/sitemap.xml`, `/robots.txt` | Metadata routes |

### Content source (not MDX/CMS/DB)

- **Primary posts:** `docs/migration/import/wordpress-posts.json` → transformed in `content/posts.ts`
- **Generated chain posts:** `content/blockchain-content-registry.json` → `content/chain-posts.ts` (template HTML)
- **Hubs/tools/redirects:** typed TS modules under `content/`
- **Drafts (not live):** `docs/content-drafts/blockchains/*.md`
- No MDX pipeline, headless CMS, or database

### Data fetching & caching

| Surface | Behavior |
| --- | --- |
| Editorial pages | Static content from imports; `generateStaticParams` for posts/topics/chains |
| `/api/gas/evm` | `force-dynamic`; requires `ETHERSCAN_API_KEY`; response `s-maxage=15, stale-while-revalidate=30` |
| Etherscan fetches | Batched (4) with ~1.1s delay; `revalidate: 15` |
| CoinGecko prices | Public API; `revalidate: 60` |
| Tracker UI | Client poll every 30s via React Query |

### Env vars in use

| Variable | Where | Notes |
| --- | --- | --- |
| `ETHERSCAN_API_KEY` | `app/api/gas/evm/route.ts` | Required for tracker; 500 if missing |
| `WORDPRESS_API_BASE` | `scripts/wordpress/shared.mjs` | Import only |
| `WORDPRESS_IMPORT_DIR` | `scripts/wordpress/shared.mjs` | Import only |

**Not present:** GA4 / GTM / Search Console verification env vars. No `.env*` files in repo (correctly gitignored).

### Deployment config

- `next.config.ts`: 5 permanent redirects + `X-Robots-Tag: noindex, nofollow` for host `old.gasfees.org`
- README: Vercel default Next.js build (`npm run build`), production `https://gasfees.org`
- `content/redirects.ts` documents the same 5 redirects but is **not** imported by `next.config.ts` (manual duplication)

---

## 2. URL & route inventory

### Approximate indexable surface

| Type | Count | Notes |
| --- | --- | --- |
| Static pages | 13 | Home, search, blog, indexes, tools, charts, glossary, trust pages |
| Articles | ~123 | 114 WordPress + 9 generated `what-are-*-gas-fees` |
| Topic hubs | 5 | |
| Blockchain hubs | 16 | |
| Tools in sitemap | 2 | Aptos calculator + `/charts` |
| **Sitemap estimate** | **~159 URLs** | `app/sitemap.ts` |

### Active 301s (only 5)

1. `/aptos-gas-fees-calculator-advanced/` → `/tools/aptos-gas-fee-calculator`
2. `/gas-fees-chart/` → `/charts`
3. `/category/gas-fees/` → `/topics/gas-fees`
4. `/category/ethereum/` → `/topics/ethereum-gas`
5. `/tag/blockchain/` → `/blockchains`

`docs/migration/import/redirect-candidates.json` is mostly trailing-slash self-maps (126/127). It is **not** a complete legacy redirect plan.

### Cleanup status of imported posts

| Status | Count | Behavior today |
| --- | --- | --- |
| `preserve` | 92 | Fully public |
| `consolidate` | 17 | Fully public (thin/overlap) |
| `cleanup` | 5 | **Still public, in sitemap, on `/blog`** |
| `noindex` | 0 | Schema exists; unused in live data |

**Empty-body cleanup slugs still live:**

- `/how-gas-fees-affect-your-crypto-investments`
- `/real-time-gas-fee-trackers-do-you-need-one`
- `/simple-strategies-for-predicting-gas-fee-spikes`
- `/comparing-gas-fees-ethereum-vs-binance-smart-chain` *(also featured from BNB hub)*
- `/why-gas-fees-matter-a-beginners-guide`

---

## 3. SEO findings (prioritized)

### P0 — Fix before / during Phase 1

| ID | Finding | Impact |
| --- | --- | --- |
| **S1** | Empty `cleanup` posts are indexable (routes + sitemap + blog cards) | Soft-404 / thin-content risk; wastes crawl budget |
| **S2** | Aptos calculator page is a full `"use client"` page with **no** `metadata` export; inherits root layout title/description/**canonical = homepage** | Critical tool URL can compete with `/` and look wrong in SERPs |
| **S3** | ~556 in-content links to `/category/*` (after absolute→relative rewrite). Only 3 category redirects exist | Mass 404s from high-authority articles; equity leakage |
| **S4** | Legacy WP **pages** without 301s: `/about-us/`, `/ethereum-blockchain/`, `/newhome/`, `/new-home/`, `/subscribe/`, `/gasfees-org/`, `/contributors/`, `/what-are-crypto-gas-fees/`, `/books-…/` | Ranking equity and bookmark breakage |
| **S5** | ~236 live `affil.trezor.io` links in HTML; **no** site-wide affiliate disclosure page; no `rel="sponsored"` enforcement in a shared component | Trust / FTC / Google affiliate-link risk before Phase 2 even starts |
| **S6** | Nine generated chain posts use the same template structure/excerpts (~near-duplicates); blockchain hubs are also thin (summary + card grid) | Duplicate/thin clustering for “{chain} gas fees” queries |
| **S7** | `cleanupStatus` never drives `robots: noindex` or sitemap exclusion | Classification is documentation-only |
| **S8** | No GA4 / Search Console verification via env | Cannot measure Phase 1–4 impact |

### P1 — High priority (Phase 1–2)

| ID | Finding | Impact |
| --- | --- | --- |
| **S9** | Open Graph / Twitter cards have **no images** (`lib/seo/metadata.ts`) | Weak social/chat previews |
| **S10** | Article JSON-LD has no `image`; placeholders replace WP media; hero often CSS placeholder | Incomplete Article rich-result eligibility |
| **S11** | FAQ JSON-LD on topic/blockchain hubs answers with 1–2 sentence hub copy (not visible Q&A blocks) | Thin/misleading FAQ markup risk |
| **S12** | WP `related: []` always empty → article “Related reading” falls back to blog only | Weak internal linking graph |
| **S13** | Dual URLs: `/blockchains/{chain}` vs `/what-are-{chain}-gas-fees` without clear canonical strategy | Keyword cannibalization |
| **S14** | Missing generated article for BNB hub feature: no `/what-are-bnb-smart-chain-gas-fees`; hub features empty cleanup slug | Broken featured CTA path |
| **S15** | Root layout sets `alternates.canonical` to homepage; fine if every child overrides — **Aptos does not** (see S2) | Layout footgun |
| **S16** | Sitemap uses `lastModified: new Date()` for static/hub routes; includes thin/empty posts at priority 0.4–0.8 | Noisy freshness signals |
| **S17** | `robots.ts` disallows `/docs/` and `/api/` — fine; does not mention `old.gasfees.org` (handled via header — OK) | Confirm www → apex (or reverse) at DNS/Vercel |
| **S18** | `content/redirects.ts` not the runtime source of truth | Redirect drift risk |

### P2 — Medium (Phase 3–4)

| ID | Finding | Impact |
| --- | --- | --- |
| **S19** | Thin WP posts (&lt;600 words): 22 including commercial intents (`how-do-i-buy-pulsechain`, Acala price prediction) still `consolidate` not `noindex` | Trust dilution for affiliate pivot |
| **S20** | Orphan-ish posts: many chain explainers not featured on hubs; little inbound from other posts | Discovery depends on `/blog` + search |
| **S21** | Legal/about/editorial copy still migration placeholders | Credibility gap for monetization |
| **S22** | No MDX/frontmatter workflow; quality gate is informal docs only | Phase 4 not started |
| **S23** | No SoftwareApplication / WebApplication schema for tools; no Dataset for tracker | Missed tool SERP clarity |
| **S24** | Internal links to `/gas-fees-chart` and `/about-us` still appear in body HTML | Should 301 (partially covered for chart URL only when hit as that path) |

### What is already good

- Root post slugs preserved (`/[slug]`) — correct migration pattern
- Central `buildMetadata()` with per-page canonicals on most templates
- Article + Breadcrumb JSON-LD on posts; WebSite SearchAction + Organization on home
- `old.gasfees.org` noindex header strategy documented and implemented
- Media URLs rewritten toward `old.gasfees.org/wp-content/` (keeps apex clean)
- Scripts stripped from imported HTML

---

## 4. Core Web Vitals risks

| Risk | Detail | Likely metric |
| --- | --- | --- |
| **Global React Query provider** | `app/providers.tsx` wraps **all** pages | Unnecessary JS on content pages (INP/TBT) |
| **Client islands on content** | `ContentImage` is `"use client"` on every article | Extra hydration on guides |
| **Tracker page weight** | Lucide icons + sortable table + 30s polling | Acceptable on `/charts`; keep off guides |
| **Aptos calculator** | Entire route is client | Fine for interactivity; split server shell for metadata |
| **Placeholder heroes** | Priority placeholder instead of optimized image | LCP unpredictable; CLS when real media returns |
| **Remote `<img>`** | Not `next/image`; no size hints | LCP/CLS when WP media works |
| **Geist via `next/font`** | Generally good | Low risk |
| **Pagefind** | Loaded for search UX; postbuild may skip (`\|\| echo`) | Search quality variable; not CWV-critical |
| **Homepage SearchBox** | Client component only | Acceptable |
| **API cold path** | Etherscan batches + delays can make first tracker paint slow | LCP/INP on `/charts` when key missing or rate-limited |

**Verdict:** Content pages are mostly server-rendered HTML (good), but global client providers + client image component + missing real media are the main CWV threats. Avoid adding heavy client JS to guides in later phases.

---

## 5. Secrets & sensitive data

| Check | Result |
| --- | --- |
| Hardcoded Etherscan / API keys | **None found** |
| Hardcoded GA/GTM IDs | **None** |
| `.env` committed | **No** |
| Affiliate IDs in HTML | Public Trezor `aff_id=9823` appears widely — not a secret, but should move to affiliate config |
| `.vercel/project.json` | Contains Vercel `projectId` / `orgId` (project identifiers; still should stay out of public forks if possible) |

---

## 6. Affiliate / monetization baseline (pre–Phase 2)

- Existing monetization is **ad-hoc Trezor affiliate URLs** embedded in WordPress HTML.
- No `/affiliate-disclosure` page; footer only has a generic “informational only” disclaimer.
- No `<AffiliateLink>` component; no click events.
- Terms/privacy pages mention reviewing affiliate disclosures but are stub copy.
- **Do not invent ratings/pricing** — current codebase does not, which is good.

---

## 7. Tools & product gaps (context for Phase 3)

| Tool | Status | Gap |
| --- | --- | --- |
| Aptos calculator | Live | Metadata bug (S2); educational model only |
| Multichain tracker | Live | Many chains flagged `gasOracleAvailable: false`; USD cost for simple transfer only; no share/embed/best-time views |
| Charts IA | `/charts` | Name says “charts” but UI is a live table |

---

## 8. Recommended Phase 1 order (proposal only — no work yet)

1. **Indexing hygiene:** noindex or 301 empty `cleanup` posts; exclude from sitemap/blog; fix BNB featured slug.
2. **Redirect centralization:** make `content/redirects.ts` (or a single redirects module) the source for `next.config`; add WP page + high-traffic `/category/*` → topic/blockchain mappings.
3. **Metadata fixes:** server shell + metadata for Aptos tool; default OG image; optional twitter image; strip layout homepage canonical footgun.
4. **GSC + GA4** via env (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, etc.).
5. **Structured data pass:** keep Article/Breadcrumb; add tool schema; restrict FAQ to real visible Q&A; omit placeholder images from Article.
6. **Event scaffolding:** outbound affiliate clicks, calculator submit, tracker sort/filter/refresh, search query submit (no heavy tag managers required).
7. **Affiliate disclosure page** early (even before full Phase 2 components) because Trezor links already ship.

---

## 9. Explicit non-actions this audit did not take

- No commits, branches, dependency installs, or production config changes
- No live crawl of production SERPs/Search Console (no access assumed)
- No mass content rewrites
- Did not delete or noindex pages in code

---

## 10. Approval gate

**Phase 0 complete.** Please review this report and confirm:

1. Proceed to **Phase 1 — Foundation** as scoped in your brief?
2. Any redirects or noindex decisions you want to pre-approve (especially empty cleanup posts and `/about-us` → `/about`)?
3. Preferred analytics stack confirmation: **GA4 + Search Console only**, or also Vercel Analytics later?

I will not start Phase 1 until you approve.
