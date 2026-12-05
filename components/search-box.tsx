"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { filterSearchInput, sanitizeSearchQuery, SEARCH_QUERY_MAX_LENGTH } from "@/lib/search/sanitize";

export function SearchBox({
  defaultValue = "",
  large = false,
}: {
  defaultValue?: string;
  large?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(() => filterSearchInput(defaultValue));

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = sanitizeSearchQuery(query);
    setQuery(value);
    trackEvent("search_submit", {
      query: value || "(empty)",
      placement: large ? "home_hero" : "search_box",
    });
    router.push(value ? `/search?q=${encodeURIComponent(value)}` : "/search");
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className={`mx-auto flex w-full items-center rounded-full border border-line bg-surface shadow-sm transition focus-within:border-accent ${
        large ? "max-w-3xl p-2" : "max-w-xl p-1.5"
      }`}
    >
      <label className="sr-only" htmlFor="site-search">
        Search GasFees.org
      </label>
      <input
        id="site-search"
        name="q"
        type="search"
        value={query}
        maxLength={SEARCH_QUERY_MAX_LENGTH}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        inputMode="search"
        pattern={`[A-Za-z0-9\\s\\-_'",.?+]{0,${SEARCH_QUERY_MAX_LENGTH}}`}
        title="Letters, numbers, and basic punctuation only (max 80 characters)"
        onChange={(event) => setQuery(filterSearchInput(event.target.value))}
        onPaste={(event) => {
          event.preventDefault();
          const pasted = event.clipboardData.getData("text");
          setQuery(filterSearchInput(`${query}${pasted}`));
        }}
        placeholder="Search gas fees, chains, guides, tools..."
        className={`min-w-0 flex-1 bg-transparent px-5 text-foreground outline-none placeholder:text-muted ${
          large ? "h-14 text-lg" : "h-11 text-base"
        }`}
      />
      <button
        type="submit"
        className="rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:bg-accent-strong"
      >
        Search
      </button>
    </form>
  );
}
