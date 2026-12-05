# Tracking audit (report only)

**Date:** 2026-12-05  
**Scope:** Repo + production HTML probes. **No code or GTM container changes.**  
**GTM container ID in code:** `GTM-M2NF8SMJ` ([`components/analytics/google-analytics.tsx`](components/analytics/google-analytics.tsx))  
**GA4 Measurement ID (user console):** `G-9PL7Y3LZ9X` — **not** hardcoded in the repo; optional via `NEXT_PUBLIC_GA_MEASUREMENT_ID`.

---

## 1. What exists in the repo

### GTM / gtag loaders

| Item | Location | Notes |
| --- | --- | --- |
| `dataLayer` init + `gtag` stub | `components/analytics/google-analytics.tsx` | `afterInteractive` |
| `gtm.js?id=GTM-M2NF8SMJ` | same | Override: `NEXT_PUBLIC_GTM_ID` |
| GTM noscript iframe | same | |
| Optional direct `gtag('config', MEASUREMENT_ID)` | same | Only if `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set — **risk of double pageviews** if GA4 is also configured inside GTM |
| Root mount | `app/layout.tsx` | `<GoogleAnalytics />` + `<CtaClickTracker />` |

**Production check (2026-12-05):** homepage HTML contains `googletagmanager` / `gtm.js` / `GTM-M2NF8SMJ` and noscript `ns.html`. No Clarity strings. No `web-vitals` strings. No Consent Mode strings in first-party HTML.

### GTM container export

**Not available in-repo.** Tags, triggers, and variables inside `GTM-M2NF8SMJ` must be reviewed in the GTM UI (Admin → Export container) or Preview. This audit covers **first-party code only**.

### First-party `trackEvent` / `dataLayer.push`

Central helper: [`lib/analytics/events.ts`](lib/analytics/events.ts)

Allowed TypeScript names today:

- `affiliate_click`
- `calculator_use`
- `tracker_interaction`
- `search_submit`
- `cta_click`

Behavior: prefers `window.gtag('event', …)`; else `dataLayer.push({ event, … })`. Strips empty params. **No email fields** in the typed API.

| Call site | Event | Params sent |
| --- | --- | --- |
| `components/affiliate/affiliate-click-tracker.tsx` | `affiliate_click` | `partner`, `placement: "html_content"`, `href` |
| `components/affiliate/affiliate-link.tsx` | `affiliate_click` | `partner`, `placement`, `href` |
| `components/search-box.tsx` | `search_submit` | `query`, `placement` |
| `components/analytics/cta-click-tracker.tsx` | `cta_click` | `cta` (from `data-cta`), `href` |
| `components/gas-tracker/gas-fees-table.tsx` | `tracker_interaction` | `action` (`sort`, filter-ish), `sort_key`, extras |
| `components/redesign/gas-tracker.tsx` | `tracker_interaction` | same pattern |
| `app/tools/aptos-gas-fee-calculator/aptos-calculator.tsx` | `calculator_use` | `calculator: "aptos"`, **raw** `instruction_gas`, `storage_gas`, `payload_size`, `estimated_apt` |

Unused helper: `components/analytics/track-on-mount.tsx` (**not imported** anywhere).

**Not in production / main:** `share_click` (WIP only on unfinished `feat/quick-answer-share-row` stash — not shipped).

### Third-party beyond GTM

| Script | Status |
| --- | --- |
| Microsoft Clarity | **Absent** in repo and production HTML |
| web-vitals RUM | **Absent** |
| Consent CMP / Consent Mode v2 | **Absent** in first-party code |
| Other pixels | None found in repo |

---

## 2. App Router pageviews

| Check | Finding |
| --- | --- |
| First load | Relies on GTM/GA4 default config when the container loads — **not** a custom `page_view` push in Next code |
| Client-side route change | **No** `usePathname` / `useEffect` pageview listener in the app. Soft navigations likely **under-count** unless a GTM History Change trigger exists in the container (unknown without GTM export) |
| Double fire | Possible **if** `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set in Vercel **and** GTM also fires a GA4 Config tag |

**Mark:** `page_view` on route change → **missing** in repo (**partial** only if GTM History Change is configured — verify in Preview).

---

## 3. Target event matrix

| Target event | Status | Notes |
| --- | --- | --- |
| `page_view` on route change | **missing** (repo) | Confirm GTM History Change |
| `affiliate_click` (partner, placement, page_path, destination) | **partial** | Present; uses `href` not `destination`; **no `page_path`** |
| `outbound_click` | **missing** | |
| `search` | **partial** | Fires as `search_submit` with `query` (not GA4 recommended name `search` / `search_term`) |
| `tool_use` | **partial** | Fires as `calculator_use`; sends **raw numeric inputs** (target: categories only) |
| `tracker_interaction` | **partial** | Present for sort/filter-style actions; confirm full action set vs target (`chain_select`, `refresh`, etc.) |
| `widget_chain_switch` | **missing** | Homepage widget has no `trackEvent` |
| `share_click` | **missing** (prod) | Designed; not on `main` |
| `copy_link` | **missing** | |
| `embed_copy` | **missing** | |
| `alert_signup_start` / `alert_signup_success` | **missing** | Alert UI not integrated; correct that no email is sent today |
| `cta_click` | **partial** | Global listener on `[data-cta]`; sparse `data-cta` attributes in templates |
| `theme_toggle` | **missing** | Toggle exists; no analytics |
| `not_found` | **missing** | 410/404 pages do not push events |
| Web vitals (LCP, CLS, INP) | **missing** | |
| `scroll` | **unknown / GTM** | Not in repo; may use GA4 enhanced measurement inside GTM |

---

## 4. PII / sensitive params

| Risk | Finding |
| --- | --- |
| Email in events | **None** found in first-party pushes |
| Search query | Sent as `query` on `search_submit` — not email; can still be sensitive free text |
| Calculator | Sends raw gas/payload numbers — not PII, but denser than “categories only” |
| Affiliate | Sends full `href` (affiliate URLs) — expected for revenue debugging |

---

## 5. GA4 custom dimensions & key events (to register)

**Custom dimensions (event-scoped) to register when params are standardized:**

`partner`, `placement`, `page_path`, `destination`, `chain`, `tool_name`, `network`, `action`, `form_location`, `cta` / `label`

**Mark as key events (when implemented):**

`affiliate_click`, `embed_copy`, `alert_signup_success`

**Consent today:** none in app. Privacy page is still placeholder copy. For EEA/UK/CH + future Clarity: Consent Mode v2 + banner required before analytics/Clarity cookies.

**GA4 ↔ GSC:** link in GA4 Admin (console task; not in repo).

**AI referral segment:** create channel/segment for `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`, and `utm_source=chatgpt.com`.

---

## 6. How to verify (GTM Preview + GA4 DebugView)

1. **GTM → Preview →** `https://gasfees.org`  
2. Hard refresh; confirm **GTM container loaded** once.  
3. Click an in-article Trezor / `data-affiliate` link → expect `affiliate_click` (or GTM tag mapped from that dataLayer event).  
4. Submit site search → `search_submit`.  
5. Click an element with `data-cta` → `cta_click`.  
6. On `/charts`, sort/filter → `tracker_interaction`.  
7. Soft-navigate Home → Blog → Article **without** full reload → watch for a **second** page_view; if none, History Change is missing.  
8. **GA4 → Admin → DebugView** (with GTM Preview linked or GA Debugger) → confirm params; ensure no email fields.  
9. Console: `dataLayer` — inspect pushes; compare count of page_view / config hits to avoid duplicates.  
10. If Vercel has `NEXT_PUBLIC_GA_MEASUREMENT_ID`, disable either direct config **or** GTM GA4 Config so only one fires.

---

## Prioritized fix list (small scopes — do not implement until approved)

| P | Fix |
| ---: | --- |
| 1 | Export/review GTM container; document every tag/trigger; confirm single GA4 Config + History Change page_view |
| 2 | Add App Router `page_view` helper **or** rely solely on GTM History Change (pick one; avoid doubles) |
| 3 | Normalize `affiliate_click` params to `partner`, `placement`, `page_path`, `destination`; register key event |
| 4 | Rename/align `search_submit` → GA4 `search` + `search_term` (keep sanitization) |
| 5 | Soften `calculator_use` → `tool_use` with categories only (no raw inputs) |
| 6 | Add `widget_chain_switch` on homepage widget |
| 7 | Ship `share_click` / copy with share row (after Quick answer PR approval) |
| 8 | `not_found` on 404/410 templates |
| 9 | Optional: `web-vitals` → GA4; outbound_click; scroll via enhanced measurement audit |
| 10 | Consent Mode v2 + privacy copy **before** Clarity |

**Out of scope until you decide:** editing GTM live, adding Clarity, sending any alert emails.
