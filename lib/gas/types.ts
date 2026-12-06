import type { EvmChainConfig } from "@/lib/gas/chains";

/** Fee status from USD send cost (or later: vs 7-day median). Never from cross-chain gwei. */
export type FeeLevel = "cheap" | "normal" | "busy";

export type GasQuoteSource = "etherscan" | "rpc" | "cache";

export type CostCompleteness = "full" | "execution_only";

export type GasFeeQuote = EvmChainConfig & {
  status: "ok" | "error";
  safeGasPrice: number | null;
  proposeGasPrice: number | null;
  fastGasPrice: number | null;
  baseFee: number | null;
  gasUsedRatio: number | null;
  lastBlock: number | null;
  tokenPriceUsd: number | null;
  transferCostUsd: number | null;
  /** L2 execution-only USD when L1 data fee could not be included. */
  executionOnlyTransferCostUsd?: number | null;
  /** Whether transferCostUsd includes rollup L1/data fee when applicable. */
  costCompleteness: CostCompleteness;
  feeLevel: FeeLevel;
  updatedAt: string;
  source: GasQuoteSource;
  freshness: "live" | "stale";
  error?: string;
};

export type GasTrackerResponse = {
  /** Single shared clock for ticker / widget / preview. */
  updatedAt: string;
  refreshIntervalMs: number;
  chains: GasFeeQuote[];
  errors: Array<{
    chainId: number;
    name: string;
    message: string;
  }>;
};
