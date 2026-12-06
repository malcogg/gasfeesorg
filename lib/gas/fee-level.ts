import { gasEstimateAssumptions } from "@/content/gas-estimates";
import type { FeeLevel } from "@/lib/gas/types";

/**
 * Absolute USD send-cost bands until per-chain 7-day median history exists.
 * Never derive status from gwei across chains.
 */
export function feeLevelFromSendUsd(transferCostUsd: number | null | undefined): FeeLevel {
  if (transferCostUsd === null || transferCostUsd === undefined || Number.isNaN(transferCostUsd)) {
    return "normal";
  }
  if (transferCostUsd <= gasEstimateAssumptions.feeStatusUsd.cheapMax) return "cheap";
  if (transferCostUsd <= gasEstimateAssumptions.feeStatusUsd.normalMax) return "normal";
  return "busy";
}

/**
 * Once history exists: compare to that chain's own 7-day median send USD.
 * ±20% → normal; below −20% → cheap; above +20% → busy.
 */
export function feeLevelFromMedian(transferCostUsd: number, median7dUsd: number): FeeLevel {
  if (!Number.isFinite(median7dUsd) || median7dUsd <= 0) {
    return feeLevelFromSendUsd(transferCostUsd);
  }
  const ratio = transferCostUsd / median7dUsd;
  if (ratio <= 0.8) return "cheap";
  if (ratio >= 1.2) return "busy";
  return "normal";
}
