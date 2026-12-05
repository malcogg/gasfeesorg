# Phase 1 Verification Report

**Date:** 2026-12-05  
**Branch context:** `main` @ Phase 1 + local `redesign/skin-v1` for redesign Step 1  
**Redirect detail table:** [`phase-1-verification-redirects.md`](./phase-1-verification-redirects.md)

---

## (1) Final redirect table — single-hop confirmation

- **Source of truth:** `content/redirects-data.ts` (+ maps in `content/link-rewrites.ts`)
- **Wired by:** `next.config.ts` → `toNextConfigRedirects()` (trailing-slash variants expanded)
- **Rule count:** 93 logical rules (curated + legacy pages + category + tag + 2 catch-alls), each expanded to with/without trailing slash where applicable
- **Single-hop audit:** No destination points at another redirect source that would chain. **0 multi-hop issues found.**
- **No-ops (intentional identity maps for WP page paths that already match App Router):** `/glossary` → `/glossary`, `/terms-of-service` → `/terms-of-service` (still useful for trailing-slash / legacy normalization)
- **Catch-alls (last):** `/category/:path*` → `/topics/gas-fees`, `/tag/:path*` → `/topics/gas-fees`

Gone URLs (not redirects): five empty cleanup slugs return **HTTP 410** via `proxy.ts` (see `content/gone.ts`).

---

## (2) Category links — rewritten **and** redirected

| Layer | Behavior |
| --- | --- |
| **Content HTML rewrite** | `content/posts.ts` runs `resolveLegacyInternalPath()` on anchors. Simulated rewrite of imported WP HTML: **556 raw `/category/*` hrefs → 0 remaining** after rewrite. |
| **HTTP redirects** | Explicit category maps + `/category/:path*` catch-all for bookmarks, external backlinks, and any missed paths. |

**Conclusion:** In-content links are **rewritten** to topic/blockchain hubs (users never need the redirect). Redirects remain as a safety net for direct legacy URLs.

---

## (3) Affiliates config + URL report

**Config path:** `content/affiliates.ts` (not `config/affiliates.ts`)

| Partner | Category | Match host | Base |
| --- | --- | --- | --- |
| Trezor | hardware-wallet | `affil.trezor.io` | `https://affil.trezor.io/` |

**In-content Trezor affiliate URLs (from WP import):**

| Count | Unique URL pattern |
| --- | --- |
| 236 | Total `affil.trezor.io` hrefs |
| 13 | Unique URL variants |

Top variants (by frequency):

| Hits | URL |
| --- | --- |
| 66 | `https://affil.trezor.io/aff_c?offer_id=146&aff_id=9823&file_id=1103` |
| 39 | `...offer_id=235&aff_id=9823&file_id=1191` |
| 34 | `...offer_id=135&aff_id=9823&file_id=611` |
| 34 | `...offer_id=235&aff_id=9823` |
| 16 | `...file_id=1193` |
| 14 | `...file_id=1208` |
| 13 | `...file_id=1200` |
| 10 | `...file_id=1204` |
| ≤3 each | remaining file_id variants |

**Markup after Phase 1 rewrite:** all 236 marked with `rel="sponsored nofollow noopener"`, `target="_blank"`, `data-affiliate="trezor"`. Inline disclosure on articles that contain affiliates; site page at `/affiliate-disclosure`.

No other affiliate hosts found in the import (Cointelegraph RSS links are not affiliate config).

---

## (4) `old.gasfees.org` media — 200 vs 404 + migration plan

**Inventory:** **111 unique** `wp-content` media URLs referenced in imported posts (normalized to `https://old.gasfees.org/...`).

**HEAD/GET census (2026-12-05):**

| Status | Count |
| --- | --- |
| **200** | **0** |
| **403 Forbidden** | **111** |
| **404** | **0** |

`https://old.gasfees.org/` itself also returns **403**. Apex `gasfees.org/wp-content/...` likewise **403** (expected post-cutover).

**Implication:** Live article images cannot load from `old.gasfees.org` today. Placeholders already replace `<img>` in rendered HTML (`content/posts.ts`), which is why the site does not show broken images — but original media is **not** publicly reachable.

### Migration plan (recommended)

1. **Export** WP uploads from the old host/backups (S3, WP files, or hosting panel) — do not scrape the 403 CDN.
2. **Upload** to first-party storage (`/public/media/...` or R2/S3 + CDN).
3. **Map** old path → new path in a JSON manifest; update rewrite to point at first-party URLs.
4. **Serve** via `next/image` with explicit dimensions.
5. Only then remove/relax the migration announcement banner (per your rule).

Until step 5 is approved, keep placeholders + banner.

---

## (5) GTM / GA4 wiring + CWV impact

| Item | Status |
| --- | --- |
| GTM | `components/analytics/google-analytics.tsx` loads `gtm.js?id=` from `NEXT_PUBLIC_GTM_ID` (default `GTM-M2NF8SMJ`) + noscript iframe |
| dataLayer / gtag stub | Initialized before GTM loader |
| Direct GA4 `gtag('config')` | Only if `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set (optional; preferred path is configure GA4 **inside GTM**) |
| Search Console | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` → `metadata.verification.google` when set |

**CWV / JS impact (qualitative):**

- GTM is `afterInteractive` — does not block LCP HTML.
- Adds third-party main-thread work after hydration (typical GTM cost). Keep tags lean inside the container.
- Phase 1 did **not** add React Query to new surfaces beyond the existing global provider on `/charts` path (known debt to fix in redesign Step 2: scope Query to tracker islands only).
- Content pages remain mostly SSR HTML; affiliate click tracker is a tiny document listener.

**Not a substitute for field CWV:** Confirm in GSC/CrUX after deploy. Lab Lighthouse for redesign steps will be reported per gate.

---

## Sign-off

Phase 1 verification items (1)–(5) documented above. Redesign Step 1 proceeds behind `NEXT_PUBLIC_REDESIGN` with production flag **off**.
