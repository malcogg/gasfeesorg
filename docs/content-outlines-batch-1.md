# Batch 1 outlines (no final copy)

**Date:** 2026-12-05  
**Rule:** Do not invent fees, gas tokens, or product UI steps. Mark **[UNVERIFIED]** until checked against listed sources. Live widget placements assume `<LiveFee />` after Step A approval.

---

## 1. `/how-to-speed-up-or-cancel-a-pending-transaction`

| Field | Value |
| --- | --- |
| **Protect** | URL, title, H1, canonical unchanged (additive expand) |
| **Baseline body words** | 426 (2026-12-05) |
| **Target queries** | how can i speed up a pending transaction; cancel pending transaction MetaMask; stuck transaction nonce |
| **Status** | consolidate → expand in place |

### Answer box (draft intent — not final copy)

Stuck transactions are usually waiting on a higher-fee replacement or a nonce gap. You can often **speed up** by resubmitting the same nonce with a higher fee, or **cancel** by sending a 0-value transfer to yourself with that nonce — **[UNVERIFIED]** exact wallet labels/steps against MetaMask + Rabby docs before publish.

### Headings

1. Quick answer  
2. Why a transaction stays pending (nonce, fee too low, network congestion) — **[UNVERIFIED]** cite Ethereum.org / wallet docs  
3. Before you act: check explorer status  
4. Speed up in MetaMask  
5. Cancel in MetaMask (replacement tx)  
6. Speed up / cancel in Rabby  
7. When neither works (dropped txs, need to wait, bridge/L2 quirks) — **[UNVERIFIED]**  
8. How gas price relates (link gwei guide + live ETH fee)  
9. FAQ  
10. Related tools and guides  

### Facts to verify (sources)

| Claim area | Source to check |
| --- | --- |
| MetaMask speed up / cancel behavior | [MetaMask docs – how to speed up or cancel](https://support.metamask.io/) **[confirm exact article URL]** |
| Rabby equivalent | Rabby help center **[confirm URL]** |
| Nonce definition / replacement transactions | [ethereum.org](https://ethereum.org/en/developers/docs/transactions/) |
| Explorer links | Etherscan pending tx UI (no fee numbers invented) |

### Live widget / tools

- `<LiveFee chain="ethereum" />` under “How gas price relates” — hide if unavailable  
- Link `/charts`, `/gwei-tracking-guide`, `/what-are-ethereum-gas-fees`  

### Internal links

- `/charts`  
- `/gwei-tracking-guide`  
- `/what-are-ethereum-gas-fees`  
- `/blockchains/ethereum`  
- `/methodology` (estimates disclaimer)  

### FAQ (real questions — answers after verification)

1. What does “pending” mean on Etherscan?  
2. Will speeding up cost more?  
3. Can I cancel after it’s mined?  
4. Why did cancel fail?  
5. Does this work the same on Arbitrum/Base? **[UNVERIFIED — likely different; say so only after checking]**  

### Original assets

- Screenshots: MetaMask Speed up / Cancel dialogs; Rabby equivalent (capture ourselves; no stock)  
- Optional: anonymized explorer pending → replaced sequence  

---

## 2. `/what-are-opbnb-gas-fees`

| Field | Value |
| --- | --- |
| **Protect** | Prefer keep URL/H1 pattern; confirm live title/H1 before edit |
| **Baseline body words** | ~343 (generated template, 2026-12-05) |
| **Target queries** | que gas se usa en la red opbnb; opBNB gas token; opBNB gas fees |
| **Priority among thin nine** | **#1** |

### Answer box (intent)

opBNB fees are paid in **[UNVERIFIED: confirm native gas token from official opBNB / BNB Chain docs — do not assume]**. Costs are typically lower than L1 BNB Smart Chain for similar actions **[UNVERIFIED]**. Check the tracker when the chain is supported; otherwise wallet estimate wins.

### Headings

1. Quick answer — which token pays gas on opBNB **[must verify]**  
2. How opBNB fees work (L2 / relationship to BNB Chain) **[verify official docs]**  
3. Worked example: send cost using documented gas units × fee × token USD (*numbers from live cache or clearly labeled estimate; no invented gwei*)  
4. What changes the fee  
5. How to check fees (wallet + `/charts` if listed)  
6. opBNB vs BNB Smart Chain vs Ethereum (qualitative until data-backed)  
7. FAQ  
8. Sources / last reviewed  

### Facts to verify (sources)

| Claim | Source |
| --- | --- |
| Native gas token | Official opBNB docs / BNB Chain docs |
| Fee model (gas token, L1 data component if any) | Same + explorer docs |
| Chain ID / RPC | Official chain list |
| Bridge / ecosystem claims | Only if cited; otherwise omit |

### Live widget / tools

- `<LiveFee chain="opbnb" />` **only if** Step A/tracker supports opBNB with full or clearly labeled cost; else **omit** and link `/charts`  
- `/blockchains/opbnb` hub  
- `/methodology`  

### Internal links

- `/blockchains/opbnb`  
- `/what-are-binance-gas-fees`  
- `/blockchains/bnb-smart-chain`  
- `/charts`  
- `/topics/layer-2-rollups`  

### FAQ

1. What token pays gas on opBNB?  
2. Why is my wallet fee different from a website?  
3. Are opBNB fees always cheaper than BSC? **[UNVERIFIED]**  
4. Where do I see live opBNB fees?  

### Original assets

- Screenshot of wallet fee estimate on opBNB (our capture)  
- Table row from tracker if/when supported  

---

## 3. `comparing-gas-fees-ethereum-vs-binance-smart-chain` (revive)

| Field | Value |
| --- | --- |
| **Current** | HTTP **410** — empty body |
| **Target queries** | ethereum vs bsc gas fees; binance smart chain vs ethereum fees |
| **Ship rule** | Outline → draft → **then** remove 410 + sitemap + indexing requests |

### Answer box (intent)

Ethereum and BNB Smart Chain use different fee markets and gas tokens (**ETH** vs **[UNVERIFIED: BNB]**). Compare **like-for-like actions** (native send, token transfer, swap) using the same gas-unit assumptions; show live figures when cache has both chains; never claim a permanent “winner.”

### Headings

1. Quick answer  
2. Fee tokens and units (ETH/gwei vs BNB) — verify  
3. How we’ll compare (methodology link; 21k send etc.)  
4. Live comparison table (`<LiveFee>` ×2 or tracker deep link)  
5. When Ethereum can still be preferable (security / liquidity — careful, no hype)  
6. When BSC is usually cheaper for simple transfers **[data-dependent]**  
7. L2s change the story (point to Arbitrum/Base/opBNB — no rankings)  
8. FAQ  
9. Last reviewed + sources  

### Facts to verify (sources)

| Claim | Source |
| --- | --- |
| BSC gas token / fee model | BNB Chain docs |
| Ethereum EIP-1559 basics | ethereum.org |
| Gas units for compare | `content/gas-estimates.ts` + `/methodology` |
| Any “average” savings % | **Forbidden** unless from our stored history |

### Live widget / tools

- Side-by-side ETH + BSC when both OK in cache; hide either side if missing  
- `/charts`, `/methodology`, hubs for both chains  

### Internal links

- `/what-are-ethereum-gas-fees`  
- `/what-are-binance-gas-fees`  
- `/blockchains/ethereum`, `/blockchains/bnb-smart-chain`  
- `/charts`  

### FAQ

1. Is BNB the gas token on BSC?  
2. Can I compare a Uniswap swap to a Pancake swap fairly?  
3. Do L2s make this comparison obsolete?  

### Original assets

- Tracker screenshot dated  
- Methodology citation  

### Indexing (after content ships)

Request: `https://gasfees.org/comparing-gas-fees-ethereum-vs-binance-smart-chain` in GSC + Bing.

---

## 4. `/gwei-tracking-guide`

| Field | Value |
| --- | --- |
| **Protect** | URL, title, H1, canonical (additive) |
| **Baseline body words** | 846 |
| **Target queries** | complete guide to gwei right now; what is gwei; gwei to eth |

### Answer box (intent)

Gwei is a denomination of ether used for gas prices (1 gwei = 10⁻⁹ ETH) — **[verify ethereum.org]**. Tracking gwei helps you choose when to send; USD cost also needs gas used × ETH/USD.

### Headings

1. Quick answer: what gwei is  
2. Gwei ↔ wei ↔ ETH (converter; formula only, no fake market rates)  
3. Base fee vs priority fee (EIP-1559) — cite ethereum.org  
4. Worked example: gas used × gwei → ETH → USD (*USD from live price feed or labeled estimate*)  
5. Live Ethereum fee (`<LiveFee chain="ethereum" />`)  
6. How to track gwei (wallet, `/charts`, explorers)  
7. Common mistakes (confusing gwei with total USD fee)  
8. FAQ  
9. Last reviewed  

### Facts to verify (sources)

| Claim | Source |
| --- | --- |
| 1 gwei = 1e9 wei | ethereum.org / yellow paper primers |
| EIP-1559 components | ethereum.org developers docs |
| Wallet UI field names | MetaMask docs (screenshot) |

### Live widget / tools

- `<LiveFee chain="ethereum" />`  
- `/charts`  
- Link pending-tx guide for “fee too low”  

### Internal links

- `/what-are-ethereum-gas-fees`  
- `/how-to-speed-up-or-cancel-a-pending-transaction`  
- `/blockchains/ethereum`  
- `/methodology`  

### FAQ

1. Is lower gwei always better?  
2. Why is USD fee not “the gwei number”?  
3. Does gwei apply on all chains? **[No — explain per-chain units; verify]**  

### Original assets

- Simple converter widget later (out of scope for copy-only batch) or static formula table  
- Screenshot of wallet gas editor showing gwei  

---

## 5. `/what-are-arbitrum-gas-fees` (additive only)

| Field | Value |
| --- | --- |
| **Protect** | URL, title, H1, canonical **frozen** |
| **Baseline body words** | 786 |
| **Target queries** | arbitrum gas fees; gas fee arbitrium; gas fees on arbitrum net |

### Answer box (intent — refine, don’t replace H1 topic)

Arbitrum One fees are paid in **ETH** on Arbitrum **[UNVERIFIED — confirm official Arbitrum docs]**. A send cost should include L2 execution and L1 data components when we publish a **full** total; otherwise label execution-only (Step A rules).

### Additive sections (do not rewrite existing H1)

1. **Live Arbitrum send estimate** — `<LiveFee chain="arbitrum" />` after “intro” / new H2  
2. **Gas token** — short verified paragraph + link hub  
3. **Worked example** — methodology gas units × live fee; cite `/methodology`  
4. **How to read the tracker row** (full vs execution only)  
5. **FAQ** (visible)  
6. **Last reviewed** date + author already present — update date when shipping  

### Facts to verify (sources)

| Claim | Source |
| --- | --- |
| Gas token on Arbitrum One | [docs.arbitrum.io](https://docs.arbitrum.io/) |
| Fee components (L2 + L1) | Arbitrum gas / parent chain fee docs |
| Difference One vs Nova | Official docs — keep Nova on `/arbitrum-nova-gas-fees` |

### Live widget / tools

- `<LiveFee chain="arbitrum" />` near top after answer box  
- `/charts`, `/blockchains/arbitrum`, `/methodology`  
- Soft link `/arbitrum-nova-gas-fees` if discussing Nova  

### Internal links

- `/blockchains/arbitrum`  
- `/charts`  
- `/what-are-ethereum-gas-fees`  
- `/topics/layer-2-rollups`  
- `/arbitrum-nova-gas-fees`  

### FAQ

1. What token pays gas on Arbitrum?  
2. Why is Arbitrum sometimes not $0.00 even when “cheap”?  
3. Is Nova the same as One?  
4. Where is the live fee on GasFees.org?  

### Original assets

- Dated tracker screenshot for Arbitrum row  
- Optional: Arbiscan fee breakdown screenshot **[if UI still shows components]**  

---

## Batch process

1. You review outlines + send Bing Pages (and GSC when useful).  
2. Approve LiveFee proposal → implement on branch → preview.  
3. Write copy in batches of 3–5 with dated annotations in `CONTENT-AUDIT.md`.  
4. Revive comparing **only** in the same PR as its first real draft.  
5. Request indexing URLs listed in the change summary.
