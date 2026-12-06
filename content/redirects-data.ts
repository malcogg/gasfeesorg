import {
  categoryPathDestinations,
  legacyPageDestinations,
  tagPathDestinations,
} from "./link-rewrites";

export type RedirectData = {
  source: string;
  destination: string;
  permanent: boolean;
  reason: string;
};

const curatedRedirects: RedirectData[] = [
  {
    source: "/aptos-gas-fees-calculator-advanced",
    destination: "/tools/aptos-gas-fee-calculator",
    permanent: true,
    reason: "Move calculator into the tools IA while preserving the old WordPress utility URL.",
  },
  {
    source: "/gas-fees-chart",
    destination: "/charts",
    permanent: true,
    reason: "Move beta chart page into the chart/tracker hub.",
  },
  {
    source: "/books-%f0%9f%93%9a",
    destination: "/blog",
    permanent: true,
    reason: "Retire unused WordPress books page into the blog index.",
  },
];

function mapToRedirects(map: Record<string, string>, reason: string): RedirectData[] {
  return Object.entries(map).map(([sourcePath, destination]) => ({
    source: `/${sourcePath}`,
    destination,
    permanent: true,
    reason,
  }));
}

const taxonomyCatchAlls: RedirectData[] = [
  {
    source: "/category/:path*",
    destination: "/topics/gas-fees",
    permanent: true,
    reason: "Fallback for unmapped WordPress category archives.",
  },
  {
    source: "/tag/:path*",
    destination: "/topics/gas-fees",
    permanent: true,
    reason: "Fallback for unmapped WordPress tag archives.",
  },
];

function dedupeBySource(rules: RedirectData[]) {
  const seen = new Set<string>();
  const output: RedirectData[] = [];

  for (const rule of rules) {
    const key = rule.source.replace(/\/$/, "") || "/";
    if (seen.has(key)) continue;
    seen.add(key);
    output.push({ ...rule, source: key === "/" ? "/" : key });
  }

  return output;
}

/**
 * Single source of truth for permanent redirects.
 * Safe for next.config.ts (no path aliases, no Zod).
 */
export const redirectRules = dedupeBySource([
  ...curatedRedirects,
  ...mapToRedirects(legacyPageDestinations, "Map legacy WordPress pages to current App Router destinations."),
  ...mapToRedirects(categoryPathDestinations, "Replace WordPress category archives with curated topic or blockchain hubs."),
  ...mapToRedirects(tagPathDestinations, "Replace WordPress tag archives with curated hubs."),
  ...taxonomyCatchAlls,
]);

export function toNextConfigRedirects() {
  return redirectRules.flatMap((rule) => {
    const source = rule.source.replace(/\/$/, "") || "/";
    const { destination, permanent } = rule;

    if (source.includes(":")) {
      return [{ source: rule.source, destination, permanent }];
    }

    if (source === "/") {
      return [{ source: "/", destination, permanent }];
    }

    return [
      { source, destination, permanent },
      { source: `${source}/`, destination, permanent },
    ];
  });
}
