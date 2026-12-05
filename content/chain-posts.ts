import chainRegistry from "@/content/blockchain-content-registry.json";
import { defaultAuthor } from "@/content/authors";
import { lineaGuide } from "@/content/chain-guides/linea";
import { getChainNetworkBySlug } from "@/content/chain-networks";
import { postSchema, type Post } from "@/lib/content/schemas";

const editorialGuides: Record<
  string,
  {
    excerpt: string;
    html: string;
    quickAnswer: string;
    updatedAt: string;
    liveFeeChainSlug: string;
  }
> = {
  [lineaGuide.slug]: lineaGuide,
};

type ChainRegistryItem = {
  name: string;
  slug: string;
  chainId: number;
  nativeToken: string;
  ecosystem: string;
  feeModel: string;
  explorerUrl: string;
  priority: "high" | "medium" | "low";
  status: string;
  angles: string[];
  relatedChains: string[];
};

const publishedChains = (chainRegistry as ChainRegistryItem[]).filter((chain) => chain.status === "draft-ready");
const publishedSlugs = new Set([
  "ethereum",
  "aptos",
  "base",
  "arbitrum",
  "solana",
  "polygon",
  "bnb-smart-chain",
  ...publishedChains.map((chain) => chain.slug),
]);

function titleFor(chain: ChainRegistryItem) {
  return `What Are ${chain.name} Gas Fees?`;
}

function postSlugFor(chain: ChainRegistryItem) {
  return `what-are-${chain.slug}-gas-fees`;
}

function displayName(slug: string) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function relatedLinks(chain: ChainRegistryItem) {
  return chain.relatedChains
    .filter((slug) => publishedSlugs.has(slug))
    .map((slug) => `<li><a href="/blockchains/${slug}">${displayName(slug)} gas fees hub</a></li>`)
    .join("");
}

function angleDrivenIntro(chain: ChainRegistryItem) {
  const primaryAngle = chain.angles[0] ?? chain.ecosystem;
  const secondaryAngle = chain.angles[1];

  return `${chain.name} gas fees are paid in <strong>${chain.nativeToken}</strong> and sit at the intersection of ${primaryAngle}${
    secondaryAngle ? ` and ${secondaryAngle}` : ""
  }. Unlike a generic fee explainer, this guide focuses on how ${chain.name} prices computation and data so you can decide whether to transact now, wait, or route through a related network.`;
}

function quickAnswerFor(chain: ChainRegistryItem) {
  const isL2 = /layer 2|rollup/i.test(chain.ecosystem);
  return `${chain.name} fees move with demand, contract complexity, and wallet gas settings. A simple ${chain.nativeToken} transfer is usually cheaper than a swap, approval, mint, or bridge because those actions execute more contract logic${
    isL2 ? " and may include settlement-related data costs on Ethereum" : ""
  }. Check the <a href="/charts">live multichain tracker</a> and confirm the final wallet estimate before signing.`;
}

function htmlFor(chain: ChainRegistryItem) {
  const angles = chain.angles.map((angle) => `<li>${angle}</li>`).join("");
  const related = relatedLinks(chain);
  const isL2 = /layer 2|rollup/i.test(chain.ecosystem);

  return `
    <p>${angleDrivenIntro(chain)}</p>

    <h2>How ${chain.name} gas fees work</h2>
    <p>${chain.name} is categorized as <strong>${chain.ecosystem}</strong>. Fee model: ${chain.feeModel}</p>
    <ul>
      <li>Native gas token: <strong>${chain.nativeToken}</strong></li>
      <li>Chain ID: <strong>${chain.chainId}</strong></li>
      <li>Explorer: <a href="${chain.explorerUrl}" rel="noopener noreferrer" target="_blank">${chain.explorerUrl}</a></li>
      <li>Chain hub: <a href="/blockchains/${chain.slug}">/blockchains/${chain.slug}</a></li>
    </ul>

    <h2>What moves ${chain.name} fees up or down?</h2>
    <p>On ${chain.name}, the practical drivers are network congestion, campaign-driven app traffic, and how much gas your transaction consumes. Chain-specific angles to watch:</p>
    <ul>${angles}</ul>

    <h2>Cost ladder for common actions</h2>
    <p>Use this as a relative ladder, not a live quote. Absolute prices change; relative complexity usually does not.</p>
    <ol>
      <li><strong>Transfer</strong> — typically the cheapest on-chain action.</li>
      <li><strong>Token approval</strong> — writes permissions; often costs more than a transfer.</li>
      <li><strong>Swap</strong> — touches liquidity contracts and usually costs more than an approval.</li>
      <li><strong>Bridge</strong> — may bill both source and destination networks.</li>
      <li><strong>Mint / claim</strong> — highly contract-dependent; demand spikes can dominate.</li>
    </ol>

    <h2>How to reduce ${chain.name} gas fees</h2>
    <ul>
      <li>Wait for quieter periods when the transaction is not urgent.</li>
      <li>Avoid repeat approvals when an existing allowance already works.</li>
      <li>Compare the same action on related networks before bridging value.</li>
      <li>Read the wallet estimate carefully; reject outlier quotes and retry later.</li>
      <li>Use GasFees.org tools: <a href="/charts">tracker</a>${
        chain.slug === "aptos" ? `, <a href="/tools/aptos-gas-fee-calculator">Aptos calculator</a>` : ""
      }, and the <a href="/blockchains/${chain.slug}">${chain.name} hub</a>.</li>
    </ul>

    <h2>Track and compare</h2>
    <p>Open the <a href="/charts">GasFees.org multichain tracker</a> for live oracle-backed EVM quotes where available. If ${chain.name} is missing from the live table, treat the hub and this guide as context, then verify costs in-wallet. Pair this article with <a href="/topics/gas-fees">gas fee basics</a>${
      isL2 ? ` and <a href="/topics/layer-2-rollups">Layer 2 / rollups</a>` : ""
    }.</p>

    ${
      related
        ? `<h2>${chain.name} vs related chains</h2><p>Start comparisons from curated hubs rather than archive pages:</p><ul>${related}</ul>`
        : ""
    }
  `;
}

export const chainPosts: Post[] = publishedChains.map((chain) => {
  const slug = postSlugFor(chain);
  const editorial = editorialGuides[slug];
  const network = getChainNetworkBySlug(chain.slug);

  return postSchema.parse({
    sourceId: undefined,
    slug,
    title: titleFor(chain),
    excerpt:
      editorial?.excerpt ??
      `${chain.name} gas fees are paid in ${chain.nativeToken}. Learn the fee model, what changes costs, and how to compare ${chain.name} with related networks before you transact.`,
    html: editorial?.html ?? htmlFor(chain),
    quickAnswer: editorial?.quickAnswer ?? quickAnswerFor(chain),
    liveFeeChainSlug: editorial?.liveFeeChainSlug ?? (network ? chain.slug : undefined),
    publishedAt: "2026-04-25",
    updatedAt: editorial?.updatedAt ?? "2026-12-05",
    author: defaultAuthor.name,
    categories: [chain.ecosystem, "Gas Fees"],
    tags: [chain.slug, chain.nativeToken.toLowerCase(), "gas fees", "blockchain fees"],
    related: [
      ...chain.relatedChains
        .map((relatedSlug) => publishedChains.find((relatedChain) => relatedChain.slug === relatedSlug))
        .filter((relatedChain) => relatedChain !== undefined)
        .map((relatedChain) => postSlugFor(relatedChain)),
    ],
    cleanupStatus: "preserve",
    seo: {
      title: `${titleFor(chain)} | Fee Model, Costs, and Tracking`,
      description:
        editorial?.excerpt ??
        `${chain.name} gas fees explained: ${chain.nativeToken} fee model, cost drivers, transaction ladder, and links to the live tracker and ${chain.name} hub.`,
    },
  });
});
