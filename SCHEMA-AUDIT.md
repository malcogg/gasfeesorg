# Schema + AI access audit (report only)

**Date:** 2026-12-05  
**Scope:** Production HTML samples + [`lib/seo/schema.ts`](lib/seo/schema.ts) + robots/UA probes. **No code changes.**  
**External validators:** Rich Results Test / validator.schema.org were **not** run interactively in this pass — structural review below; please run those tools on the URLs listed and paste errors if you want them closed out.

---

## 1. JSON-LD by template (production 2026-12-05)

Source helpers: [`lib/seo/schema.ts`](lib/seo/schema.ts), page mounts as noted.

### Home `/`

| Block | Present | Gaps vs target |
| --- | --- | --- |
| `WebSite` + `SearchAction` | Yes | **No `@id`**; SearchAction target `/search?q={search_term_string}` |
| `Organization` | Yes | **No `@id`**, **no `sameAs`**, no logo |
| Article / FAQ / WebApplication | No | N/A |

Approx SSR text: ~754 words visible without JS. `data-redesign="true"`.

### Article `/what-are-ethereum-gas-fees`

| Block | Present | Gaps |
| --- | --- | --- |
| `Article` | Yes | `headline`, `description`, `datePublished`, `dateModified`, `author` (Person name only), `publisher` (Organization name only), `mainEntityOfPage` URL string |
| | | **No `@id` graph**, publisher **does not `@id`-reference** Organization, **no `image`**, author is persona **“Mr. GasMan”** |
| `BreadcrumbList` | Yes | Home → Blog → title |
| FAQPage | No | OK unless visible FAQ exists (Quick answer box not shipped on main) |

`datePublished=2023-12-09…`, `dateModified=2025-06-03…` (from WP import `updatedAt`).

Approx SSR: ~2870 words — **full article HTML server-rendered**.

### Blockchain hub `/blockchains/ethereum`

| Block | Present | Notes |
| --- | --- | --- |
| `BreadcrumbList` | Yes | |
| `FAQPage` | Yes | 2 Qs; **matches visible FAQ** (`feeModel`, `chainType`) |
| Organization / WebSite | No on page | Rely on home only |

### Topic hub `/topics/gas-fees`

| Block | Present | Notes |
| --- | --- | --- |
| `BreadcrumbList` | Yes | |
| `FAQPage` | Yes | Qs from `description` + `intent`; **visible FAQ section matches** |

### Tracker `/charts`

| Block | Present |
| --- | --- |
| JSON-LD | **None** |
| WebApplication | **Missing** |

### Tool `/tools/aptos-gas-fee-calculator`

| Block | Present | Gaps |
| --- | --- | --- |
| `BreadcrumbList` | Yes | |
| `WebApplication` | Yes | name, url, `applicationCategory: FinanceApplication`, `operatingSystem: Web`, description — **no `offers`**, no `isAccessibleForFree` |

### Trust `/about`

| JSON-LD | **None** |

### Other trust pages (`/privacy-policy`, `/methodology`, …)

Not separately fetched this pass; code review shows **no** JsonLd helpers on those routes (metadata only).

---

## 2. Markup vs visible content / quality flags

| Flag | Severity | Detail |
| --- | --- | --- |
| Author persona “Mr. GasMan” | Medium | Schema Person name is a character, not a legal/real byline. Target asked for real named author or Organization. |
| Missing Article `image` | Medium | Placeholders replace WP images in HTML; schema correctly omits fake images — good — but no real image entity yet |
| FAQ on hubs | Low | Matches visible FAQ; thin answers (fee model / intent strings) — honest but sparse |
| `/charts` no WebApplication | Medium | Live tool page without application schema |
| No stable `@id` graph | Medium | WebSite / Organization / Article / publisher not linked |
| No `sameAs` | Low | No social/profile URLs in Organization |
| Chain-generated `updatedAt: "2026-12-05"` | Medium | See §3 — can look like a content update when only the constant changes |

**No fabricated Review / aggregateRating** found.

---

## 3. How `dateModified` is derived

| Source | Derivation | Build-falsifiable? |
| --- | --- | --- |
| WP articles | `post.updatedAt` from [`docs/migration/import/wordpress-posts.json`](docs/migration/import/wordpress-posts.json) → `articleSchema` | **No** on routine Next build — only if import JSON is rewritten |
| Chain-generated posts | Hardcoded `updatedAt: "2026-12-05"` in [`content/chain-posts.ts`](content/chain-posts.ts) | **Yes** — editing that string or regenerating without editorial change updates `dateModified` for all nine |
| Sitemap `lastModified` | Same `post.updatedAt` / static dates in [`app/sitemap.ts`](app/sitemap.ts) | Static route dates are also hardcoded calendar days |

**Rule to hold:** bump `updatedAt` only when visible content changes.

---

## 4. Schema Markup Validator / Rich Results

**Not executed** against Google’s UI in this environment.

**Recommended manual URLs:**

1. `https://gasfees.org/`  
2. `https://gasfees.org/what-are-ethereum-gas-fees`  
3. `https://gasfees.org/blockchains/ethereum`  
4. `https://gasfees.org/tools/aptos-gas-fee-calculator`  
5. `https://gasfees.org/charts` (expect little/no rich-result eligibility)

Paste errors/warnings back for a follow-up fix pass.

---

## 5. AI access

### 5.1 Production `robots.txt` (served)

```text
User-Agent: *
Allow: /
Disallow: /docs/
Disallow: /api/
Disallow: /preview/

Sitemap: https://gasfees.org/sitemap.xml
```

Source: [`app/robots.ts`](app/robots.ts). **No per-bot allow/disallow.** Wildcard `*` therefore **allows** all listed AI agents unless a WAF blocks them.

| Token | Role (per operator docs / 2026 summaries) | robots.txt effect here |
| --- | --- | --- |
| OAI-SearchBot | ChatGPT search indexing | Allowed via `*` |
| ChatGPT-User | User-initiated fetches (robots may not apply) | Allowed via `*` |
| GPTBot | OpenAI training | Allowed via `*` |
| PerplexityBot | Perplexity search indexing | Allowed via `*` |
| Perplexity-User | User-initiated (often ignores robots) | Allowed via `*` |
| ClaudeBot | Anthropic training | Allowed via `*` |
| Claude-SearchBot | Claude search indexing | Allowed via `*` |
| Claude-User | User-initiated | Allowed via `*` |
| Google-Extended | Control token for Gemini training/grounding (crawl still Googlebot) | No explicit rule; Googlebot allowed |
| Applebot-Extended | Apple AI / extended | Allowed via `*` |
| CCBot | Common Crawl | Allowed via `*` |

**Verify names against:** [OpenAI bots](https://developers.openai.com/api/docs/bots), Anthropic crawler docs, Perplexity bot JSON, Google-Extended documentation.

**Your decision pending:** whether to keep training crawlers (GPTBot, ClaudeBot, CCBot, Google-Extended opt-out) allowed. Search/answer bots are currently allowed — good for visibility if that is the intent.

### 5.2 WAF / bot protection curl tests

Hompage + article with each UA as `User-Agent` (2026-12-05):

| User-Agent | `/` | `/what-are-ethereum-gas-fees` |
| --- | ---: | ---: |
| OAI-SearchBot | 200 | 200 |
| ChatGPT-User | 200 | 200 |
| GPTBot | 200 | 200 |
| PerplexityBot | 200 | 200 |
| Perplexity-User | 200 | 200 |
| ClaudeBot | 200 | 200 |
| Claude-SearchBot | 200 | 200 |
| Claude-User | 200 | 200 |
| Google-Extended | 200 | 200 |
| Applebot-Extended | 200 | 200 |
| CCBot | 200 | 200 |
| Googlebot | 200 | 200 |

No 403/401/challenge observed on these simple GETs. **Cannot prove** absence of browser-only bot fights (JS challenges) from curl alone; Vercel project Firewall / Bot Management should still be checked in the Vercel dashboard.

### 5.3 SSR article text

Article HTML includes full body text in the initial response (~2.8k words on the Ethereum sample). Tracker widgets hydrate client-side for live numbers; guides are not JS-gated.

### 5.4 `llms.txt`

**Does not exist** under `public/` or app routes.

**Optional / low priority proposal (do not add until you ask):** a short `/llms.txt` listing `/`, `/charts`, `/methodology`, top hubs, and P0 guides. No strong evidence major products require it.

---

## Prioritized fix list (small scopes — approve before build)

| P | Fix |
| ---: | --- |
| 1 | Add stable `@id` for Organization + WebSite; reference them from Article `publisher` |
| 2 | Add `WebApplication` (free) on `/charts`; tighten Aptos tool with `isAccessibleForFree` |
| 3 | Replace or dual-mark author: real person / Organization; keep display name policy explicit |
| 4 | Stop blanket `updatedAt` bumps on chain posts; set per editorial edit |
| 5 | Add Organization `sameAs` when profiles exist; logo URL when ready |
| 6 | Article `image` only after first-party media migration |
| 7 | BreadcrumbList on trust pages if desired; low priority |
| 8 | robots.txt: **your call** on training vs search bots — implement explicit `User-agent` blocks only after you choose |
| 9 | Optional `llms.txt` — minutes, low expectation |
| 10 | Run Rich Results Test; fix only real errors |

**Do not change AI crawler policy until you decide.** Current default = allow all via `*`.
