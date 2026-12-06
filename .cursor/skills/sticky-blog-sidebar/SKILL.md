---
name: sticky-blog-sidebar
description: >-
  Keep the blog article sidebar sticky while readers scroll long posts. Use when
  editing article layouts, affiliate sidebars, or any blog post chrome on
  gasfees.org redesign pages.
---

# Sticky blog sidebar

## Rule

On every redesign blog article (`app/[slug]/page.tsx`), the right-rail sidebar must stay visible while the reader scrolls the article body.

## Pattern

1. Use a **two-column grid** for article body + sidebar.
2. Do **not** set `items-start` on the grid if that collapses the sidebar column height — the sticky column must stretch with the row (default stretch), or use `align-self: start` only on the sticky child.
3. Put `sticky top-24 z-10` on a **wrapper** around the sidebar (clear of the sticky site header).
4. Do **not** rely on `position: fixed` for the rail — sticky keeps the rail in document flow and stops at the section end.
5. Apply this to **all** blog articles that render the redesign article layout, not only chain guides.

## Canonical markup

```tsx
<div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
  <div className="min-w-0">{/* Quick answer + article body */}</div>
  <div className="rd-article-sidebar lg:sticky lg:top-24 lg:z-10 lg:pb-16">
    <TrezorSidebar />
  </div>
</div>
```

## Gotchas

- `overflow: hidden` on an ancestor breaks sticky — avoid it on the article grid ancestors.
- Sticky on the card alone fails if the grid uses `items-start` and the column is only as tall as the card.
- Mobile: sticky is optional; stacking the sidebar after the body is fine.
