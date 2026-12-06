/**
 * Editorial Linea guide — replaces the thin generated template.
 * Facts should stay aligned with Consensys / Linea docs; bump updatedAt only on material edits.
 */
export const lineaGuide = {
  slug: "what-are-linea-gas-fees",
  liveFeeChainSlug: "linea",
  updatedAt: "2026-12-05",
  excerpt:
    "Linea gas fees are paid in ETH on Consensys’s zkEVM Layer 2. Learn execution vs L1 data costs, EIP-1559 on Linea, and how to estimate before you sign.",
  quickAnswer: `Linea fees move with network demand, transaction complexity (how much gas the action consumes), wallet or app gas settings, and the underlying cost of publishing data to Ethereum. A simple ETH transfer is typically the cheapest action. Token approvals, swaps, mints, claims, and bridges cost more because they execute more contract logic and may involve additional data. Fees are paid exclusively in <strong>ETH</strong> (the native gas token). Always check a <a href="/charts">live multichain tracker</a> where available and, most importantly, review the final estimate shown in your wallet before signing. Absolute prices fluctuate; relative complexity between actions is more stable.`,
  html: `
    <p>Linea gas fees are the costs users pay in <strong>ETH</strong> to execute transactions, interact with smart contracts, transfer tokens, swap, mint, bridge, or perform any other on-chain action on the Linea network. Linea is an Ethereum Layer 2 (L2) zkEVM rollup developed by Consensys, the company behind MetaMask. Fees sit at the intersection of standard Ethereum Virtual Machine (EVM) gas mechanics and the specific economics of a zero-knowledge rollup that settles to Ethereum. Unlike a generic L2 fee overview, understanding Linea means looking at how it prices both local execution and the data/proof costs of posting back to Ethereum so you can decide whether to transact now, wait for quieter conditions, or consider routing through a related network.</p>

    <h2>How Linea gas fees work</h2>
    <p>Linea is categorized as an Ethereum Layer 2 zkEVM. It is designed for EVM equivalence, so Ethereum smart contracts, wallets, and developer tools generally work with little or no change. Transactions execute on Linea (the L2), then batches of activity are secured by zero-knowledge validity proofs and data posted to Ethereum mainnet for final settlement and security inheritance.</p>
    <ul>
      <li>The native gas token is <strong>ETH</strong>.</li>
      <li>Chain ID: <strong>59144</strong></li>
      <li>Primary explorer: <a href="https://lineascan.build" rel="noopener noreferrer" target="_blank">https://lineascan.build</a></li>
      <li>Chain hub: <a href="/blockchains/linea">/blockchains/linea</a></li>
    </ul>
    <p>Linea supports the Ethereum EIP-1559 gas price model:</p>
    <p><code>total fee = units of gas used × (base fee + priority fee)</code></p>
    <p>It handles type 0, type 1, and type 2 transactions. Gas works similarly to Ethereum, but with L2-specific characteristics. The base fee tends to stabilize at a very low level (effectively around 7 wei in the documented model). Blocks have high capacity relative to demand under normal conditions, and the base fee adjusts according to network traffic in a manner analogous to Ethereum (with the noted floor behavior). The base fee is burned, consistent with EIP-1559 principles.</p>
    <p>A user’s effective cost combines two main components that the network abstracts into the quoted L2 gas price and gas used:</p>
    <ul>
      <li><strong>Layer 2 (execution) cost:</strong> The cost of including and executing the transaction on the Linea sequencer. This is calculated similarly to Ethereum gas.</li>
      <li><strong>Layer 1 (data/settlement) cost:</strong> The cost of publishing the necessary transaction data (and related proof verification overhead) to Ethereum. This varies with Ethereum’s blob fee market and the amount of data the transaction contributes. After Ethereum’s EIP-4844 (blobs / Dencun), data availability costs for rollups dropped substantially compared with earlier calldata posting, which is a major reason L2 fees in general became far cheaper.</li>
    </ul>
    <p>Linea does not assume every transaction has the identical gas price. It applies considerations for fixed infrastructure costs and variable data costs. The recommended way to estimate accurately is the <code>linea_estimateGas</code> RPC method, which returns gas limit, base fee per gas, and priority fee per gas while factoring in data-related costs from recent blocks and applying a buffer for reliable inclusion. Wallets and apps typically surface an estimate automatically; users should still verify it.</p>
    <p>Net surplus fee revenue (after covering L1 costs and infrastructure) participates in Linea’s dual-burn mechanism: roughly 20% of the surplus is burned as ETH and 80% is used to acquire and burn LINEA tokens. <strong>LINEA is not a gas token</strong> — users never need LINEA to pay transaction fees. Gas is always ETH.</p>

    <h2>What moves Linea fees up or down?</h2>
    <p>On Linea the practical drivers are network congestion on the L2 itself, campaign- or event-driven app traffic (airdrops, points programs, new launches, or high-volume DeFi activity), the computational complexity of the specific transaction, and the prevailing cost of Ethereum data availability (blob market conditions).</p>
    <p>Chain-specific angles to watch include:</p>
    <ul>
      <li>Overall Ethereum L2 fee environment and blob demand.</li>
      <li>Activity within the MetaMask ecosystem and apps tightly integrated with it.</li>
      <li>Demand for low-cost DeFi transactions, which can cluster and temporarily raise local congestion.</li>
    </ul>
    <p>When many users compete for inclusion or when transactions carry large calldata or complex contract interactions, effective prices rise. When the network is quiet and blob costs are low, simple actions can cost fractions of a cent. Spikes are usually temporary and tied to specific catalysts rather than permanent structural changes.</p>

    <h2>Cost ladder for common actions</h2>
    <p>Treat the following as a relative complexity ladder, not a live price quote. Absolute costs change with conditions and ETH price; the ordering of complexity is more durable. See also <a href="/methodology">how we estimate</a>.</p>
    <ol>
      <li><strong>Transfer</strong> (simple ETH or native transfer) — typically the cheapest on-chain action. Minimal computation and data.</li>
      <li><strong>Token approval</strong> — writes permissions to a token contract. Usually costs more than a plain transfer.</li>
      <li><strong>Swap</strong> — interacts with liquidity pools or routers. Higher gas from multiple contract interactions.</li>
      <li><strong>Bridge</strong> — may incur costs on both source and destination networks, plus bridge-specific logic.</li>
      <li><strong>Mint / claim / complex DeFi or NFT actions</strong> — highly contract-dependent; demand spikes can dominate briefly.</li>
    </ol>
    <p>Always rely on the wallet’s live estimate rather than historical averages.</p>

    <h2>How to reduce Linea gas fees</h2>
    <ul>
      <li>Wait for quieter periods when the transaction is not time-sensitive.</li>
      <li>Avoid unnecessary or repeat token approvals; reuse sufficient existing allowances.</li>
      <li>Compare the same action on related networks before bridging value.</li>
      <li>Read the wallet estimate carefully; reject outlier quotes or retry later.</li>
      <li>Use the <a href="/charts">GasFees.org multichain tracker</a> and the <a href="/blockchains/linea">Linea hub</a> for context, then confirm in-wallet.</li>
      <li>Batch actions where a dApp supports it, and keep transactions as data-efficient as practical.</li>
    </ul>
    <p>Hardware wallets improve signing security; they do not change the network fee itself.</p>

    <h2>Track and compare</h2>
    <p>Open the <a href="/charts">GasFees.org multichain tracker</a> for live or near-live EVM quotes where data is available. If Linea is temporarily missing or incomplete, treat this guide and the hub as background, then verify inside your wallet or dApp. Pair monitoring with <a href="/topics/gas-fees">gas fee basics</a> and <a href="/topics/layer-2-rollups">Layer 2 / rollups</a> so you understand when L1 blob conditions affect multiple networks.</p>

    <h2>Linea vs related chains</h2>
    <p>Start comparisons from curated hubs:</p>
    <ul>
      <li><a href="/blockchains/ethereum">Ethereum gas fees hub</a> (mainnet context)</li>
      <li><a href="/blockchains/base">Base gas fees hub</a></li>
      <li><a href="/blockchains/arbitrum">Arbitrum gas fees hub</a></li>
    </ul>
    <p>Linea, Base, and Arbitrum are major Ethereum L2s that use ETH for gas and benefit from post-EIP-4844 data costs. Differences appear in rollup type (zkEVM validity proofs for Linea versus optimistic approaches for Base and Arbitrum), ecosystem focus (Linea’s Consensys / MetaMask ties), fee floor behavior, and app mix. Relative ranking of costs shifts with local demand and Ethereum blob conditions. No single chain is permanently cheapest for every action — check current estimates for the transaction you want to perform.</p>

    <h2>Sources</h2>
    <ul>
      <li><a href="https://docs.linea.build" rel="noopener noreferrer" target="_blank">Linea documentation</a> (Consensys) — architecture, gas, and RPC methods including <code>linea_estimateGas</code></li>
      <li><a href="https://ethereum.org/en/developers/docs/gas/" rel="noopener noreferrer" target="_blank">ethereum.org — Gas and fees</a></li>
      <li><a href="https://ethereum.org/en/roadmap/danksharding/" rel="noopener noreferrer" target="_blank">ethereum.org — Danksharding / blobs (EIP-4844 context)</a></li>
      <li><a href="/methodology">GasFees.org methodology</a> — how we label estimates</li>
    </ul>

    <p>In summary, Linea gas fees are ETH-denominated EVM-style costs that cover both fast L2 execution and the security of Ethereum settlement. They are generally low for everyday use, sensitive to demand and data costs, and best managed by checking live estimates, avoiding unnecessary complexity, and comparing alternatives when timing is flexible.</p>
  `,
} as const;
