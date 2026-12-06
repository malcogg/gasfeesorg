# GasFees.org Redesign Proposal (Step 0)

**Status:** Approved 2026-12-05 — building behind `NEXT_PUBLIC_REDESIGN`  
**Branch:** `redesign/skin-v1`  
**Constraint:** Skin change for existing pages. No URL, H1/H2, copy, canonical, JSON-LD, or internal-link changes on current public pages.

### Approved decisions

1. Homepage: keep H1 + intro verbatim; LiveGasWidget below; both visible above the fold on mobile; reserved height (CLS ~0).
2. Estimated swap/bridge USD allowed with “Estimated” labels, documented gas-unit config, `/methodology` link, “updated Xs ago”, sensible rounding, “Unavailable” when live data missing (never stale).
3. web3icons OK — license each asset in DESIGN.md / `public/chains/LICENSE.md`; generic fallback; self-host only.
4. Preview-only until written approval to flip production flag.
5. `/blog` + post URLs untouched; `/guides` is curated noindex landing; future guides at `/guides/[slug]`; no cannibalization of `/blog` or topic hubs.

---

## 1. Design principles

1. **Numbers first.** Live fees, USD costs, and timestamps are the visual hierarchy. Marketing chrome stays secondary.
2. **Trust over flash.** Dark, dense, calm. One accent system (violet + cyan), no neon stacks, no fake social proof.
3. **Data that earns its space.** Every chart/widget must answer a transaction question (send, swap, wait, compare).
4. **Skin ≠ structure.** Existing routes keep the same document outline and SEO signals. Redesign wraps presentation.
5. **Server by default.** Content HTML stays SSR. Interactive gas UI is lazy client islands only.
6. **Honest monetization.** Affiliate CTAs always pair with disclosure; no invented ratings, reviews, or prices.
7. **Accessible by construction.** WCAG AA in dark and light; keyboard-complete; `prefers-reduced-motion` honored.
8. **Flagged rollout.** Old look remains production default until `NEXT_PUBLIC_REDESIGN=true` and crawl diffs pass.

---

## 2. Design tokens

### Color (CSS variables)

| Token | Dark (default) | Light | Role |
| --- | --- | --- | --- |
| `--bg` | `#0B0E14` | `#F5F7FB` | Page background |
| `--surface` | `#121723` | `#FFFFFF` | Cards / panels |
| `--raised` | `#182033` | `#EEF1F7` | Elevated / hover |
| `--border` | `#1E2636` | `#D7DDE8` | 1px borders |
| `--text` | `#E6EAF2` | `#0F172A` | Primary text |
| `--muted` | `#8B95A7` | `#5B6578` | Secondary text |
| `--accent` | `#7C5CFF` | `#6B4EFF` | Primary CTA / links |
| `--accent-cyan` | `#22D3EE` | `#0891B2` | Live / data highlight |
| `--gas-low` | `#22C55E` | `#16A34A` | Cheap fees |
| `--gas-med` | `#F59E0B` | `#D97706` | Moderate fees |
| `--gas-high` | `#EF4444` | `#DC2626` | Expensive fees |
| `--glow` | `radial-gradient(ellipse at 50% -20%, rgba(124,92,255,0.22), transparent 55%)` | softer violet | Hero only |

Theme: **dark-first** + `ThemeToggle`. On first visit, respect `prefers-color-scheme`; persist choice in `localStorage` (`gf-theme`).

### Typography (`next/font`)

| Role | Font | Notes |
| --- | --- | --- |
| UI / body | **Inter** | `--font-sans` |
| Numbers / code | **JetBrains Mono** | `tabular-nums`, gas figures, timestamps |
| Display headlines | Inter **Semibold/Bold** | Tracking tight (`-0.03em` to `-0.05em`); no third display family |

Replace Geist Sans/Mono only when the redesign flag is on (avoid dual-font payload for legacy skin).

### Spacing, radius, elevation

- **Spacing scale:** 8px base (`4 / 8 / 16 / 24 / 32 / 48 / 64`)
- **Radius:** 12px controls, 16px cards/panels
- **Borders:** 1px `--border`
- **Glass cards:** `background: color-mix(in oklab, var(--surface) 88%, transparent)` + `backdrop-filter: blur(10px)` — used sparingly (header, ticker, floating widgets)
- **Motion:** ≤200ms fades/slides; pulse on live dot only. `@media (prefers-reduced-motion: reduce)` → no pulse, no transitions >0ms except opacity fades ≤100ms

---

## 3. Icon & logo licensing (no scraping)

| Asset | Source | License | Usage |
| --- | --- | --- | --- |
| UI icons | [Lucide](https://lucide.dev) (already in repo) | ISC | Nav, controls, status |
| Chain marks | [web3icons](https://github.com/0xa3k5/web3icons) or [Crypto Logos](https://cryptologos.cc) **only if license allows redistribution**; otherwise official brand kits with written permission | Document per file in `/public/chains/LICENSE.md` | Chain hubs, selector, ticker |
| Fallback | Monogram tile (initials on `--raised`) | Original | When brand kit unavailable |

**Rule:** Never hotlink or scrape explorer/CDN logos. Ship SVGs we legally host under `/public/chains/{slug}.svg`.

---

## 4. Component inventory

### Existing (restyle / wrap — do not break APIs)

| Current | Redesign treatment |
| --- | --- |
| `Header` | Mega-menu + ThemeToggle; same destinations |
| `Footer` | Trust links denser; keep disclosure/legal |
| `AnnouncementBanner` | Keep visible (migration); restyle only |
| `SearchBox` | Dark glass input; same routes/query params |
| `ContentCard` | Surface card; same href/title/excerpt |
| `PageShell` / `SectionHeader` | Token-driven spacing |
| `GasFeesTable` | Becomes primary island inside Tracker template |
| `AffiliateLink` / `AffiliateDisclosure` | Used by `AffiliateCTA` |
| `JsonLd` | Untouched |
| `ContentImage` | Prefer `next/image` when local assets exist; keep placeholders until media migrated |

### New (design system)

| Component | Type | Purpose |
| --- | --- | --- |
| `ThemeToggle` | client | Dark/light + system |
| `TickerBar` | client island | Slim live strip: ETH + top L2s |
| `LiveGasWidget` | client island | Hero module: fee + USD send/swap |
| `ChainSelector` | client | Compact chain picker |
| `StatCard` | server | Label + mono figure + delta/spark |
| `Sparkline` | client (lazy) | Tiny SVG series |
| `CostTable` | server | Action → estimated cost rows |
| `ComparisonTable` | server | Side-by-side product/chain rows (placeholders OK) |
| `ProsCons` | server | Two-column honest tradeoffs |
| `BestForBadge` | server | “Best for …” chip (no star ratings) |
| `AffiliateCTA` | server + link client | CTA + mandatory disclosure |
| `AnswerBox` | server | Article TL;DR box (wraps existing excerpt; does not rewrite copy) |
| `TOC` | client light | Anchor list from existing H2s only |
| `AuthorBox` | server | Author + editorial-policy link |
| `LastReviewed` | server | Uses existing `updatedAt` |
| `RelatedLinks` | server | Existing related + tools/hubs |
| `FAQ` | server | Visible Q&A only (hubs already have FAQ) |
| `VerticalTile` | server | Vertical landing entry |
| `VerticalHero` | server | Landing hero shell |
| `EmbedCode` | client | Copy-paste embed snippet (tracker) |
| `LiveDot` | server/css | Pulsing “live” indicator |

**Feature-flag pattern:** `components/redesign/*` + layout chooses redesign chrome when `process.env.NEXT_PUBLIC_REDESIGN === "true"`. Legacy components remain the fallback.

---

## 5. Page template wireframes (ASCII)

### 5.1 Homepage `/` — superseded by §14 Homepage v2 (proposal)

Keep H1 + intro verbatim. See **§14** for the approved-candidate wireframe (ticker → hero 70/30 → insight → preview → bento → guides → chains → alerts CTA → trust → footer).

### 5.2 Gas Tracker `/charts` (build first among verticals)

```
┌ TickerBar ┐
│ VerticalHero: promise + LiveGasWidget                         │
│ Start here: Compare chains | Estimate tx | Read fee basics    │
│ CostTable / GasFeesTable (existing data path)                 │
│ Placeholder “tools that help” cards (no fake ratings)         │
│ Key guides (3–5 existing posts)                               │
│ Visible FAQ                                                   │
│ Methodology + Affiliate disclosure strip                      │
│ EmbedCode                                                     │
└───────────────────────────────────────────────────────────────┘
```

### 5.3 Chain hub `/blockchains/[slug]` (skin; keep H1/FAQ answers)

```
│ Logo + name + Live fee pill                                   │
│ Stats: ticker · fee model · chain type (existing fields)      │
│ How fees work (existing summary — restyled, not rewritten)    │
│ Cost-by-action table (estimates labeled as estimates)         │
│ Key guides (existing related cards)                           │
│ Recommended products → AffiliateCTA placeholders              │
│ Visible FAQ (already present)                                 │
```

### 5.4 Article `/[slug]` (skin; keep H1, excerpt, HTML body, schema)

```
│ Breadcrumb (same)                                             │
│ H1 + excerpt                                                  │
│ AnswerBox = excerpt presentation                              │
│ AuthorBox · LastReviewed · editorial link                     │
│ [AffiliateDisclosure if present]                              │
│ ┌ content (SSR html) ┐  ┌ sidebar (lg+) ┐                      │
│ │ TOC                │  │ LiveGasWidget │                      │
│ │ body unchanged     │  │ Related tools │                      │
│ │                    │  │ AffiliateCTA  │                      │
│ └────────────────────┘  └───────────────┘                      │
│ RelatedLinks                                                  │
```

### 5.5 New vertical landing (e.g. `/wallets`) — **noindex until approved**

```
│ VerticalHero + live module (or tracker deep-link)             │
│ Start here: 3 intent paths                                    │
│ Top item cards = PLACEHOLDERS (“check current pricing”)       │
│ 3–5 key guides (links into /blog or /topics)                  │
│ Visible FAQ                                                   │
│ Methodology + affiliate disclosure                            │
```

### 5.6 Additional templates (later steps)

| Template | Use | Notes |
| --- | --- | --- |
| PDP | Future product detail | No `aggregateRating` / Review schema |
| Compare | A vs B | Placeholder until content approved |
| Best | “Best for X” | Badge + disclosure; no fake scores |
| Guide | Longform skin | Same as article |
| Tool | Aptos calculator etc. | Keep methodology |
| Tracker | `/charts` | Flagship |

---

## 6. Verticals & landing pages

| Path | Status | Indexing | Build order |
| --- | --- | --- | --- |
| `/charts` | Exists → restyle + vertical chrome | Keep indexable | **1 — Gas Tracker** |
| `/wallets` | **New** | `noindex` + sitemap exclude | **2** |
| `/guides` | **New** (“Learn”) | `noindex` + sitemap exclude | **3** |
| `/blockchains` | Exists → restyle | Keep | 4 |
| `/layer-2` | **New** | `noindex` | 5 |
| `/tools` | Exists → restyle | Keep | 6 |
| `/exchanges` | **New** | `noindex` | 7 |
| `/bridges` | **New** | `noindex` | 8 |
| `/tax-tools` | **New** | `noindex` | 9 |

`/topics/*` and `/blog` stay as-is (skinned via shared chrome) and are linked from verticals.  
New pages get `robots: { index: false, follow: true }` until you approve content promotion.

Mega-menu verticals map:

- **Track** → `/charts`
- **Chains** → `/blockchains`, `/layer-2`
- **Tools** → `/tools`, Aptos calculator
- **Learn** → `/guides`, `/topics`, `/blog`
- **Transact** → `/wallets`, `/exchanges`, `/bridges`
- **Tax** → `/tax-tools`

---

## 7. Engineering approach (flagged)

```
NEXT_PUBLIC_REDESIGN=true|false
```

- `false` (default production): current light Geist skin.
- `true` (preview / staging): redesign tokens, fonts, chrome, islands.

### Provider hygiene

- Move React Query provider from global layout into **tracker/widget islands only** (redesign track). Content pages must not pay for QueryClient.
- Lazy-load `LiveGasWidget`, `TickerBar`, `Sparkline`, tracker table.

### Images

- `next/image` with explicit width/height.
- New media only from `/public` or our storage — not `old.gasfees.org`.

### SEO preservation script

`scripts/seo/preview-diff.mjs` (proposed):

1. Crawl production + redesign preview for: `/`, one article, one `/blockchains/*`, `/charts`
2. Diff: `<title>`, canonical, H1, H2 order/text, internal `href`s, JSON-LD string equality (normalized)
3. Exit non-zero on any difference → fail CI/build when flag is on for those routes

### Dependencies

| Add | Why |
| --- | --- |
| `Inter` / `JetBrains_Mono` via `next/font` | Spec fonts (no new npm package) |
| Possibly none else | Prefer SVG sparklines over chart libs |

**Ask before adding** any chart library (e.g. lightweight-charts). Default: inline SVG sparklines.

---

## 8. Performance budget

| Metric | Budget (throttled mobile) |
| --- | --- |
| LCP | **&lt; 2.5s** |
| CLS | **&lt; 0.1** |
| INP | **&lt; 200ms** |
| JS (content page) | Prefer &lt; 90KB gzipped incremental vs today |
| Fonts | 2 families max; subset latin; no unused weights |
| Hero glow | CSS only; no image LCP |

**Lighthouse report matrix (before & after each rollout step):**

1. `/` homepage  
2. One article (e.g. `/what-are-ethereum-gas-fees`)  
3. One hub (e.g. `/blockchains/ethereum`)  
4. `/charts`

Store reports under `docs/perf/redesign/`.

---

## 9. Accessibility

- Contrast AA for text/muted/accent on both themes (verify muted on surface ≥4.5:1; adjust light muted if needed).
- Visible `:focus-visible` rings (cyan/violet).
- Mega-menu full keyboard (Esc closes, arrow keys optional v2).
- Live regions: `aria-live="polite"` for “updated Xs ago” updates (throttled).
- Do not convey fee level by color alone — include text (`Low` / `Medium` / `High`).

---

## 10. Rollout plan

### Step R1 — Design system + flag (no page redesign yet)

- Tokens, fonts, ThemeToggle, redesign layout shell
- Feature flag plumbing
- Commit + summarize; preview only

### Step R2 — Homepage skin + LiveGasWidget + TickerBar

- Preserve copy/H1/schema/search targets
- Lighthouse + SEO diff for `/`
- Commit + summarize; wait for OK

### Step R3 — Vertical: Gas Tracker (`/charts`)

- Vertical chrome + EmbedCode + FAQ/methodology strips (tracker page may gain sections **below** existing H1 without changing H1 text)
- Lighthouse + SEO diff for `/charts`
- Commit + summarize

### Step R4 — Vertical: Wallets (`/wallets`) noindex

- Placeholder cards only
- Commit + summarize

### Step R5 — Vertical: Learn (`/guides`) noindex

- Links into existing topics/blog
- Commit + summarize

### Step R6 — Article + chain hub skins

- AnswerBox/TOC/sidebar; hub stats/cost table
- SEO diff must be clean on H1/H2/canonical/schema/links
- Lighthouse article + hub
- Commit + summarize

### Step R7 — Remaining verticals (`/layer-2`, restyle `/blockchains` index & `/tools`, `/exchanges`, `/bridges`, `/tax-tools`)

- All new routes noindex until approved
- Commit per vertical or batched with approval

### Step R8 — Production flag flip

- Only after your approval + green crawl diffs
- Ask before anything irreversible (flag on production, removing migration banner, indexing new landings)

---

## 11. Explicit non-goals (this redesign)

- No URL changes / no mass page generation
- No new ratings, reviews, or invented prices
- No Review / `aggregateRating` schema
- No removing AnnouncementBanner until you confirm media migration
- No indexing new landings without per-page approval
- No content rewrites on existing articles/hubs

---

## 12. Open questions for you

1. **Homepage H1 stays verbatim** — confirm the LiveGasWidget sits *under* the existing H1/search (proposed) rather than replacing the search-first hero.
2. **Swap USD estimates** — OK to show labeled *estimates* from gas units assumptions (e.g. 21k send / ~150k swap) with methodology footnote?
3. **Chain logo set** — approve web3icons (MIT) as default, with monogram fallback?
4. **Production flag** — preview on Vercel Preview Deployments only until Step R8?
5. **`/guides` vs `/blog`** — Learn vertical indexes existing posts; OK that `/blog` remains the canonical article index?

---

## 13. MOTION tokens (shared)

| Token | Value |
| --- | --- |
| `--rd-dur-micro` | `140ms` |
| `--rd-dur-standard` | `240ms` |
| `--rd-dur-page` | `360ms` |
| `--rd-ease-enter` | `cubic-bezier(0.2, 0.8, 0.2, 1)` |
| `--rd-ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` |

Animate **only** `transform` and `opacity`. No bounce/elastic. Honor `prefers-reduced-motion`. CSS-first; Motion + `LazyMotion`/`domAnimation` only if needed on homepage / tracker / tools (report JS delta). Never on articles.

---

## 14. Homepage v2 + data trust (PROPOSAL — build only after approval)

**Status:** Awaiting written approval. Flag stays `NEXT_PUBLIC_REDESIGN`. No irreversible production changes. H1 + intro stay verbatim. No URL / canonical / schema / other-page SEO copy changes in this step.

### 14.1 Problems in current preview (acknowledge)

| Issue | Fix in this pass |
| --- | --- |
| Base / Arbitrum / Optimism often “Unavailable” | Second data source + homepage omits empty rows |
| Polygon “expensive” at &lt;$0.01 send | Fee status from USD (then 7-day median), not raw gwei |
| Ticker vs widget mismatched “updated Xs ago” | One shared `updatedAt` from the API payload |
| USD precision inconsistent | 2 decimals; `&lt;$0.01` below; space before `gwei` |
| Internal / roadmap copy | Rewrite or remove (see §14.5) |
| Duplicate tracker CTAs + triple data surfaces | Cap tracker CTAs at 2; widget = single-chain, preview = compare |
| Featured = templated L2 pages | Config list of intent guides (editable) |

### 14.2 Data trust (highest priority)

#### A. L2 / missing oracle coverage

**Problem:** Etherscan gas-oracle V2 does not reliably cover Base, Arbitrum, Optimism → “Unavailable” on the homepage.

**Proposal — second source (server-side only):**

1. **Primary:** Etherscan gas oracle (unchanged) when `status === ok`.
2. **Fallback for rollups / missing oracle:** JSON-RPC `eth_gasPrice` (and where available OP-Stack / Arb gas-price helpers) via configurable RPC URLs:
   - Env: `RPC_URL_BASE`, `RPC_URL_ARBITRUM`, `RPC_URL_OPTIMISM` (Alchemy / Infura / public endpoints).
   - Rate limit: coalesce to one fetch per chain per refresh window (default 30s); batch with existing cache.
3. **Rollup L1 data fee:** when a chain exposes a gas-price oracle contract (OP `GasPriceOracle.getL1Fee` pattern / documented Arb equivalent), include it in **Estimated** send/swap USD; otherwise show **execution-only** estimate with methodology footnote (“L2 execution; L1 data fee not included”).
4. **Cache:** server memory/KV last-known-good quote + `fetchedAt`.  
   - Age ≤ refresh window → may label **Live**.  
   - Age &gt; window and ≤ 10 min → show number with **as of Xs ago** (not “Live”).  
   - Older / missing → **omit** from homepage ticker, widget tabs, and preview (never “Unavailable gwei”).  
   - Full `/charts` table may still list the chain with an honest empty state.
5. **Never** present stale cached values as live.

Ask before locking provider: default to **Alchemy** (or Infura) if keys exist; else public RPCs with stricter rate limits.

#### B. Fee status labels

Replace gwei thresholds (`≤1 / ≤15`) with:

1. **Now:** relative USD send cost among chains that have data this refresh: cheapest third → `cheap`, middle → `normal`, top third → `busy` (text + color; not color alone).
2. **Later (when history exists):** vs that chain’s own **7-day median** send USD: below −20% → cheap, ±20% → normal, above +20% → busy.

Polygon at high gwei / sub-cent USD must not read “expensive.”

#### C. Shared clock

API returns a single `updatedAt`. Ticker, widget, and preview all derive “updated Xs ago” from that field (client tick; pause when `document.hidden`).

#### D. Number format

- USD: max 2 fraction digits; values &lt; 0.01 → `&lt;$0.01` (no four-decimal USD in UI).
- Gwei: sensible precision + a space before the unit (`0.32 gwei`).
- Estimates keep **Estimated** labels + `/methodology` link.

### 14.3 Wireframe

```
[ticker: chains with live data only · gwei · $ send · ● live · shared updated]

HEADER  gasfees.org · Track · Chains · Learn · Tools        [Search] [theme]

HERO (desktop ~70/30; mobile: H1 then widget top above the fold)
┌─────────────────────────────┬──────────────────────────────┐
│ H1 (verbatim)               │ LIVE WIDGET                  │
│ intro (verbatim)            │ tabs: only chains with data  │
│ [ search ]                  │ large gwei                   │
│ chips                       │ Send / Swap* / Bridge* USD   │
│ ≤1 tracker CTA              │ updated Xs · How we estimate │
└─────────────────────────────┴──────────────────────────────┘

INSIGHT STRIP
  Cheapest to send right now: {chain}
  (+ vs 7-day average only when history exists)

TRACKER PREVIEW
  Top 5 by send $ · sparklines when history exists · only with data
  One link: Open the full tracker

BENTO (4): Track · Chains · Learn · Tools  (large tile = tracker)

FEATURED GUIDES (config list, 3 cards + All guides)
  Default intent picks (editable in content config):
  - ways-to-reduce-your-gas-fees-when-trading-crypto
  - tips-for-managing-high-gas-fees
  - cheapest-crypto-to-transfer

CHAINS GRID
  Logo/monogram + live send $ (omit if no data)

ALERTS CTA (replaces “Stay fee-aware”)
  Get an email when Ethereum send cost drops below $X
  [email] [threshold] [Notify me]  — UI only until provider approved

TRUST STRIP → FOOTER
```

**CTA budget:** at most **two** “Open … tracker” links on the homepage (hero widget + preview). Remove duplicate Live eyebrows / redundant section chrome.

**Remove:** “What we do now”, “How it works”, “What’s next” roadmap. No tiles for wallets / bridges / tax until real pages exist.

### 14.4 Reader-facing copy (show before build)

| Location | Proposed copy |
| --- | --- |
| Product / preview intro | “See what a send costs right now — then open the full table to compare chains.” |
| Bento · Track | “Live fees and send costs across major networks.” |
| Bento · Chains | “How each chain charges for transactions.” |
| Bento · Learn | “Guides that answer fee questions before you sign.” |
| Bento · Tools | “Calculators and trackers for planning a transaction.” |
| Insight (no history) | “Cheapest to send right now: {chain}.” |
| Insight (with history) | “Cheapest to send right now: {chain}. Ethereum is {n}% below its 7-day average.” |
| Alerts headline | “Get an email when Ethereum gas drops below your limit.” |
| Alerts support | “We’ll only email the address you confirm. Unsubscribe anytime.” |
| Tracker preview title | “Compare send costs” |
| Featured guides title | “Guides that help you spend less on fees” |
| Chains title | “Live send cost by chain” |

SEO H1 + intro **unchanged**.

### 14.5 Gas alert email — provider proposal (do not store emails until approved)

| Option | Pros | Cons / compliance |
| --- | --- | --- |
| **Resend** + double opt-in + Contacts/Audience or DB | Fits existing Resend tooling; transactional + marketing separation possible; good DX | Need audience/consent model; store confirm token + preference; CAN-SPAM / GDPR / CASL: consent, identity, unsubscribe, privacy disclosure |
| **Loops** / **Buttondown** | Built for newsletters; simpler list UX | Another vendor; still need DPA + privacy wording |
| **ConvertKit / Beehiiv** | Marketing features | Heavier; overkill for one alert type |

**Recommendation:** **Resend** with double opt-in (confirm link before any alert), store only email + threshold + confirmed_at + unsubscribe token after approval. No emails collected in production until you approve provider + privacy copy.

**Privacy policy addition (draft for approval):**  
“If you sign up for gas fee alerts, we process your email address and alert preferences to send the notifications you request. We use a double opt-in confirmation. You can unsubscribe at any time. We do not sell your email. Provider: Resend (processor).”

### 14.6 Motion plan (this page)

| Element | Motion |
| --- | --- |
| H1 + hero widget | Instant — no entrance animation (LCP) |
| Widget chain tabs | Sliding pill (`transform`); numbers crossfade 160ms |
| Live numbers | Roll/crossfade on real change; 600ms green/red tint; no-op if unchanged |
| Live dot + updated | ~2s pulse; quiet tick; pause when `document.hidden` |
| Ticker | Static row; horizontal scroll on mobile only; **no** auto-marquee |
| Preview rows | FLIP reorder when ranking changes; sparklines draw once (~600ms) |
| Insight strip | Soft fade when cheapest chain changes |
| Bento tiles | 3px hover lift + border glow; cursor-follow gradient desktop only |
| Below-fold sections | One-time 12px fade-up, 60ms stagger; none on text-heavy blocks |
| Page transitions | View Transitions crossfade; header + ticker persistent |
| Alert success | Inline check morph; no reload |
| Loading | Skeletons at final size; no spinners |

### 14.7 Gates before merge to production flag

- Lighthouse (throttled mobile): LCP &lt; 2.5s, CLS &lt; 0.1, INP &lt; 200ms — before/after for `/`, one article, one hub, `/charts`.
- Crawl diff: homepage H1, title, canonical, JSON-LD unchanged; **no** SEO-critical diffs on other pages from this step.
- Preview recording: desktop + mobile, reduced-motion on/off.

### 14.8 Approval checklist (reply to unblock build)

- [ ] Approve §14 wireframe + removals  
- [ ] Approve §14.4 copy (or paste edits)  
- [ ] Approve L2 RPC fallback approach + provider preference (Alchemy / Infura / public)  
- [ ] Approve fee labels: USD bands now → 7-day median later  
- [ ] Approve featured guide slug config defaults  
- [ ] Approve alert **UI shell only** vs wait entirely — and Resend vs other  
- [ ] Approve motion plan §14.6  

**Stop here until you approve.** No build, no email storage, no production flag flip.

---

## 15. Gas history storage (PROPOSAL — not built in Step A)

**Default (veto-able):** Upstash Redis (Vercel KV-compatible)

| Key | Value | Retention |
| --- | --- | --- |
| `gas:latest` | Full `GasTrackerResponse` JSON | overwritten each refresh |
| `gas:history:{chainId}` | Redis sorted set score=`unix_ms`, member=`sendUsd` (or JSON snapshot) | **14 days**; trim on write |

**Why:** Durable across serverless instances, cheap for ~few thousand writes/day, supports 7-day median without a full Postgres migration.

**Alternatives:** Neon/Postgres (`gas_snapshots` table); local JSON only for `next dev`.

**Cron:** Vercel Cron `*/1 * * * *` → `GET /api/gas/evm` (or dedicated `/api/gas/refresh`) so refresh is not visitor-driven. Until cron is approved, Step A uses request-coalesced in-memory cache (30s) + last-known-good.

**PII:** none. Numbers + chain IDs + timestamps only.

**Do not implement history writes until this section is approved.**
