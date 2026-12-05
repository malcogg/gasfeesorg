/**
 * Documented gas-unit assumptions for USD cost estimates.
 * Send uses the EVM base transfer (21,000). Other actions are labeled "Estimated".
 * Linked from UI via /methodology ("How we estimate").
 */
export const gasEstimateAssumptions = {
  version: "2026-12-05",
  sendGasUnits: 21_000,
  /** Estimated — typical Uniswap-style swap ballpark; not a quote. */
  swapGasUnits: 150_000,
  /** Estimated — simple L2↔L1 style bridge interaction ballpark; not a quote. */
  bridgeGasUnits: 200_000,
  mintGasUnits: 80_000,
  approvalGasUnits: 45_000,
  precision: {
    /** Round USD display; avoid false cents-level precision on tiny fees */
    usdMaxFractionDigitsUnder1: 4,
    usdMaxFractionDigits: 2,
    gweiMaxFractionDigits: 2,
  },
} as const;

export type GasEstimateAction = keyof Pick<
  typeof gasEstimateAssumptions,
  "sendGasUnits" | "swapGasUnits" | "bridgeGasUnits" | "mintGasUnits" | "approvalGasUnits"
>;

export const gasEstimateActionMeta: Record<
  GasEstimateAction,
  { label: string; estimated: boolean; description: string }
> = {
  sendGasUnits: {
    label: "Send",
    estimated: false,
    description: "Native transfer using the 21,000 gas base unit.",
  },
  swapGasUnits: {
    label: "Swap",
    estimated: true,
    description: "Estimated using a documented swap gas-unit assumption — not a wallet quote.",
  },
  bridgeGasUnits: {
    label: "Bridge",
    estimated: true,
    description: "Estimated using a documented bridge gas-unit assumption — not a wallet quote.",
  },
  mintGasUnits: {
    label: "Mint",
    estimated: true,
    description: "Estimated mint/claim complexity — contract-dependent in reality.",
  },
  approvalGasUnits: {
    label: "Approval",
    estimated: true,
    description: "Estimated ERC-20 approve-style write — not a wallet quote.",
  },
};
