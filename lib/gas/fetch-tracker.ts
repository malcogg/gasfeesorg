import { gasEstimateAssumptions } from "@/content/gas-estimates";
import { feeLevelFromSendUsd } from "@/lib/gas/fee-level";
import { evmChains, type EvmChainConfig } from "@/lib/gas/chains";
import { fetchRpcGasSample } from "@/lib/gas/rpc";
import type { GasFeeQuote, GasTrackerResponse } from "@/lib/gas/types";

const ETHERSCAN_BATCH_SIZE = 4;
const ETHERSCAN_BATCH_DELAY_MS = 1_100;
const RPC_FALLBACK_CHAIN_IDS = new Set([8453, 10, 42161, 137]);

type EtherscanGasOracleResult = {
  LastBlock?: string;
  SafeGasPrice?: string;
  ProposeGasPrice?: string;
  FastGasPrice?: string;
  suggestBaseFee?: string;
  SuggestBaseFee?: string;
  gasUsedRatio?: string;
};

type EtherscanGasOracleResponse =
  | { status: "1"; message: string; result: EtherscanGasOracleResult }
  | { status: "0"; message: string; result: string };

type CoinGeckoPriceResponse = Record<string, { usd?: number }>;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseNumber(value: string | undefined) {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseGasUsedRatio(value: string | undefined) {
  if (!value) return null;
  const ratios = value
    .split(",")
    .map((ratio) => Number(ratio))
    .filter((ratio) => Number.isFinite(ratio));
  if (!ratios.length) return null;
  return Math.round((ratios.reduce((sum, ratio) => sum + ratio, 0) / ratios.length) * 10_000) / 100;
}

function errorQuote(chain: EvmChainConfig, tokenPriceUsd: number | null, message: string): GasFeeQuote {
  const updatedAt = new Date().toISOString();
  return {
    ...chain,
    status: "error",
    safeGasPrice: null,
    proposeGasPrice: null,
    fastGasPrice: null,
    baseFee: null,
    gasUsedRatio: null,
    lastBlock: null,
    tokenPriceUsd,
    transferCostUsd: null,
    costCompleteness: "execution_only",
    feeLevel: "normal",
    updatedAt,
    source: "etherscan",
    freshness: "stale",
    error: message,
  };
}

async function fetchTokenPrices() {
  const ids = Array.from(new Set(evmChains.map((chain) => chain.coingeckoId).filter(Boolean)));
  if (!ids.length) return new Map<string, number>();

  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(",")}&vs_currencies=usd`,
      { next: { revalidate: 60 } },
    );
    if (!response.ok) return new Map<string, number>();
    const data = (await response.json()) as CoinGeckoPriceResponse;
    return new Map(
      Object.entries(data)
        .map(([id, price]) => [id, price.usd] as const)
        .filter((entry): entry is readonly [string, number] => typeof entry[1] === "number"),
    );
  } catch {
    return new Map<string, number>();
  }
}

async function fetchEtherscanQuote(
  chain: EvmChainConfig,
  apiKey: string,
  tokenPriceUsd: number | null,
): Promise<GasFeeQuote> {
  const updatedAt = new Date().toISOString();
  const url = new URL("https://api.etherscan.io/v2/api");
  url.searchParams.set("module", "gastracker");
  url.searchParams.set("action", "gasoracle");
  url.searchParams.set("chainid", String(chain.chainId));
  url.searchParams.set("apikey", apiKey);

  const response = await fetch(url, { next: { revalidate: 15 } });
  if (!response.ok) throw new Error(`Etherscan returned ${response.status}`);

  const data = (await response.json()) as EtherscanGasOracleResponse;
  if (data.status !== "1") {
    throw new Error(typeof data.result === "string" ? data.result : data.message);
  }

  const result = data.result;
  const proposeGasPrice = parseNumber(result.ProposeGasPrice);
  const transferCostUsd =
    proposeGasPrice === null || tokenPriceUsd === null
      ? null
      : ((proposeGasPrice * gasEstimateAssumptions.sendGasUnits) / 1_000_000_000) * tokenPriceUsd;

  return {
    ...chain,
    status: "ok",
    safeGasPrice: parseNumber(result.SafeGasPrice),
    proposeGasPrice,
    fastGasPrice: parseNumber(result.FastGasPrice),
    baseFee: parseNumber(result.suggestBaseFee ?? result.SuggestBaseFee),
    gasUsedRatio: parseGasUsedRatio(result.gasUsedRatio),
    lastBlock: parseNumber(result.LastBlock),
    tokenPriceUsd,
    transferCostUsd,
    costCompleteness: "full",
    feeLevel: feeLevelFromSendUsd(transferCostUsd),
    updatedAt,
    source: "etherscan",
    freshness: "live",
  };
}

async function fetchRpcQuote(chain: EvmChainConfig, tokenPriceUsd: number | null): Promise<GasFeeQuote> {
  const sample = await fetchRpcGasSample(chain.chainId);
  const updatedAt = new Date().toISOString();
  const transferCostUsd =
    tokenPriceUsd === null ? null : sample.sendNativeCost * tokenPriceUsd;
  const executionOnly =
    sample.costCompleteness === "execution_only"
      ? ((sample.gasPriceGwei * gasEstimateAssumptions.sendGasUnits) / 1_000_000_000) *
        (tokenPriceUsd ?? 0)
      : null;

  // If execution-only, do not present transferCostUsd as a full total.
  const publishedTransfer =
    sample.costCompleteness === "full"
      ? transferCostUsd
      : null;

  return {
    ...chain,
    status: "ok",
    safeGasPrice: sample.gasPriceGwei,
    proposeGasPrice: sample.gasPriceGwei,
    fastGasPrice: sample.priorityFeeGwei
      ? sample.gasPriceGwei + sample.priorityFeeGwei
      : sample.gasPriceGwei,
    baseFee: sample.baseFeeGwei,
    gasUsedRatio: null,
    lastBlock: null,
    tokenPriceUsd,
    transferCostUsd: publishedTransfer,
    executionOnlyTransferCostUsd:
      sample.costCompleteness === "execution_only" && tokenPriceUsd !== null ? executionOnly : null,
    costCompleteness: sample.costCompleteness,
    feeLevel: feeLevelFromSendUsd(publishedTransfer ?? executionOnly),
    updatedAt,
    source: "rpc",
    freshness: "live",
  };
}

async function fetchChainQuote(
  chain: EvmChainConfig,
  apiKey: string,
  tokenPriceUsd: number | null,
): Promise<GasFeeQuote> {
  const preferRpcFirst = chain.gasOracleAvailable === false || RPC_FALLBACK_CHAIN_IDS.has(chain.chainId);

  if (!preferRpcFirst) {
    try {
      return await fetchEtherscanQuote(chain, apiKey, tokenPriceUsd);
    } catch (error) {
      if (RPC_FALLBACK_CHAIN_IDS.has(chain.chainId) || chain.popular) {
        try {
          return await fetchRpcQuote(chain, tokenPriceUsd);
        } catch {
          return errorQuote(
            chain,
            tokenPriceUsd,
            error instanceof Error ? error.message : "Unable to load gas data",
          );
        }
      }
      return errorQuote(
        chain,
        tokenPriceUsd,
        error instanceof Error ? error.message : "Unable to load gas data",
      );
    }
  }

  try {
    return await fetchRpcQuote(chain, tokenPriceUsd);
  } catch (rpcError) {
    if (chain.gasOracleAvailable !== false) {
      try {
        return await fetchEtherscanQuote(chain, apiKey, tokenPriceUsd);
      } catch {
        /* fall through */
      }
    }
    return errorQuote(
      chain,
      tokenPriceUsd,
      rpcError instanceof Error ? rpcError.message : "Unable to load gas data",
    );
  }
}

/** Chains shown on tracker: popular + any with oracle. */
function trackerChains() {
  return evmChains.filter((chain) => chain.popular || chain.gasOracleAvailable !== false);
}

export async function fetchGasTrackerPayload(apiKey: string): Promise<GasTrackerResponse> {
  const priceMap = await fetchTokenPrices();
  const chains = trackerChains();
  const quotes: GasFeeQuote[] = [];

  for (let index = 0; index < chains.length; index += ETHERSCAN_BATCH_SIZE) {
    const batch = chains.slice(index, index + ETHERSCAN_BATCH_SIZE);
    const batchQuotes = await Promise.all(
      batch.map((chain) =>
        fetchChainQuote(chain, apiKey, chain.coingeckoId ? (priceMap.get(chain.coingeckoId) ?? null) : null),
      ),
    );
    quotes.push(...batchQuotes);
    if (index + ETHERSCAN_BATCH_SIZE < chains.length) {
      await wait(ETHERSCAN_BATCH_DELAY_MS);
    }
  }

  const sharedUpdatedAt = new Date().toISOString();
  const stamped = quotes.map((quote) =>
    quote.status === "ok" ? { ...quote, updatedAt: sharedUpdatedAt } : quote,
  );

  return {
    updatedAt: sharedUpdatedAt,
    refreshIntervalMs: gasEstimateAssumptions.freshness.refreshIntervalMs,
    chains: stamped,
    errors: stamped
      .filter((chain) => chain.status === "error")
      .map((chain) => ({
        chainId: chain.chainId,
        name: chain.name,
        message: chain.error ?? "Unable to load gas data",
      })),
  };
}
