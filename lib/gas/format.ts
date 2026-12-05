import { gasEstimateAssumptions } from "@/content/gas-estimates";

export function formatGwei(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) return "Unavailable";
  if (value < 0.01) return "<0.01";
  if (value < 10) return value.toFixed(gasEstimateAssumptions.precision.gweiMaxFractionDigits);
  return value.toFixed(1);
}

export function formatUsd(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) return "Unavailable";
  if (value < 0.01) return "<$0.01";
  const digits =
    value < 1
      ? gasEstimateAssumptions.precision.usdMaxFractionDigitsUnder1
      : gasEstimateAssumptions.precision.usdMaxFractionDigits;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: digits,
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
