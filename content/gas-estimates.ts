/**
 * Documented gas-unit assumptions and fee-status thresholds.
 * Linked from UI via /methodology ("How we estimate").
 */
export const gasEstimateAssumptions = {
  version: "2026-12-05-a",
  sendGasUnits: 21_000,
  /** Estimated — typical Uniswap-style swap ballpark; not a quote. */
  swapGasUnits: 150_000,
  /** Estimated — simple L2↔L1 style bridge interaction ballpark; not a quote. */
  bridgeGasUnits: 200_000,
  mintGasUnits: 80_000,
  approvalGasUnits: 45_000,
  /** Approximate unsigned transfer size (bytes) for OP-Stack getL1Fee sampling. */
  opStackSampleTxBytes: 110,
  precision: {
    /** USD display: always ≤2 fraction digits; values under $0.01 → "<$0.01" */
    usdMaxFractionDigits: 2,
    gweiMaxFractionDigits: 2,
  },
  /**
   * Absolute USD send-cost bands for fee status (cheap / normal / busy).
   * Used until per-chain 7-day median history exists. Never compare raw gwei across chains.
   */
  feeStatusUsd: {
    cheapMax: 0.05,
    normalMax: 1,
  },
  freshness: {
    /** Quotes younger than this may be labeled live. */
    liveMaxAgeMs: 60_000,
    /** Quotes older than this are omitted from homepage surfaces (or shown stale on /charts). */
    staleOmitMaxAgeMs: 10 * 60_000,
    refreshIntervalMs: 30_000,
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
    description: "Native transfer using the 21,000 gas base unit (plus rollup L1 data fee when available).",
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

/** OP Stack GasPriceOracle predeploy (Base, OP Mainnet, and other OP Stack L2s). */
export const OP_STACK_GAS_PRICE_ORACLE = "0x420000000000000000000000000000000000000F" as const;

/** Arbitrum NodeInterface (RPC-only virtual contract). */
export const ARBITRUM_NODE_INTERFACE = "0x00000000000000000000000000000000000000C8" as const;
