import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "../..");
const registryPath = path.join(rootDir, "content/blockchain-content-registry.json");
const importedPostsPath = path.join(rootDir, "docs/migration/import/wordpress-posts.json");
const outputDir = path.join(rootDir, "docs/content-drafts/blockchains");
const reportPath = path.join(rootDir, "docs/content-drafts/blockchain-coverage-report.json");

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function matchesChain(post, chain) {
  const aliases = new Set([
    chain.name,
    chain.slug,
    chain.slug.replace(/-/g, " "),
    chain.name.replace(/\s+one$/i, ""),
  ]);

  if (chain.slug === "bnb-smart-chain") {
    aliases.add("binance smart chain");
    aliases.add("bsc");
  }

  if (chain.slug === "zksync-era") {
    aliases.add("zksync");
    aliases.add("zk sync");
  }

  if (chain.slug === "world-chain") {
    aliases.add("worldchain");
  }

  const haystack = [post.title, post.slug].join(" ").toLowerCase();

  return Array.from(aliases)
    .filter(Boolean)
    .some((alias) => {
      const normalizedAlias = String(alias).toLowerCase();
      return new RegExp(`(^|[^a-z0-9])${normalizedAlias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`).test(haystack);
    });
}

function classifyCoverage(posts, chain) {
  const matches = posts.filter((post) => matchesChain(post, chain));
  const gasMatches = matches.filter((post) => /gas fees?|transaction costs?|network fees?/i.test(`${post.title} ${post.slug}`));

  if (gasMatches.length > 0) {
    return {
      status: "covered",
      confidence: "medium",
      matches: gasMatches.slice(0, 5).map((post) => ({ title: post.title, slug: post.slug })),
    };
  }

  if (matches.length > 0) {
    return {
      status: "partial",
      confidence: "low",
      matches: matches.slice(0, 5).map((post) => ({ title: post.title, slug: post.slug })),
    };
  }

  return {
    status: "missing",
    confidence: "high",
    matches: [],
  };
}

function chainDraft(chain) {
  const title = `What Are ${chain.name} Gas Fees?`;
  const slug = `what-are-${chain.slug}-gas-fees`;
  const description = `Learn how ${chain.name} gas fees work, what token pays for transactions, why costs change, and how to estimate fees before using ${chain.name}.`;
  const related = chain.relatedChains.map((related) => `/blockchains/${related}`).join(", ");
  const angles = chain.angles.map((angle) => `- ${angle}`).join("\n");

  return `---
title: "${title}"
slug: "${slug}"
status: "draft"
priority: "${chain.priority}"
chain: "${chain.name}"
chainId: ${chain.chainId}
nativeToken: "${chain.nativeToken}"
ecosystem: "${chain.ecosystem}"
explorerUrl: "${chain.explorerUrl}"
seoDescription: "${description}"
---

# ${title}

${chain.name} gas fees are the transaction costs users pay to move assets, approve tokens, swap, mint, bridge, or interact with smart contracts on ${chain.name}. The native gas token is **${chain.nativeToken}**, and the fee model is best understood as: ${chain.feeModel}

## Quick Answer

${chain.name} fees depend on network demand, transaction complexity, and the gas settings used by the wallet or app. A simple transfer usually costs less than a swap or DeFi transaction because smart contracts use more gas. Users should check current fee conditions before signing and compare whether a related network offers a cheaper route.

## How ${chain.name} Gas Fees Work

${chain.name} belongs to the ${chain.ecosystem} category. In practice, that means users pay for computation, transaction inclusion, and smart contract execution. Wallets usually estimate this automatically, but the final cost still depends on the amount of gas used and the current gas price.

For ${chain.name}, the most important details to explain are:

- Native token: **${chain.nativeToken}**
- Chain ID: **${chain.chainId}**
- Explorer: ${chain.explorerUrl}
- Fee model: ${chain.feeModel}

## What Makes ${chain.name} Fees Go Up or Down?

Gas fees can rise when more users are competing for blockspace, when apps are running high-volume campaigns, or when a transaction uses a complex smart contract. Fees can fall when the network is quiet or when the app routes activity efficiently.

For this chain, the unique editorial angles are:

${angles}

## Example Transaction Types

| Activity | Typical fee behavior |
| --- | --- |
| Simple transfer | Usually the lowest-cost action because it uses less gas. |
| Token approval | Often costs more than a transfer because it writes contract permissions. |
| Swap | Usually costs more because it interacts with liquidity contracts. |
| Bridge transaction | Can include both source-chain and destination-chain costs. |
| NFT mint or claim | Can vary heavily with contract design and demand. |

## How to Reduce ${chain.name} Gas Fees

Users can usually reduce costs by waiting for quieter network periods, avoiding unnecessary token approvals, checking the transaction estimate before signing, and comparing whether a related chain offers the same action for less. For non-urgent transactions, timing often matters more than small wallet setting tweaks.

## ${chain.name} vs Related Chains

Useful internal comparison targets: ${related || "Ethereum, Layer 2 networks, and low-fee EVM chains"}.

This post should link to:

- /charts
- /blockchains/${chain.slug}
${chain.relatedChains.map((related) => `- /blockchains/${related}`).join("\n")}

## Editorial QA Before Publishing

- Verify the native token and chain ID.
- Confirm whether Etherscan API V2 gas oracle supports this chain.
- Add one current-fee screenshot or live tracker reference if available.
- Add 3-5 internal links to related GasFees.org guides.
- Avoid claiming this chain is always cheap; explain when fees can change.
`;
}

async function main() {
  const [registryRaw, importedPostsRaw] = await Promise.all([
    fs.readFile(registryPath, "utf8"),
    fs.readFile(importedPostsPath, "utf8"),
  ]);

  const registry = JSON.parse(registryRaw);
  const importedPosts = JSON.parse(importedPostsRaw);
  const report = registry.map((chain) => {
    const coverage = classifyCoverage(importedPosts, chain);
    const shouldDraft = chain.status === "draft-ready" && coverage.status !== "covered";

    return {
      ...chain,
      coverage,
      recommendedAction: shouldDraft ? "draft" : coverage.status === "covered" ? "refresh-or-link" : "review",
      draftPath: shouldDraft ? `docs/content-drafts/blockchains/${slugify(`what-are-${chain.slug}-gas-fees`)}.md` : null,
    };
  });

  await fs.rm(outputDir, { recursive: true, force: true });
  await fs.mkdir(outputDir, { recursive: true });

  for (const item of report) {
    if (item.recommendedAction !== "draft") continue;
    await fs.writeFile(path.join(rootDir, item.draftPath), chainDraft(item), "utf8");
  }

  await fs.writeFile(
    reportPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        summary: {
          totalChains: report.length,
          covered: report.filter((item) => item.coverage.status === "covered").length,
          partial: report.filter((item) => item.coverage.status === "partial").length,
          missing: report.filter((item) => item.coverage.status === "missing").length,
          draftsGenerated: report.filter((item) => item.recommendedAction === "draft").length,
        },
        chains: report,
      },
      null,
      2,
    ),
    "utf8",
  );

  console.log(`Coverage report written to ${path.relative(rootDir, reportPath)}`);
  console.log(`Drafts written to ${path.relative(rootDir, outputDir)}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
