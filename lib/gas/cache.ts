import { gasEstimateAssumptions } from "@/content/gas-estimates";
import type { GasFeeQuote, GasTrackerResponse } from "@/lib/gas/types";

type CacheEntry = {
  payload: GasTrackerResponse;
  fetchedAtMs: number;
};

let memoryCache: CacheEntry | null = null;
let inflight: Promise<GasTrackerResponse> | null = null;

export function getCachedGasTracker(): CacheEntry | null {
  return memoryCache;
}

export function setCachedGasTracker(payload: GasTrackerResponse) {
  memoryCache = {
    payload,
    fetchedAtMs: Date.now(),
  };
}

export function markQuoteFreshness(quote: GasFeeQuote, nowMs = Date.now()): GasFeeQuote {
  const age = nowMs - new Date(quote.updatedAt).getTime();
  const freshness = age <= gasEstimateAssumptions.freshness.liveMaxAgeMs ? "live" : "stale";
  return { ...quote, freshness };
}

export function applyFreshnessToPayload(payload: GasTrackerResponse, nowMs = Date.now()): GasTrackerResponse {
  return {
    ...payload,
    chains: payload.chains.map((chain) => markQuoteFreshness(chain, nowMs)),
  };
}

/** Deduplicate concurrent refreshes; return cache if still within refresh interval. */
export async function getOrRefreshGasTracker(
  refresh: () => Promise<GasTrackerResponse>,
): Promise<GasTrackerResponse> {
  const now = Date.now();
  if (
    memoryCache &&
    now - memoryCache.fetchedAtMs < gasEstimateAssumptions.freshness.refreshIntervalMs
  ) {
    return applyFreshnessToPayload(memoryCache.payload, now);
  }

  if (inflight) {
    return inflight;
  }

  inflight = (async () => {
    try {
      const payload = await refresh();
      setCachedGasTracker(payload);
      return applyFreshnessToPayload(payload);
    } finally {
      inflight = null;
    }
  })();

  try {
    return await inflight;
  } catch (error) {
    if (memoryCache) {
      return applyFreshnessToPayload(memoryCache.payload);
    }
    throw error;
  }
}

/** Homepage: omit error rows and quotes older than omit threshold. */
export function filterHomepageChains(chains: GasFeeQuote[], nowMs = Date.now()): GasFeeQuote[] {
  return chains.filter((chain) => {
    if (chain.status !== "ok" || chain.proposeGasPrice === null || chain.transferCostUsd === null) {
      return false;
    }
    const age = nowMs - new Date(chain.updatedAt).getTime();
    return age <= gasEstimateAssumptions.freshness.staleOmitMaxAgeMs;
  });
}
