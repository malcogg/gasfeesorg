# Content audit (report only)

**Date:** 2026-12-05  
**Scope:** Inventory + prioritization. **No content edits in this pass.**  
**Sources:** `docs/migration/import/wordpress-posts.json` (114), `content/chain-posts.ts` (9 draft-ready generated), `content/gone.ts`, Phase 1 link rewrites.

**Follow-ups (2026-12-05 owner decisions):** see [`docs/content-decisions-2026-12-05.md`](./docs/content-decisions-2026-12-05.md) and [`docs/content-outlines-batch-1.md`](./docs/content-outlines-batch-1.md). Protected-page baselines and 410 revive rules live there.

## Executive summary

| Metric | Count |
| --- | ---: |
| WordPress import posts | 114 |
| Chain-generated “What Are X Gas Fees?” | 9 |
| **Indexable article routes** | **118** |
| HTTP 410 gone (empty cleanup) | 5 |
| `preserve` | 101 |
| `consolidate` | 17 |
| Posts with embedded **live fee widget** | **0** |
| Posts linking to `/charts` or `/tools/*` (after rewrite) | 12 |
| Posts linking to `/blockchains/*` or `/topics/*` (after rewrite) | 59 |
| Remaining `/category/*` or `/tag/*` hrefs after rewrite | **0** |
| `what-are-*-gas-fees` templates (WP + generated) | 67 |
| Average word count (indexable) | ~989 |

**Implication:** The site already has breadth. Wins come from refreshing Bing/GSC winners with live data + unique angles, not from publishing more thin “What Are X” pages.

---

## 1. Topic flags (strategy ↔ existing slugs)

### Bing / high-intent matches

| Topic | Matching slug(s) | Words | Status | Notes |
| --- | --- | ---: | --- | --- |
| Arbitrum fees | `/what-are-arbitrum-gas-fees` | 786 | preserve | **Primary.** Keep URL/title/H1. Add live Arb widget + FAQ. |
| Arbitrum Nova | `/arbitrum-nova-gas-fees` | 1026 | preserve | Related; protect if it ranks. |
| Speed up / cancel pending tx | `/how-to-speed-up-or-cancel-a-pending-transaction` | 426 | **consolidate** | Thin; expand into definitive MetaMask/Rabby guide. |
| Ethereum gas fees | `/what-are-ethereum-gas-fees` | 2213 | preserve | Main guide. |
| | `/understanding-ethereum-gas-fees-what-you-need-to-know` | 1335 | preserve | Near-duplicate cluster — see §3. |
| | `/understanding-eth-gas-fees-a-technical-overview` | 2122 | preserve | Near-duplicate cluster. |
| | `/gas-fees-explained-tracking-ethereum-aptos` | 1168 | preserve | Split focus ETH+Aptos. |
| Gwei | `/gwei-tracking-guide` | 846 | preserve | Matches “complete guide to gwei…”. Add converter + worked example. |
| “gas fees today” | — (not a blog slug) | — | — | Target **`/` + `/charts`**, not a new post. |
| opBNB | `/what-are-opbnb-gas-fees` | ~343 | preserve (generated) | Thin template; unique-ify if Bing demand continues. |
| Cosmos | `/what-are-cosmos-gas-fees` | 782 | preserve | Wait for GSC before heavy investment. |
| XRP | `/xrp-gas-fees` | 709 | preserve | Pair/consolidate with XRPL post below. |
| | `/title-understanding-transaction-costs-in-the-xrp-ledger` | 863 | preserve | Awkward slug (`title-…`). |
| Algorand | `/what-are-algorand-gas-fees` | 982 | preserve | Wait for GSC. |
| BNB / BSC | `/what-are-binance-gas-fees` | 1112 | preserve | ETH vs BNB comparison slug is **gone** (see §4). |
| EIP-1559 / fee math | No dedicated slug; many bodies mention base/priority fee | — | — | Candidate **new** post, or deepen ETH guide. |
| Failed transactions | No dedicated slug; sparse body mentions | — | — | Candidate **new** post. |
| Gas token per chain | No dedicated comparison table post | — | — | Candidate **new** post (Base / opBNB Bing queries). |

### Off-brand (do not invest)

| Slug | Status | Why |
| --- | --- | --- |
| `/how-do-i-buy-pulsechain` | consolidate | Exchange/how-to-buy, not fees |
| `/what-is-the-price-of-pulsechain` | consolidate | Price page |
| `/what-is-the-price-prediction-for-acala-in-2024-2025` | consolidate | Prediction |
| `/how-to-add-acala-blockchain-to-metamask` | consolidate | Wallet setup, not fees |

Recommend: after GSC data, **noindex or consolidate** these; don’t refresh.

---

## 2. The nine chain-generated templates

From `blockchain-content-registry.json` (`status: draft-ready`) via `content/chain-posts.ts`:

| Slug | ~Words | Hub link | Tool link | Live fee |
| --- | ---: | --- | --- | --- |
| `/what-are-linea-gas-fees` | ~345 | Y | Y (`/charts`) | **No** |
| `/what-are-zksync-era-gas-fees` | ~345 | Y | Y | **No** |
| `/what-are-mantle-gas-fees` | ~345 | Y | Y | **No** |
| `/what-are-blast-gas-fees` | ~345 | Y | Y | **No** |
| `/what-are-berachain-gas-fees` | ~345 | Y | Y | **No** |
| `/what-are-sonic-gas-fees` | ~345 | Y | Y | **No** |
| `/what-are-unichain-gas-fees` | ~345 | Y | Y | **No** |
| `/what-are-world-chain-gas-fees` | ~345 | Y | Y | **No** |
| `/what-are-opbnb-gas-fees` | ~345 | Y | Y | **No** |

**Proposal per page (when editing):** keep slug/H1; inject chain-scoped live fee (or honest “execution only” / omit if unsupported); name gas token; one worked USD example from `/methodology` assumptions; 2+ unique paragraphs on that chain’s fee quirks (not the shared ladder copy); last-reviewed date.

**Do not** add more `what-are-*-gas-fees` pages until GSC shows demand.

---

## 3. Near-duplicate clusters

### Ethereum explainers (pick one canonical, 301/consolidate others later)

1. **Canonical candidate:** `/what-are-ethereum-gas-fees` (2213w, preserve)  
2. `/understanding-ethereum-gas-fees-what-you-need-to-know` (1335w)  
3. `/understanding-eth-gas-fees-a-technical-overview` (2122w)  
4. `/understanding-gas-fees-what-you-need-to-know-in-2024` (2880w) — dated year in slug  
5. `/understanding-gas-fees-the-basics` (690w)  
6. `/gas-fees-explained-tracking-ethereum-aptos` (1168w) — keep only if Aptos angle stays distinct  

### XRP

- `/xrp-gas-fees` vs `/title-understanding-transaction-costs-in-the-xrp-ledger` → merge into one URL; fix awkward `title-` slug via redirect when editing.

### Tracker / monitoring overlap

- `/real-time-gas-tracker-crypto-monitor-eth-multi-chain-fees-instantly` (2056w)  
- `/real-time-gas-fee-tracking-why-its-crucial` (758w)  
- `/top-tools-for-monitoring-crypto-gas-fees` (667w)  
- `/a-comprehensive-guide-to-tracking-gas-fees-across-multiple-blockchains` (1458w)  
- `/how-to-track-gas-fees-across-multiple-blockchains` (1701w)  

Point all of these at `/charts` as the product; refresh one “how to use the tracker” guide, soft-consolidate the rest after GSC.

### Broad WP `what-are-*` set (58 import + 9 generated = 67)

Many low-traffic chains. Treat as **long-tail inventory**: unique-ify only when impressions appear (positions 8–20).

---

## 4. Five previously empty posts

**Not redirected.** They return **HTTP 410 Gone** via `content/gone.ts` + `proxy.ts`.

| Slug | Redirect? | Destination |
| --- | --- | --- |
| `how-gas-fees-affect-your-crypto-investments` | No | — (410) |
| `real-time-gas-fee-trackers-do-you-need-one` | No | — (410) |
| `simple-strategies-for-predicting-gas-fee-spikes` | No | — (410) |
| `comparing-gas-fees-ethereum-vs-binance-smart-chain` | No | — (410) |
| `why-gas-fees-matter-a-beginners-guide` | No | — (410) |

**Recommendation (matches strategy):** rewrite fresh content at the **same slugs**, remove from `gone.ts`, re-index. Prefer that over new URLs + redirects. Highest value revive: **ETH vs BSC comparison** and **predicting fee spikes** (needs history storage from Step A proposal).

---

## 5. Prioritized update list

### P0 — do first (Bing evidence + ranking risk)

| Priority | Action | Slug |
| ---: | --- | --- |
| 1 | Refresh + live Arbitrum fee + FAQ; **protect** title/H1/canonical | `/what-are-arbitrum-gas-fees` |
| 2 | Expand stuck-tx guide (MetaMask/Rabby, nonce, speed vs cancel) | `/how-to-speed-up-or-cancel-a-pending-transaction` |
| 3 | Strengthen ETH guide + live widget + fee-by-action table | `/what-are-ethereum-gas-fees` |
| 4 | Gwei guide: definition, converter, worked example | `/gwei-tracking-guide` |
| 5 | Ensure `/` and `/charts` own “gas fees today” (product, not blog) | `/`, `/charts` |

Add P0 URLs to the **protected-pages** crawl-diff list before Step B presentation changes.

### P1 — revive 410 topics / high-intent new angles

| Action | URL approach |
| --- | --- |
| ETH vs BNB comparison | Rewrite at `comparing-gas-fees-ethereum-vs-binance-smart-chain` (drop 410) |
| Predicting fee spikes | Rewrite at `simple-strategies-for-predicting-gas-fee-spikes` (needs history) |
| Why fees matter (beginner) | Rewrite at `why-gas-fees-matter-a-beginners-guide` **or** consolidate into ETH basics |
| Do you need a tracker? | Rewrite pointing hard at `/charts` |
| New: gas token per chain table | New slug (after outline approval) |
| New: why failed txs still cost gas | New slug |
| New: how fees are calculated (worked example) | New slug or section in ETH guide |
| New: why ETH fees are low right now | New slug; cite own tracker + official sources |

### P2 — unique-ify generated nine + Arbitrum Nova

Live fee + gas token + worked example on each of the nine; refresh `/arbitrum-nova-gas-fees` if it shows impressions.

### P3 — wait for GSC (3–4 weeks)

Sort remaining ~100 by impressions at positions 8–20. Soft-noindex off-brand consolidate posts. Merge ETH/XRP/tracker near-dupes with 301s only after confirming which URL ranks.

---

## 6. Full inventory

Columns: **hub** / **tool** = internal link present after Phase 1 rewrite. **live** = embedded live fee component (currently none). **stale** = remaining `/category|tag` or `old.gasfees.org` **anchor** hrefs after rewrite (0 sitewide; media uses placeholders).

| slug | words | status | source | hub | tool | live | stale |
| --- | ---: | --- | --- | --- | --- | --- | ---: |
| `a-comprehensive-guide-to-tracking-gas-fees-across-multiple-blockchains` | 1458 | preserve | wordpress | — | Y | — | 0 |
| `aptos-blockchain` | 363 | consolidate | wordpress | Y | — | — | 0 |
| `arbitrum-nova-gas-fees` | 1026 | preserve | wordpress | Y | — | — | 0 |
| `avalanche-dfk-gas-fees` | 1019 | preserve | wordpress | Y | — | — | 0 |
| `best-practices-for-using-gas-fee-trackers` | 749 | preserve | wordpress | — | — | — | 0 |
| `canto-gas-fees` | 572 | consolidate | wordpress | Y | — | — | 0 |
| `cheapest-crypto-to-transfer` | 535 | consolidate | wordpress | Y | — | — | 0 |
| `comparing-gas-fees-ethereum-vs-binance-smart-chain` | 0 | gone(410) | wordpress | — | — | — | 0 |
| `conflux-gas-fees` | 1774 | preserve | wordpress | Y | — | — | 0 |
| `crypto-gas-fees-2025-lower-costs` | 1842 | preserve | wordpress | — | — | — | 0 |
| `dogechain-gas-fees` | 856 | preserve | wordpress | Y | — | — | 0 |
| `eip-4844-explained-ethereum-latest-proposal-reduce-gas-fees-boost-scalability` | 598 | consolidate | wordpress | Y | — | — | 0 |
| `energi-gas-fees` | 608 | preserve | wordpress | Y | — | — | 0 |
| `ethereum-classic-gas-fees` | 716 | preserve | wordpress | Y | — | — | 0 |
| `ethereumpow-gas-fees` | 771 | preserve | wordpress | Y | — | — | 0 |
| `evmos-gas-fees` | 763 | preserve | wordpress | Y | — | — | 0 |
| `gas-fees-explained-tracking-ethereum-aptos` | 1168 | preserve | wordpress | Y | — | — | 0 |
| `gas-fees-got-you-down-discover-how-to-keep-more-crypto-in-your-pocket` | 2558 | preserve | wordpress | — | — | — | 0 |
| `gwei-tracking-guide` | 846 | preserve | wordpress | — | — | — | 0 |
| `how-do-i-buy-pulsechain` | 423 | consolidate | wordpress | — | — | — | 0 |
| `how-gas-fees-affect-your-crypto-investments` | 0 | gone(410) | wordpress | — | — | — | 0 |
| `how-much-are-nft-gas-fees` | 1181 | preserve | wordpress | Y | — | — | 0 |
| `how-to-add-acala-blockchain-to-metamask` | 333 | consolidate | wordpress | Y | — | — | 0 |
| `how-to-avoid-overpaying-for-gas-fees` | 581 | consolidate | wordpress | — | — | — | 0 |
| `how-to-speed-up-or-cancel-a-pending-transaction` | 426 | consolidate | wordpress | — | — | — | 0 |
| `how-to-track-gas-fees-across-multiple-blockchains` | 1701 | preserve | wordpress | Y | — | — | 0 |
| `injective-protocol-gas-fees` | 710 | preserve | wordpress | — | — | — | 0 |
| `iotex-gas-fees` | 1281 | preserve | wordpress | Y | — | — | 0 |
| `latest-trends-in-gas-fee-reduction-techniques` | 1083 | preserve | wordpress | Y | — | — | 0 |
| `miners-vs-validators-who-determines-gas-fees` | 951 | preserve | wordpress | — | — | — | 0 |
| `real-time-gas-fee-trackers-do-you-need-one` | 0 | gone(410) | wordpress | — | — | — | 0 |
| `real-time-gas-fee-tracking-why-its-crucial` | 758 | preserve | wordpress | — | — | — | 0 |
| `real-time-gas-tracker-crypto-monitor-eth-multi-chain-fees-instantly` | 2056 | preserve | wordpress | — | — | — | 0 |
| `scroll-transaction-fees` | 661 | preserve | wordpress | Y | — | — | 0 |
| `simple-strategies-for-predicting-gas-fee-spikes` | 0 | gone(410) | wordpress | — | — | — | 0 |
| `the-galactic-guide-to-top-100-public-blockchains` | 2208 | preserve | wordpress | — | — | — | 0 |
| `the-impact-of-gas-fees-on-decentralized-finance-defi` | 1367 | preserve | wordpress | — | — | — | 0 |
| `tips-for-managing-high-gas-fees` | 669 | preserve | wordpress | — | — | — | 0 |
| `title-understanding-transaction-costs-in-the-xrp-ledger` | 863 | preserve | wordpress | — | — | — | 0 |
| `top-blockchains-with-the-lowest-gas-fees` | 537 | consolidate | wordpress | — | — | — | 0 |
| `top-tools-for-monitoring-crypto-gas-fees` | 667 | preserve | wordpress | — | — | — | 0 |
| `understanding-eth-gas-fees-a-technical-overview` | 2122 | preserve | wordpress | — | — | — | 0 |
| `understanding-ethereum-gas-fees-what-you-need-to-know` | 1335 | preserve | wordpress | Y | — | — | 0 |
| `understanding-gas-and-storage-fees-on-aptos-blockchain` | 1061 | preserve | wordpress | Y | — | — | 0 |
| `understanding-gas-fees-the-basics` | 690 | preserve | wordpress | — | — | — | 0 |
| `understanding-gas-fees-what-you-need-to-know-in-2024` | 2880 | preserve | wordpress | — | — | — | 0 |
| `ways-to-reduce-your-gas-fees-when-trading-crypto` | 519 | consolidate | wordpress | — | — | — | 0 |
| `what-are-acala-network-gas-fees` | 610 | preserve | wordpress | — | — | — | 0 |
| `what-are-algorand-gas-fees` | 982 | preserve | wordpress | — | — | — | 0 |
| `what-are-alvey-network-gas-fees` | 1321 | preserve | wordpress | Y | — | — | 0 |
| `what-are-aptos-gas-fees` | 1276 | preserve | wordpress | — | Y | — | 0 |
| `what-are-arbitrum-gas-fees` | 786 | preserve | wordpress | Y | — | — | 0 |
| `what-are-astar-gas-fees` | 870 | preserve | wordpress | — | — | — | 0 |
| `what-are-aurora-gas-fees` | 1379 | preserve | wordpress | Y | — | — | 0 |
| `what-are-avalanche-gas-fees` | 1123 | preserve | wordpress | Y | — | — | 0 |
| `what-are-base-gas-fees` | 1090 | preserve | wordpress | Y | — | — | 0 |
| `what-are-berachain-gas-fees` | 342 | preserve | chain-generated | Y | Y | — | 0 |
| `what-are-binance-gas-fees` | 1112 | preserve | wordpress | Y | — | — | 0 |
| `what-are-bitcoin-gas-fees` | 1497 | preserve | wordpress | — | Y | — | 0 |
| `what-are-bitshares-gas-fees` | 952 | preserve | wordpress | — | — | — | 0 |
| `what-are-bittorrent-gas-fees` | 947 | preserve | wordpress | — | — | — | 0 |
| `what-are-blast-gas-fees` | 345 | preserve | chain-generated | Y | Y | — | 0 |
| `what-are-boba-gas-fees` | 767 | preserve | wordpress | Y | — | — | 0 |
| `what-are-cardano-gas-fees` | 1103 | preserve | wordpress | — | — | — | 0 |
| `what-are-celo-gas-fees` | 1187 | preserve | wordpress | — | — | — | 0 |
| `what-are-centrifuge-gas-fees` | 375 | consolidate | wordpress | — | — | — | 0 |
| `what-are-cosmos-gas-fees` | 782 | preserve | wordpress | — | — | — | 0 |
| `what-are-cronos-gas-fees` | 1214 | preserve | wordpress | — | — | — | 0 |
| `what-are-elastos-gas-fees` | 949 | preserve | wordpress | — | — | — | 0 |
| `what-are-ethereum-gas-fees` | 2213 | preserve | wordpress | Y | — | — | 0 |
| `what-are-fantom-gas-fees` | 1059 | preserve | wordpress | Y | — | — | 0 |
| `what-are-flare-gas-fees` | 738 | preserve | wordpress | Y | — | — | 0 |
| `what-are-harmony-gas-fees` | 972 | preserve | wordpress | Y | — | — | 0 |
| `what-are-hedera-gas-fees` | 724 | preserve | wordpress | — | — | — | 0 |
| `what-are-kava-gas-fees` | 1661 | preserve | wordpress | — | — | — | 0 |
| `what-are-klaytn-gas-fees` | 1115 | preserve | wordpress | — | — | — | 0 |
| `what-are-linea-gas-fees` | 345 | preserve | chain-generated | Y | Y | — | 0 |
| `what-are-mantle-gas-fees` | 343 | preserve | chain-generated | Y | Y | — | 0 |
| `what-are-moonbeam-gas-fees` | 800 | preserve | wordpress | — | — | — | 0 |
| `what-are-moonriver-gas-fees` | 1683 | preserve | wordpress | Y | — | — | 0 |
| `what-are-nano-gas-fees` | 851 | preserve | wordpress | — | — | — | 0 |
| `what-are-near-gas-fees` | 1084 | preserve | wordpress | — | — | — | 0 |
| `what-are-opbnb-gas-fees` | 343 | preserve | chain-generated | Y | Y | — | 0 |
| `what-are-optimism-gas-fees` | 739 | preserve | wordpress | — | — | — | 0 |
| `what-are-optimistic-rollups-gas-fees` | 1217 | preserve | wordpress | Y | — | — | 0 |
| `what-are-osmosis-gas-fees` | 919 | preserve | wordpress | Y | — | — | 0 |
| `what-are-palm-gas-fees` | 916 | preserve | wordpress | — | — | — | 0 |
| `what-are-plasma-gas-fees` | 1168 | preserve | wordpress | Y | — | — | 0 |
| `what-are-polkadot-dot-gas-fees` | 1435 | preserve | wordpress | — | — | — | 0 |
| `what-are-polygon-gas-fees` | 875 | preserve | wordpress | Y | — | — | 0 |
| `what-are-polygon-zkevm-gas-fees` | 1363 | preserve | wordpress | Y | — | — | 0 |
| `what-are-pulsechain-gas-fees` | 1031 | preserve | wordpress | — | — | — | 0 |
| `what-are-raiden-network-gas-fees` | 1039 | preserve | wordpress | Y | — | — | 0 |
| `what-are-ravencoin-gas-fees` | 308 | consolidate | wordpress | — | — | — | 0 |
| `what-are-scroll-gas-fees` | 1594 | preserve | wordpress | Y | — | — | 0 |
| `what-are-shibarium-gas-fees` | 1123 | preserve | wordpress | Y | — | — | 0 |
| `what-are-skale-gas-fees` | 1495 | preserve | wordpress | — | — | — | 0 |
| `what-are-solana-gas-fees` | 1475 | preserve | wordpress | — | — | — | 0 |
| `what-are-sonic-gas-fees` | 344 | preserve | chain-generated | Y | Y | — | 0 |
| `what-are-sui-gas-fees` | 1111 | preserve | wordpress | Y | — | — | 0 |
| `what-are-sx-network-gas-fees` | 954 | preserve | wordpress | Y | — | — | 0 |
| `what-are-syscoin-gas-fees` | 1264 | preserve | wordpress | Y | — | — | 0 |
| `what-are-tezos-gas-fees` | 1702 | preserve | wordpress | — | — | — | 0 |
| `what-are-thundercore-gas-fees` | 941 | preserve | wordpress | Y | — | — | 0 |
| `what-are-tron-gas-fees` | 1163 | preserve | wordpress | Y | — | — | 0 |
| `what-are-unichain-gas-fees` | 343 | preserve | chain-generated | Y | Y | — | 0 |
| `what-are-velas-gas-fees` | 1725 | preserve | wordpress | Y | — | — | 0 |
| `what-are-wanchain-gas-fees` | 1114 | preserve | wordpress | Y | — | — | 0 |
| `what-are-waves-gas-fees` | 734 | preserve | wordpress | — | — | — | 0 |
| `what-are-world-chain-gas-fees` | 347 | preserve | chain-generated | Y | Y | — | 0 |
| `what-are-xdai-chain-gas-fees` | 810 | preserve | wordpress | — | — | — | 0 |
| `what-are-zetachain-gas-fees` | 524 | consolidate | wordpress | — | — | — | 0 |
| `what-are-zk-rollups-gas-fees` | 1313 | preserve | wordpress | — | — | — | 0 |
| `what-are-zksync-era-gas-fees` | 342 | preserve | chain-generated | Y | Y | — | 0 |
| `what-influences-gas-fees-a-quick-guide` | 1022 | preserve | wordpress | — | — | — | 0 |
| `what-is-acala-blockchain` | 799 | preserve | wordpress | Y | — | — | 0 |
| `what-is-kadena-gas-fees` | 212 | consolidate | wordpress | — | — | — | 0 |
| `what-is-the-price-of-pulsechain` | 414 | consolidate | wordpress | — | — | — | 0 |
| `what-is-the-price-prediction-for-acala-in-2024-2025` | 523 | consolidate | wordpress | Y | — | — | 0 |
| `what-networks-are-layer-1-l1-or-layer-2-l2` | 562 | consolidate | wordpress | — | — | — | 0 |
| `what-newbies-should-know-about-gas-fees-in-cryptocurrency` | 803 | preserve | wordpress | — | — | — | 0 |
| `why-gas-fees-matter-a-beginners-guide` | 0 | gone(410) | wordpress | — | — | — | 0 |
| `xrp-gas-fees` | 709 | preserve | wordpress | — | — | — | 0 |

## 7. Alignment with your content plan

| Your recommendation | Audit finding |
| --- | --- |
| Update Arbitrum ranking URL | Confirmed: `/what-are-arbitrum-gas-fees` (+ Nova sibling) |
| Expand pending-tx post | Confirmed: thin 426w consolidate |
| ETH + gwei | Confirmed; watch ETH near-dupe cluster |
| Revive five empty posts | They are **410**, not redirects — rewrite in place |
| Don’t add more What-Are-X | 58 WP + 9 generated already; agree |
| Live data in posts | **Zero** embeds today — biggest content gap vs brands |
| Weekly gas report | Blocked on history storage approval (DESIGN §15) |

**Still needed from you for exact ranking picks:** GSC Pages export (URL, clicks, impressions, position) + Bing Pages if available. Until then, P0 above is the evidence-based queue.

---

## 8. Out of scope / not done

- No MDX/HTML content edits  
- No redirects changed for articles  
- No live widgets embedded in posts yet (Step B+ / separate content sprint)
