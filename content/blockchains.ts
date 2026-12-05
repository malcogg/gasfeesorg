import { blockchainSchema, type Blockchain } from "@/lib/content/schemas";

const rawBlockchains = [
  {
    slug: "ethereum",
    name: "Ethereum",
    ticker: "ETH",
    chainType: "Layer 1",
    feeModel: "EIP-1559 base fee plus priority fee, paid in ETH.",
    summary:
      "Ethereum is the main smart contract network for DeFi, NFTs, and settlement. Its fees vary with demand and contract complexity.",
    featuredSlugs: [
      "what-are-ethereum-gas-fees",
      "understanding-eth-gas-fees-a-technical-overview",
      "gwei-tracking-guide",
    ],
  },
  {
    slug: "aptos",
    name: "Aptos",
    ticker: "APT",
    chainType: "Layer 1",
    feeModel: "Execution, storage, and payload costs, paid in APT.",
    summary:
      "Aptos uses a fee model that accounts for transaction execution and storage, making calculators useful for complex activity.",
    featuredSlugs: ["what-are-aptos-gas-fees"],
  },
  {
    slug: "base",
    name: "Base",
    ticker: "ETH",
    chainType: "Layer 2",
    feeModel: "Layer 2 execution cost plus Ethereum settlement-related costs.",
    summary:
      "Base is an Ethereum Layer 2 where fees are typically lower than Ethereum mainnet for many user actions.",
    featuredSlugs: ["understanding-eth-gas-fees-a-technical-overview"],
  },
  {
    slug: "arbitrum",
    name: "Arbitrum",
    ticker: "ETH",
    chainType: "Layer 2",
    feeModel: "Rollup execution fees plus data availability costs.",
    summary:
      "Arbitrum is a major Ethereum rollup used for lower-cost DeFi and app interactions.",
    featuredSlugs: ["understanding-eth-gas-fees-a-technical-overview"],
  },
  {
    slug: "solana",
    name: "Solana",
    ticker: "SOL",
    chainType: "Layer 1",
    feeModel: "Transaction and priority fees paid in SOL.",
    summary:
      "Solana is known for low transaction costs, but users still need to understand priority fees and congestion effects.",
    featuredSlugs: ["cheapest-crypto-to-transfer"],
  },
  {
    slug: "polygon",
    name: "Polygon",
    ticker: "POL",
    chainType: "Sidechain / scaling network",
    feeModel: "Network fees paid in the native gas token.",
    summary:
      "Polygon has long been used as a lower-cost alternative for transfers, NFTs, and app interactions.",
    featuredSlugs: ["cheapest-crypto-to-transfer"],
  },
  {
    slug: "linea",
    name: "Linea",
    ticker: "ETH",
    chainType: "Ethereum Layer 2",
    feeModel: "EVM gas paid in ETH, with Layer 2 execution costs and Ethereum data costs.",
    summary:
      "Linea is an Ethereum Layer 2 connected to the MetaMask ecosystem, where users pay ETH gas fees for transfers, swaps, and app activity.",
    featuredSlugs: ["what-are-linea-gas-fees"],
  },
  {
    slug: "zksync-era",
    name: "zkSync Era",
    ticker: "ETH",
    chainType: "Ethereum ZK rollup",
    feeModel: "EVM-compatible rollup fees paid in ETH, shaped by execution and proof/data costs.",
    summary:
      "zkSync Era is a ZK rollup for Ethereum that uses ETH for gas while aiming to reduce transaction costs through rollup scaling.",
    featuredSlugs: ["what-are-zksync-era-gas-fees"],
  },
  {
    slug: "mantle",
    name: "Mantle",
    ticker: "MNT",
    chainType: "Ethereum Layer 2",
    feeModel: "Layer 2 EVM fees paid in MNT, with execution and data availability components.",
    summary:
      "Mantle is an Ethereum Layer 2 network where users pay gas in MNT for transfers, swaps, approvals, and smart contract interactions.",
    featuredSlugs: ["what-are-mantle-gas-fees"],
  },
  {
    slug: "blast",
    name: "Blast",
    ticker: "ETH",
    chainType: "Ethereum Layer 2",
    feeModel: "EVM Layer 2 fees paid in ETH, with costs varying by execution and settlement demand.",
    summary:
      "Blast is an Ethereum Layer 2 where fees are paid in ETH and vary based on transaction complexity, app demand, and settlement conditions.",
    featuredSlugs: ["what-are-blast-gas-fees"],
  },
  {
    slug: "berachain",
    name: "Berachain",
    ticker: "BERA",
    chainType: "EVM-compatible Layer 1",
    feeModel: "EVM-style gas paid in BERA for transfers, swaps, and smart contract execution.",
    summary:
      "Berachain is an EVM-compatible Layer 1 where users pay BERA gas fees for transfers, DeFi activity, token approvals, and contract calls.",
    featuredSlugs: ["what-are-berachain-gas-fees"],
  },
  {
    slug: "sonic",
    name: "Sonic",
    ticker: "S",
    chainType: "EVM-compatible Layer 1",
    feeModel: "EVM-style gas paid in S, with fast finality and fees tied to network demand.",
    summary:
      "Sonic is an EVM-compatible Layer 1 where gas is paid in S and transaction costs depend on demand, contract complexity, and wallet fee settings.",
    featuredSlugs: ["what-are-sonic-gas-fees"],
  },
  {
    slug: "unichain",
    name: "Unichain",
    ticker: "ETH",
    chainType: "Ethereum Layer 2",
    feeModel: "EVM Layer 2 gas paid in ETH, designed around DeFi and exchange activity.",
    summary:
      "Unichain is an Ethereum Layer 2 focused on DeFi and exchange activity, with gas fees paid in ETH for swaps, transfers, and contract calls.",
    featuredSlugs: ["what-are-unichain-gas-fees"],
  },
  {
    slug: "world-chain",
    name: "World Chain",
    ticker: "ETH",
    chainType: "Ethereum Layer 2",
    feeModel: "EVM Layer 2 gas paid in ETH, with fees shaped by app usage and Ethereum settlement costs.",
    summary:
      "World Chain is an Ethereum Layer 2 where consumer app activity and settlement conditions influence ETH-denominated gas fees.",
    featuredSlugs: ["what-are-world-chain-gas-fees"],
  },
  {
    slug: "opbnb",
    name: "opBNB",
    ticker: "BNB",
    chainType: "BNB Chain Layer 2",
    feeModel: "EVM Layer 2 gas paid in BNB, optimized for lower-cost BNB Chain transactions.",
    summary:
      "opBNB is a BNB Chain Layer 2 where gas is paid in BNB and fees are designed to be lower for transfers and app interactions.",
    featuredSlugs: ["what-are-opbnb-gas-fees"],
  },
  {
    slug: "bnb-smart-chain",
    name: "BNB Smart Chain",
    ticker: "BNB",
    chainType: "EVM-compatible Layer 1",
    feeModel: "EVM gas paid in BNB for transfers and smart contract execution.",
    summary:
      "BNB Smart Chain is an EVM-compatible network where users pay BNB gas fees for transfers, swaps, and smart contract activity.",
    featuredSlugs: ["what-are-binance-gas-fees", "cheapest-crypto-to-transfer"],
  },
] satisfies Blockchain[];

export const blockchains = rawBlockchains.map((blockchain) => blockchainSchema.parse(blockchain));
