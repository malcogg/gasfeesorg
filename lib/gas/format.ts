import { gasEstimateAssumptions } from "@/content/gas-estimates";

export function formatGwei(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  if (value < 0.01) return "<0.01";
  if (value < 10) return value.toFixed(gasEstimateAssumptions.precision.gweiMaxFractionDigits);
  return value.toFixed(1);
}

/** Always includes a space before the unit: "0.32 gwei". */
export function formatGweiWithUnit(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return `${formatGwei(value)} gwei`;
}

/**
 * USD to at most 2 fraction digits. Values under $0.01 → "<$0.01".
 * Never four-decimal USD in UI.
 */
export function formatUsd(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  if (value < 0.01) return "<$0.01";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: gasEstimateAssumptions.precision.usdMaxFractionDigits,
  }).format(value);
}

export function relativeTimeLabel(iso: string | undefined, now = Date.now()) {
  if (!iso) return "—";
  const seconds = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  return `${Math.round(minutes / 60)}h ago`;
}

export function estimateActionUsd(
  gwei: number | null | undefined,
  tokenPriceUsd: number | null | undefined,
  gasUnits: number,
) {
  if (gwei === null || gwei === undefined || tokenPriceUsd === null || tokenPriceUsd === undefined) {
    return null;
  }
  const nativeCost = (gwei * gasUnits) / 1_000_000_000;
  return nativeCost * tokenPriceUsd;
}
