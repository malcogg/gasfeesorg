/**
 * Slugs that must return HTTP 410 Gone.
 * Empty WordPress cleanup posts with no suitable replacement page.
 */
export const goneSlugs = [
  "how-gas-fees-affect-your-crypto-investments",
  "real-time-gas-fee-trackers-do-you-need-one",
  "simple-strategies-for-predicting-gas-fee-spikes",
  "comparing-gas-fees-ethereum-vs-binance-smart-chain",
  "why-gas-fees-matter-a-beginners-guide",
] as const;

export type GoneSlug = (typeof goneSlugs)[number];

export const goneSlugSet = new Set<string>(goneSlugs);

export function isGoneSlug(slug: string) {
  return goneSlugSet.has(slug);
}
