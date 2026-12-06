# Master brief reconciliation (one page)

**Date:** 2026-12-05  
**Against:** Master brief (blog transformation) + repo on `main` @ `60943ab`  
**Mode:** Report only — **no build** until you approve Phase B1 / next gated step.

---

## Already exists (aligned)

| Area | Status |
| --- | --- |
| Next.js App Router + Tailwind v4 + Vercel | Yes |
| ~114 WP posts + 9 generated chain guides; root `/[slug]` | Yes |
| `/blog`, 5 topics, 16 blockchain hubs, `/tools`, `/charts`, trust + `/methodology` + `/affiliate-disclosure` | Yes |
| Redesign tokens in `app/redesign.css`; `NEXT_PUBLIC_REDESIGN` | Yes (prod currently redesign on) |
| GTM `GTM-M2NF8SMJ`; GSC + Bing verified; sitemap ~154 | Yes |
| `AffiliateLink` + click tracker + disclosure page | Yes |
| Mid-article Trezor banner + canonical `offer_id=399&aff_id=9823` on all Trezor clicks | Yes (`60943ab`) |
| Sidebar Trezor unit | Yes |
| Content / tracking / schema audits | `CONTENT-AUDIT.md`, `TRACKING-AUDIT.md`, `SCHEMA-AUDIT.md` |
| Batch-1 outlines | `docs/content-outlines-batch-1.md` |
| 410 for five empty slugs; decisions on which to revive | `content/gone.ts` + `docs/content-decisions-2026-12-05.md` |
| Category/tag link rewrites + redirects | Phase 1 done (0 remaining `/category` after rewrite) |
| Protected-page baselines recorded | In content-decisions doc |

---

## Conflicts / corrections to the brief’s “current state”

| Brief claim | Repo reality |
| --- | --- |
| “Pending: RPC / L2 data trust (Step A)” | **Partially shipped** on `main` (`c770e02`): RPC fallback, USD fee bands, shared timestamp, formatters, methodology. **Not shipped:** durable history storage (Upstash proposal only), visitor-facing LiveFee embed, production RPC keys confirmation. |
| “0 posts embed live fee data” | Still true |
| Quick answer + share row | **Not on `main`** (WIP was stashed on `feat/quick-answer-share-row`). Brief B1 still to build. |
| `config/affiliates.ts` | Path is **`content/affiliates.ts`** |
| “No fake author personas” | Articles still attribute **“Mr. GasMan”** in content + Article JSON-LD — conflicts with B1/B3 author rule until you supply a real identity |
| Redesign “preview only” | Production HTML currently `data-redesign="true"` — flag is **on** in prod; brief wants gated approval (already live) |
| Microsoft Clarity “not yet” | Correct — blocked pending privacy/consent |
| `/category/*` cleanup | Rewrites done; redirects remain as backstop |

---

## Missing (brief phases)

| Phase | Missing |
| --- | --- |
| **B1** | Extended post schema (quickAnswer, lastReviewed, sources, faq, liveFee, status…); Quick answer box; share row (X/Telegram/Reddit/LinkedIn + copy); TOC; reading time; trust/sources/author boxes; related-by-frontmatter; OG image pipeline; `CHANGELOG-CONTENT.md` |
| **B2** | Featured/filter blog IA; `/authors/[slug]`; `/feed.xml`; sitemap `lastModified` from real `dateUpdated` only; internal-link map (propose) |
| **B3 Step 1** | **Done** (audits on `main`). GTM container JSON export still needed from you for tag-level inventory |
| **B3 Step 2** | Schema `@id` graph, App Router page_view, event normalization, robots AI policy, IndexNow, Clarity — **await approval** |
| **B4** | `<LiveFee />` — wait for Step A history + your written OK |
| **B5** | Copy for batch 1 — outlines only; no article HTML edits yet |
| **B6** | CI quality gate, stale report, corrections policy, editorial calendar, weekly SEO script |
| **B7** | Contextual CTAs beyond current mid-banner/sidebar — per-placement approval |
| **B8** | Alert/newsletter UI “coming soon” only; Resend packet not written yet |
| Cross-cutting | No MDX/CMS; no `CHANGELOG-CONTENT.md`; media still placeholder / `old.gasfees.org` 403 |

---

## Open decisions (you)

1. Real **author/editor** identity (replaces Mr. GasMan)  
2. Bing Pages + Backlinks exports; GSC after more history  
3. **AI crawlers:** allow search bots; training bots yes/no  
4. Approve remaining **Step A** (history storage + RPC keys) before LiveFee  
5. Affiliate programs beyond Trezor  
6. Newsletter provider  
7. Mid-banner creative default (`goals` vs `security`)  
8. Whether production redesign flag staying **on** is intentional  

---

## Recommended gate order (unchanged)

1. You approve this reconciliation + B1 design proposal  
2. B1 build (branch + preview)  
3. B3 Step 2 (small PRs) after you pick AI crawler + schema priorities  
4. Step A remainder → B4 LiveFee  
5. B5 content batches  
6. B2 / B6 / B7 / B8 as approved  

**Phase B3 Step 1 audits:** already on `main` — paste/review `TRACKING-AUDIT.md` + `SCHEMA-AUDIT.md`.  
**Phase B1 design proposal:** `docs/PHASE-B1-ARTICLE-TEMPLATE-PROPOSAL.md` (next file).
