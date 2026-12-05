/**
 * Maps legacy WordPress category/tag paths (no leading slash, no trailing slash)
 * to curated Next.js destinations. Used for HTML rewriting and redirect generation.
 */
export const categoryPathDestinations: Record<string, string> = {
  "category/gas-fees": "/topics/gas-fees",
  "category/gasfees": "/topics/gas-fees",
  "category/gas-fees/ethereum": "/topics/ethereum-gas",
  "category/ethereum": "/topics/ethereum-gas",
  "category/gas-fees/bitcoin": "/topics/gas-fees",
  "category/gas-fees/avalanche": "/blockchains",
  "category/gas-fees/acala": "/blockchains",
  "category/gas-fees/alvey": "/blockchains",
  "category/gas-fees/arbitrum": "/blockchains/arbitrum",
  "category/gas-fees/arbitrum-nova": "/blockchains/arbitrum",
  "category/gas-fees/astar": "/blockchains",
  "category/gas-fees/aptos": "/blockchains/aptos",
  "category/zk-rollups": "/topics/layer-2-rollups",
  "category/optimistic-rollups": "/topics/layer-2-rollups",
  "category/plasma": "/topics/layer-2-rollups",
  "category/nfts": "/topics/gas-fees",
  "category/zetachain": "/blockchains",
  "category/waves": "/blockchains",
  "category/xrp": "/blockchains",
  "category/xrpl": "/blockchains",
  "category/xdai-chain": "/blockchains",
  "category/fantom": "/blockchains/sonic",
  "category/pulsechain": "/blockchains",
  "category/binance": "/blockchains/bnb-smart-chain",
  "category/polygon": "/blockchains/polygon",
  "category/solana": "/blockchains/solana",
  "category/cronos": "/blockchains",
  "category/palm": "/blockchains",
  "category/base": "/blockchains/base",
  "category/tezos": "/blockchains",
  "category/thundercore": "/blockchains",
  "category/injective": "/blockchains",
  "category/celo": "/blockchains",
  "category/cosmos": "/blockchains",
  "category/elastos": "/blockchains",
  "category/kava": "/blockchains",
  "category/klaytn": "/blockchains",
  "category/moonbeam": "/blockchains",
  "category/near": "/blockchains",
  "category/optimism": "/blockchains",
  "category/aurora": "/blockchains",
  "category/avalanche-dfk": "/blockchains",
  "category/bittorrent": "/blockchains",
  "category/boba": "/blockchains",
  "category/canto": "/blockchains",
  "category/cardano": "/blockchains",
  "category/centrifuge": "/blockchains",
  "category/conflux": "/blockchains",
  "category/dogechain": "/blockchains",
  "category/energi": "/blockchains",
  "category/ethereum-classic": "/blockchains",
  "category/ethereumpow": "/blockchains/ethereum",
  "category/evmos": "/blockchains",
  "category/flare": "/blockchains",
  "category/harmony": "/blockchains",
  "category/hedera": "/blockchains",
  "category/iotex": "/blockchains",
  "category/kadena": "/blockchains",
  "category/moonriver": "/blockchains",
  "category/osmosis": "/blockchains",
  "category/polkadot": "/blockchains",
  "category/polygon-zkevm": "/blockchains/polygon",
  "category/raiden-network": "/blockchains/ethereum",
  "category/ravencoin": "/blockchains",
  "category/scroll": "/blockchains",
  "category/shibarium": "/blockchains",
  "category/sui": "/blockchains",
  "category/sx-network": "/blockchains",
  "category/syscoin": "/blockchains",
  "category/velas": "/blockchains",
  "category/wanchain": "/blockchains",
};

export const legacyPageDestinations: Record<string, string> = {
  "about-us": "/about",
  "ethereum-blockchain": "/blockchains/ethereum",
  "newhome": "/",
  "new-home": "/",
  "gasfees-org": "/",
  "what-are-crypto-gas-fees": "/topics/gas-fees",
  "subscribe": "/about",
  "contributors": "/about",
  "gas-fees-chart": "/charts",
  "aptos-gas-fees-calculator-advanced": "/tools/aptos-gas-fee-calculator",
  "glossary": "/glossary",
  "terms-of-service": "/terms-of-service",
};

export const tagPathDestinations: Record<string, string> = {
  "tag/blockchain": "/blockchains",
  "tag/ethereum": "/topics/ethereum-gas",
  "tag/gas-fees": "/topics/gas-fees",
  "tag/layer-2": "/topics/layer-2-rollups",
  "tag/aptos": "/blockchains/aptos",
};

export function resolveLegacyInternalPath(pathname: string): string | undefined {
  const normalized = pathname.replace(/^\/+/, "").replace(/\/+$/, "").toLowerCase();
  if (!normalized) return "/";

  if (normalized.startsWith("category/")) {
    return categoryPathDestinations[normalized] ?? "/topics/gas-fees";
  }

  if (normalized.startsWith("tag/")) {
    return tagPathDestinations[normalized] ?? "/topics/gas-fees";
  }

  if (legacyPageDestinations[normalized]) {
    return legacyPageDestinations[normalized];
  }

  return undefined;
}
