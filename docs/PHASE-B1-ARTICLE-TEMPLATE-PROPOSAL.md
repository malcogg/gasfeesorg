# Phase B1 — Article template design proposal

**Status:** Proposal only — **do not build until approved.**  
**Flag:** Behind `NEXT_PUBLIC_REDESIGN` for new chrome; URL/H1/title/canonical unchanged unless you approve a specific exception.  
**Tokens:** Classes under `html[data-redesign="true"]` only; CSS variables from `app/redesign.css`; no hex; no `--gas-*` except future LiveFee states.

---

## 1. Page order (redesign article)

1. Full-bleed hero / H1 (existing `ArticleHero` — keep H1 text)  
2. **Byline row:** author (placeholder until you supply identity), published, **Last reviewed**, reading time  
3. **Quick answer** `<aside>` (if `quickAnswer` set)  
4. Hairline (`1px var(--line)`)  
5. **Share row**  
6. Hairline  
7. **TOC** (only if ≥3 H2/H3)  
8. Body (existing HTML/MDX), with mid-article affiliate unit already shipping  
9. **Sources** (from frontmatter; omit section if empty)  
10. **FAQ** (only if `faq[]` non-empty and visible)  
11. Author box → editorial + corrections links  
12. Related reading (topic/chain match)  
13. Newsletter CTA — **UI only / coming soon** (B8)  
14. Affiliate disclosure (above-the-fold note if `affiliate` or detected links; full block remains)

Legacy (flag off): unchanged shell; no Quick answer / share chrome.

---

## 2. Content model (Zod + single loader)

Extend [`lib/content/schemas.ts`](../lib/content/schemas.ts) (optional fields; existing posts keep working):

| Field | Type | Notes |
| --- | --- | --- |
| `title`, `slug`, `description` | string | description ← seo.description / excerpt |
| `quickAnswer` | string? | HTML or plain; **never auto-filled** |
| `author` | string \| `{ name, slug?, role? }` | Placeholder `Editorial Team` until you supply real identity |
| `datePublished` | string | existing `publishedAt` |
| `dateUpdated` | string | existing `updatedAt`; **only bump on material edits** |
| `lastReviewed` | string? | New; display “Last reviewed” |
| `topics[]`, `chains[]` | string[] | Derived from categories/tags initially |
| `sources[]` | `{ title, url, publisher?, accessed? }[]` | Empty until editorial fill |
| `faq[]` | `{ q, a }[]` | Empty until real Q&A |
| `liveFee` | chain slug \| null | Wires to `<LiveFee>` after B4 |
| `affiliate` | boolean | Or infer from links |
| `status` | `draft \| published \| needs-review` | Map cleanup → needs-review/noindex rules later |
| `canonicalOverride` | string? | Rare |

**Migration (no bulk rewrite):**

1. Keep WP JSON + `chain-posts.ts` as sources.  
2. Loader maps old fields → new schema with defaults (`status: published` for preserve; `quickAnswer` unset except when you approve text).  
3. Optional later: MDX under `content/posts/*.mdx` with same schema; **same `/[slug]` routes**.  
4. Do **not** invent quickAnswers for 114 posts in B1 build — ship UI + 9 chain extracts only if you re-approve that extraction (or wait for Batch 1 copy).

---

## 3. Quick answer (tokens)

- Server component; render iff `quickAnswer` non-empty.  
- Box: `background: var(--surface)`; `border: 1px solid var(--line)`; `border-left: 3px solid var(--accent-cyan)`; `border-radius: var(--radius-card)`.  
- Label + links: `var(--accent-cyan)`; body: `var(--foreground)`.  
- Target length 40–60 words when writing copy (editorial).

**Contrast (prior check):** cyan/fg on surface pass AA in both themes; avoid muted on `--surface-alt`.

---

## 4. Share row

| Network | Intent URL pattern (verify at build) |
| --- | --- |
| X | `https://twitter.com/intent/tweet?url=&text=` |
| Telegram | `https://t.me/share/url?url=&text=` |
| Reddit | `https://www.reddit.com/submit?url=&title=` |
| LinkedIn | `https://www.linkedin.com/sharing/share-offsite/?url=` |
| Copy | Clipboard + aria-live “Link copied” |
| Native | `navigator.share` when available |

- Canonical only: `absoluteUrl(/${slug})` — **no UTM**.  
- Buttons: 40px / 44px touch; `radius: var(--radius-control)`; idle `var(--muted)`; hover `bg var(--surface-alt)` + `color var(--foreground)`; focus `2px var(--accent-cyan)`.  
- Hairlines: `1px var(--line)`.  
- Client island **only** for copy/native.  
- `dataLayer` event `share_click` `{ network, path }`.  
- Inline SVG icons; license note in `DESIGN.md` (e.g. Lucide / Heroicons MIT).

*(Prior WIP used Facebook instead of Telegram — brief wins: Telegram, no Facebook.)*

---

## 5. Reading aids

- **Reading time:** `Math.ceil(words / 200)` from stripped body.  
- **TOC:** collect H2/H3 from HTML; show if ≥3; sticky optional later.  
- **Heading anchors:** `id` slugify on H2/H3 in a sanitizing pass (SSR).

---

## 6. Trust / related / links / images

- Dates: show Published + Last reviewed + Updated only if `dateUpdated ≠ datePublished` and material.  
- Sources list from frontmatter.  
- Author box: placeholder “GasFees.org Editorial Team” + link `/editorial-policy`; corrections page stub or link until B6.  
- Related: filter posts sharing `topics`/`chains`; require hub + tool + ≥1 guide links in template checklist (soft for old posts).  
- Stale `/category/*`: already 0 after rewrite — re-count in B1 PR; redirects stay.  
- Images: keep placeholders until media migration; propose `next/og` branded template (title + chain + site) as **follow-up PR**, not blocking B1 chrome.  
- Report `old.gasfees.org` 200/404 again before removing migration banner (prior: 111×403).

---

## 7. Gates for the B1 build PR (when approved)

- Branch + preview  
- Lighthouse before/after: home, 1 article, 1 hub, `/charts`, `/blog`  
- Crawl diff: titles/H1/canonical/JSON-LD unchanged on articles except intentional additions (no title/H1 edits)  
- Contrast table both themes  
- Start `CHANGELOG-CONTENT.md`  
- Protected pages: re-record baselines before any additive copy  

---

## 8. Explicit non-goals in B1

- LiveFee embed (B4)  
- Writing Batch 1 article copy  
- ETH 301 consolidations  
- MDX bulk migration  
- Newsletter backend  
- Replacing Mr. GasMan in JSON until you supply identity (UI can say “Editorial Team” while schema migration is planned)

---

## Approval checklist for you

- [ ] Accept page order and token styling  
- [ ] Accept Zod field list + no bulk quickAnswers  
- [ ] Accept share networks (X, Telegram, Reddit, LinkedIn + copy/native)  
- [ ] Author placeholder wording until real identity  
- [ ] Proceed to implement B1 on a branch  

Reply with edits or “approved to build B1.”
