# Content decisions (2026-12-05)

Owner-approved read of `CONTENT-AUDIT.md`. **No article HTML/MDX edits in this commit.**  
Branch: `docs/content-decisions-2026-12-05` (not merged to main until you say).

---

## GSC verification — shipped?

**Yes.** Commit `d5c9367` on `main` added:

`google-site-verification=Zkymhm9YrfpSbv_J1nw7Z8XFVEBVYCgTEM5vDGoMeEQ`

**Production check (2026-12-05):** homepage HTML includes  
`content="Zkymhm9YrfpSbv_J1nw7Z8XFVEBVYCgTEM5vDGoMeEQ"`.

Finish ownership confirmation in the GSC UI (HTML-tag method) if the console still shows “Verification pending.”

### What GSC can / cannot tell us yet

| Can | Cannot |
| --- | --- |
| That the property is (or will be) verified | Historical ranking before verification |
| New impressions/clicks **after** verification date | Whether a URL “used to” rank on Google pre-cutover |
| Indexing / sitemap status going forward | Fair comparison to Bing’s longer window |

Until GSC has 2–4 weeks of Pages data, **Bing Pages + this audit** drive prioritization. Do not treat early GSC zeros as “page has no demand.”

---

## Hygiene spot-check (production curl)

```text
=== glossary ===
no-follow: 200 redirect=
follow: 200 url=https://gasfees.org/glossary

=== terms-of-service ===
no-follow: 200 redirect=
follow: 200 url=https://gasfees.org/terms-of-service

=== sitemap ===
total 154 unique 154
charts count 1
dups []
```

**Pass:** `/glossary` and `/terms-of-service` return **200** with no redirect; `/charts` appears **once**.

**Process note (accepted):** future work on branches + preview unless you say otherwise; list out-of-scope fixes before shipping.

---

## Protected pages — baselines (before any edit)

Recorded **2026-12-05** from production.  
**Body words** = imported/generated article HTML (audit). **Live words** = full page text including chrome (noisy; do not use for “grew by N words” alone).

| Path | Body words | Live words | Title (protect) | H1 (protect) | Canonical (protect) |
| --- | ---: | ---: | --- | --- | --- |
| `/what-are-arbitrum-gas-fees` | 786 | 1288 | What Are Arbitrum Gas Fees? \| gasfees.org \| GasFees.org | What Are Arbitrum Gas Fees? | `https://gasfees.org/what-are-arbitrum-gas-fees` |
| `/what-are-ethereum-gas-fees` | 2213 | 2786 | What Are Ethereum Gas Fees? \| gasfees.org \| GasFees.org | What Are Ethereum Gas Fees? *(duplicate H1 in DOM — fix carefully later)* | `https://gasfees.org/what-are-ethereum-gas-fees` |
| `/how-to-speed-up-or-cancel-a-pending-transaction` | 426 | 983 | How to speed up or cancel a pending transaction \| … | How to speed up or cancel a pending transaction | `https://gasfees.org/how-to-speed-up-or-cancel-a-pending-transaction` |
| `/gwei-tracking-guide` | 846 | 1368 | Understanding Gwei Tracking: A 2024 Guide… | same as title H1 | `https://gasfees.org/gwei-tracking-guide` |

**Rule:** URL, title, H1, canonical unchanged; edits **additive** only. Annotate each batch with date in this file / `CONTENT-AUDIT.md`.

Meta descriptions are **not** frozen by the protect rule above (only title/H1/canonical/URL); still avoid drive-by SEO rewrites without noting them.

---

## The five 410 posts — decision

| Slug | Decision |
| --- | --- |
| `comparing-gas-fees-ethereum-vs-binance-smart-chain` | **Revive** (priority now) — outline first; **keep 410 until draft content exists** (body is currently 0 words; shipping empty would create a soft-404) |
| `simple-strategies-for-predicting-gas-fee-spikes` | **Hold** until ≥3 weeks stored fee history |
| `why-gas-fees-matter-a-beginners-guide` | **Stay 410** |
| `how-gas-fees-affect-your-crypto-investments` | **Stay 410** |
| `real-time-gas-fee-trackers-do-you-need-one` | **Stay 410** (optional later fold into “best trackers” comparison) |

### Revive checklist (when draft approved)

1. Remove slug from `content/gone.ts`  
2. Ensure post is in `indexablePosts` / sitemap  
3. Request indexing for: `https://gasfees.org/{slug}` in **GSC** and **Bing Webmaster**  
4. Document in change summary  

**Default veto:** do **not** remove the 410 for comparing until outline-approved copy is ready to ship in the same PR.

---

## Live fee embed — proposal only (`<LiveFee />`)

**Depends on:** Step A data path (shared cache, USD send, freshness, shared `updatedAt`).  
**Build after:** your written approval of this shape.  
**Not** wired into articles yet.

### API

```tsx
// Server Component only — no "use client", no React Query on content pages
<LiveFee chain="arbitrum" action="send" />
```

| Prop | Values | Notes |
| --- | --- | --- |
| `chain` | `ethereum` \| `arbitrum` \| `base` \| … (slug → chainId map) | Required |
| `action` | `send` (default) | Swap/bridge later; always label **estimated** when not 21k transfer |

### Data path

1. Server calls existing `getOrRefreshGasTracker` / shared cache (same as `/api/gas/evm`).  
2. Pick quote by `chainId`.  
3. Use payload-level **shared** `updatedAt`.  
4. Display: USD send (`formatUsd`), optional gwei (`formatGweiWithUnit`), fee level only if we already show it on tracker, `Updated {n}s ago` from shared timestamp.  
5. If `costCompleteness === "execution_only"`: show **execution only** — never as total send cost.  
6. If missing / error / age > `staleOmitMaxAgeMs` / `freshness === "stale"` past threshold: **render nothing** (or a single non-numeric “Fee unavailable” without a dollar figure). **Never** show stale numbers as live.

### First placements (after approval)

1. Arbitrum guide  
2. Ethereum guide  
3. Gwei guide (ETH)  
4. Pending-transaction guide (ETH context)

### Degradation table

| Condition | UI |
| --- | --- |
| OK + live | USD + “Updated Xs ago” + live affordance |
| OK + stale but < omit threshold | Show USD + **Stale** + timestamp — or hide (prefer **hide** on articles) |
| ≥ omit threshold / null / error | Hide embed |
| execution_only | Hide total **or** show labeled execution-only strip — default **hide total** on articles |

---

## ETH duplicate cluster — consolidation plan (propose only)

### Pages

| Slug | Body words | Status | Internal inbound (WP hrefs) | Unique angle (sketch) | Bing/GSC/backlinks |
| --- | ---: | --- | ---: | --- | --- |
| `/what-are-ethereum-gas-fees` | 2213 | preserve | 6 | Broad “what are fees” explainer | Bing: “ethereum gas fees” ~pos 9 *(confirm Pages)*; GSC: insufficient history |
| `/understanding-eth-gas-fees-a-technical-overview` | 2122 | preserve | **16** | More technical EIP-1559-style | No Bing keyword mapped yet |
| `/gas-fees-explained-tracking-ethereum-aptos` | 1168 | preserve | **30** | ETH **and** Aptos tracking | Highest internal inbound |
| `/understanding-ethereum-gas-fees-what-you-need-to-know` | 1335 | preserve | 4 | General explainer overlap | — |
| `/understanding-gas-fees-what-you-need-to-know-in-2024` | 2880 | preserve | 1 | Dated year slug; long general | — |
| `/understanding-gas-fees-the-basics` | 690 | preserve | 2 | Short basics | — |

### Recommendation (pending your Bing/GSC/backlink export)

1. **Query-canonical (guess):** `/what-are-ethereum-gas-fees` for head query “ethereum gas fees.”  
2. **Graph-canonical risk:** internal links favor `/gas-fees-explained-tracking-ethereum-aptos` and `/understanding-eth-gas-fees-a-technical-overview` — check Bing backlinks before 301s.  
3. **Merge plan (after approval):**  
   - Keep `/what-are-ethereum-gas-fees` as primary if Bing/GSC agree.  
   - Pull unique technical sections from `…technical-overview` into it.  
   - Split Aptos material from `…ethereum-aptos` into `/what-are-aptos-gas-fees` + Aptos hub; 301 the combo URL **or** retarget it as Aptos-only if it ranks for Aptos.  
   - 301 `…2024`, `…the-basics`, and `understanding-ethereum-gas-fees-what-you-need-to-know` → canonical after merge.  
4. **Do not execute 301s** until you approve with Pages + backlink evidence.

---

## 67 `what-are-*-gas-fees` — grouping (no edits)

| Bucket | Count | Action |
| --- | ---: | --- |
| WP import templates (~500–1700w) | 58 | Edit only with impressions / clear query match |
| **Thin generated (chain-posts)** | **9** | Upgrade only when demanded; **opBNB first** |

### Nine thin generated — ranked

1. **`/what-are-opbnb-gas-fees`** — Bing Spanish gas-token query  
2. `/what-are-linea-gas-fees`  
3. `/what-are-zksync-era-gas-fees`  
4. `/what-are-mantle-gas-fees`  
5. `/what-are-blast-gas-fees`  
6. `/what-are-berachain-gas-fees`  
7. `/what-are-sonic-gas-fees`  
8. `/what-are-unichain-gas-fees`  
9. `/what-are-world-chain-gas-fees`  

---

## First rewrite batch — outlines only

See [`content-outlines-batch-1.md`](./content-outlines-batch-1.md).

**Not done:** final copy, 410 removal, LiveFee implementation, ETH 301s, mass what-are edits.
