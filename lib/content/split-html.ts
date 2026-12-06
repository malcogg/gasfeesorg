/**
 * Split article HTML near the midpoint on block boundaries so a mid-article
 * unit can sit between sections without breaking tags.
 */
export function splitHtmlAtMidpoint(html: string): { before: string; after: string } {
  const trimmed = html.trim();
  if (!trimmed) return { before: "", after: "" };

  const parts = trimmed.split(/(?=<h[2-6]\b|<p\b|<ul\b|<ol\b|<blockquote\b|<figure\b|<table\b)/i);
  if (parts.length < 4) {
    return { before: trimmed, after: "" };
  }

  const mid = Math.floor(parts.length / 2);
  return {
    before: parts.slice(0, mid).join(""),
    after: parts.slice(mid).join(""),
  };
}
