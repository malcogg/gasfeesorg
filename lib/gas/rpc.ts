import {
  OP_STACK_GAS_PRICE_ORACLE,
  gasEstimateAssumptions,
} from "@/content/gas-estimates";

export type RpcGasSample = {
  gasPriceGwei: number;
  baseFeeGwei: number | null;
  priorityFeeGwei: number | null;
  /** Native token cost of a send (execution + L1 data when included), in ETH/native units. */
  sendNativeCost: number;
  costCompleteness: "full" | "execution_only";
  sourceDetail: string;
};

type JsonRpcResponse<T> = {
  jsonrpc: string;
  id: number;
  result?: T;
  error?: { message?: string };
};

const OP_STACK_CHAIN_IDS = new Set([10, 8453]);
const ARBITRUM_CHAIN_IDS = new Set([42161]);

function weiHexToGwei(hex: string): number {
  return Number(BigInt(hex)) / 1e9;
}

function weiHexToEth(hex: string): number {
  return Number(BigInt(hex)) / 1e18;
}

async function jsonRpc<T>(rpcUrl: string, method: string, params: unknown[]): Promise<T> {
  const response = await fetch(rpcUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`RPC HTTP ${response.status}`);
  }

  const data = (await response.json()) as JsonRpcResponse<T>;
  if (data.error) {
    throw new Error(data.error.message ?? "RPC error");
  }
  if (data.result === undefined) {
    throw new Error("RPC returned empty result");
  }
  return data.result;
}

/** getL1FeeUpperBound(uint256) — Fjord+ OP Stack; selector from 4byte.directory. */
function encodeGetL1FeeUpperBound(unsignedTxSize: number): string {
  const selector = "0xf1c7a58b";
  return `${selector}${unsignedTxSize.toString(16).padStart(64, "0")}`;
}

async function fetchOpStackL1FeeEth(rpcUrl: string): Promise<number | null> {
  try {
    const calldata = encodeGetL1FeeUpperBound(gasEstimateAssumptions.opStackSampleTxBytes);
    const result = await jsonRpc<string>(rpcUrl, "eth_call", [
      { to: OP_STACK_GAS_PRICE_ORACLE, data: calldata },
      "latest",
    ]);
    return weiHexToEth(result);
  } catch {
    return null;
  }
}

/**
 * On Arbitrum, eth_estimateGas already includes the L1 data component
 * (per Arbitrum docs). Combine with eth_gasPrice for total native cost.
 */
async function fetchArbitrumSendNativeCost(rpcUrl: string, gasPriceHex: string): Promise<number> {
  const gasUnitsHex = await jsonRpc<string>(rpcUrl, "eth_estimateGas", [
    {
      to: "0x0000000000000000000000000000000000000001",
      value: "0x0",
      data: "0x",
    },
  ]);
  const gasUnits = Number(BigInt(gasUnitsHex));
  const gasPriceWei = Number(BigInt(gasPriceHex));
  return (gasUnits * gasPriceWei) / 1e18;
}

export function rpcUrlsForChain(chainId: number): string[] {
  const keyed: Record<number, string | undefined> = {
    1: process.env.RPC_URL_ETHEREUM,
    8453: process.env.RPC_URL_BASE,
    10: process.env.RPC_URL_OPTIMISM,
    42161: process.env.RPC_URL_ARBITRUM,
    137: process.env.RPC_URL_POLYGON,
  };

  const publicFallback: Record<number, string[]> = {
    8453: ["https://mainnet.base.org"],
    10: ["https://mainnet.optimism.io"],
    42161: ["https://arb1.arbitrum.io/rpc"],
    137: ["https://polygon-rpc.com"],
    59144: ["https://rpc.linea.build"],
    324: ["https://mainnet.era.zksync.io"],
    534352: ["https://rpc.scroll.io"],
    1: ["https://ethereum.publicnode.com"],
  };

  const urls: string[] = [];
  if (keyed[chainId]) urls.push(keyed[chainId]!);
  urls.push(...(publicFallback[chainId] ?? []));
  return urls;
}

export async function fetchRpcGasSample(chainId: number): Promise<RpcGasSample> {
  const urls = rpcUrlsForChain(chainId);
  if (!urls.length) {
    throw new Error(`No RPC URL configured for chain ${chainId}`);
  }

  let lastError: unknown;
  for (const rpcUrl of urls) {
    try {
      const gasPriceHex = await jsonRpc<string>(rpcUrl, "eth_gasPrice", []);
      const gasPriceGwei = weiHexToGwei(gasPriceHex);
      const host = new URL(rpcUrl).host;

      let baseFeeGwei: number | null = null;
      let priorityFeeGwei: number | null = null;
      try {
        const history = await jsonRpc<[string, string[], string[][], string]>(rpcUrl, "eth_feeHistory", [
          "0x4",
          "latest",
          [20, 50],
        ]);
        const baseFees = history[1] ?? [];
        const lastBase = baseFees[baseFees.length - 1];
        if (lastBase) baseFeeGwei = weiHexToGwei(lastBase);
        const rewards = history[2] ?? [];
        const lastReward = rewards[rewards.length - 1];
        if (lastReward?.[1]) priorityFeeGwei = weiHexToGwei(lastReward[1]);
      } catch {
        // feeHistory optional
      }

      const executionNative =
        (gasPriceGwei * gasEstimateAssumptions.sendGasUnits) / 1_000_000_000;

      if (OP_STACK_CHAIN_IDS.has(chainId)) {
        const l1Eth = await fetchOpStackL1FeeEth(rpcUrl);
        if (l1Eth !== null) {
          return {
            gasPriceGwei,
            baseFeeGwei,
            priorityFeeGwei,
            sendNativeCost: executionNative + l1Eth,
            costCompleteness: "full",
            sourceDetail: `rpc:${host}+op-oracle`,
          };
        }
        return {
          gasPriceGwei,
          baseFeeGwei,
          priorityFeeGwei,
          sendNativeCost: executionNative,
          costCompleteness: "execution_only",
          sourceDetail: `rpc:${host}`,
        };
      }

      if (ARBITRUM_CHAIN_IDS.has(chainId)) {
        try {
          const sendNativeCost = await fetchArbitrumSendNativeCost(rpcUrl, gasPriceHex);
          return {
            gasPriceGwei,
            baseFeeGwei,
            priorityFeeGwei,
            sendNativeCost,
            costCompleteness: "full",
            sourceDetail: `rpc:${host}+estimateGas`,
          };
        } catch {
          return {
            gasPriceGwei,
            baseFeeGwei,
            priorityFeeGwei,
            sendNativeCost: executionNative,
            costCompleteness: "execution_only",
            sourceDetail: `rpc:${host}`,
          };
        }
      }

      return {
        gasPriceGwei,
        baseFeeGwei,
        priorityFeeGwei,
        sendNativeCost: executionNative,
        costCompleteness: "full",
        sourceDetail: `rpc:${host}`,
      };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error("All RPC endpoints failed");
}
