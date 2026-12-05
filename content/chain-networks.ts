/**
 * Public, copy-paste-ready network details for chain guides.
 * Never put keyed/private RPC URLs here — only documented public endpoints.
 */
export type ChainNetworkInfo = {
  slug: string;
  chainId: number;
  name: string;
  symbol: string;
  /** Public HTTPS RPC(s) safe to show users */
  publicRpcUrls: string[];
  explorerUrl: string;
  /** Optional wallet add-network extras */
  currencyDecimals?: number;
};

export const chainNetworks: ChainNetworkInfo[] = [
  {
    slug: "ethereum",
    chainId: 1,
    name: "Ethereum Mainnet",
    symbol: "ETH",
    publicRpcUrls: ["https://ethereum.publicnode.com", "https://cloudflare-eth.com"],
    explorerUrl: "https://etherscan.io",
  },
  {
    slug: "base",
    chainId: 8453,
    name: "Base",
    symbol: "ETH",
    publicRpcUrls: ["https://mainnet.base.org"],
    explorerUrl: "https://basescan.org",
  },
  {
    slug: "arbitrum",
    chainId: 42161,
    name: "Arbitrum One",
    symbol: "ETH",
    publicRpcUrls: ["https://arb1.arbitrum.io/rpc"],
    explorerUrl: "https://arbiscan.io",
  },
  {
    slug: "optimism",
    chainId: 10,
    name: "Optimism",
    symbol: "ETH",
    publicRpcUrls: ["https://mainnet.optimism.io"],
    explorerUrl: "https://optimistic.etherscan.io",
  },
  {
    slug: "polygon",
    chainId: 137,
    name: "Polygon",
    symbol: "POL",
    publicRpcUrls: ["https://polygon-rpc.com"],
    explorerUrl: "https://polygonscan.com",
  },
  {
    slug: "linea",
    chainId: 59144,
    name: "Linea",
    symbol: "ETH",
    publicRpcUrls: ["https://rpc.linea.build"],
    explorerUrl: "https://lineascan.build",
  },
  {
    slug: "zksync-era",
    chainId: 324,
    name: "zkSync Era",
    symbol: "ETH",
    publicRpcUrls: ["https://mainnet.era.zksync.io"],
    explorerUrl: "https://era.zksync.network",
  },
  {
    slug: "scroll",
    chainId: 534352,
    name: "Scroll",
    symbol: "ETH",
    publicRpcUrls: ["https://rpc.scroll.io"],
    explorerUrl: "https://scrollscan.com",
  },
  {
    slug: "bnb-smart-chain",
    chainId: 56,
    name: "BNB Smart Chain",
    symbol: "BNB",
    publicRpcUrls: ["https://bsc-dataseed.binance.org"],
    explorerUrl: "https://bscscan.com",
  },
  {
    slug: "opbnb",
    chainId: 204,
    name: "opBNB",
    symbol: "BNB",
    publicRpcUrls: ["https://opbnb-mainnet-rpc.bnbchain.org"],
    explorerUrl: "https://opbnbscan.com",
  },
];

export function getChainNetworkBySlug(slug: string) {
  return chainNetworks.find((network) => network.slug === slug);
}

export function getChainNetworkByChainId(chainId: number) {
  return chainNetworks.find((network) => network.chainId === chainId);
}

/** Map `what-are-{slug}-gas-fees` → network slug when it matches. */
export function chainSlugFromGuidePostSlug(postSlug: string): string | null {
  const match = postSlug.match(/^what-are-(.+)-gas-fees$/);
  return match?.[1] ?? null;
}
