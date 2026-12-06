/** Max length for site search queries (UI + URL). */
export const SEARCH_QUERY_MAX_LENGTH = 80;

/**
 * Allowed search characters: letters, numbers, spaces, and a small set of
 * punctuation useful for crypto terms (eip-1559, what's, L2, etc.).
 * Blocks HTML/script punctuation used in XSS or URL injection.
 */
const ALLOWED_CHAR_PATTERN = /[^a-zA-Z0-9\s\-_'",.?+]/g;

/**
 * Sanitize a search query for safe use in UI, URLs, and matching.
 * Strips disallowed characters, collapses whitespace, and truncates.
 */
export function sanitizeSearchQuery(raw: unknown): string {
  if (typeof raw !== "string") return "";

  const withoutControls = raw
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(ALLOWED_CHAR_PATTERN, "");

  return withoutControls.replace(/\s+/g, " ").trim().slice(0, SEARCH_QUERY_MAX_LENGTH);
}

/** Filter keystrokes / paste for controlled inputs (keeps trailing space while typing). */
export function filterSearchInput(raw: string): string {
  const withoutControls = raw
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(ALLOWED_CHAR_PATTERN, "");

  return withoutControls.replace(/ {2,}/g, " ").slice(0, SEARCH_QUERY_MAX_LENGTH);
}

export function isSafeSearchQuery(raw: string): boolean {
  return sanitizeSearchQuery(raw) === raw.trim().slice(0, SEARCH_QUERY_MAX_LENGTH);
}
