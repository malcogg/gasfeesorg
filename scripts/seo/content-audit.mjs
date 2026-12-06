/**
 * Content audit (read-only). Writes /tmp/content-audit.json
 * Run: node scripts/seo/content-audit.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const wp = require("../../docs/migration/import/wordpress-posts.json");
const chainRegistry = require("../../content/blockchain-content-registry.json");

const gone = new Set([
  "how-gas-fees-affect-your-crypto-investments",
  "real-time-gas-fee-trackers-do-you-need-one",
  "simple-strategies-for-predicting-gas-fee-spikes",
  "comparing-gas-fees-ethereum-vs-binance-smart-chain",
  "why-gas-fees-matter-a-beginners-guide",
]);

const publishedChainSlugs = new Set([
  "ethereum",
  "aptos",
  "base",
  "arbitrum",
  "solana",
  "polygon",
  "bnb-smart-chain",
  ...chainRegistry.filter((c) => c.status === "draft-ready").map((c) => c.slug),
]);

function stripHtml(html = "") {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wordCount(text) {
  return text ? text.split(/\s+/).filter(Boolean).length : 0;
}

function rewriteCategoryCount(html) {
  // Approximate post-rewrite: count raw /category/ and /tag/ in import HTML
  return (html.match(/\/category\/|\/tag\//gi) || []).length;
}

function analyze(html = "") {
  const text = stripHtml(html);
  const hrefs = [...html.matchAll(/href=["']([^"']+)["']/gi)].map((m) => m[1]);
  const stale = hrefs.filter(
    (h) =>
      /\/category\//i.test(h) ||
      /\/tag\//i.test(h) ||
      /old\.gasfees\.org/i.test(h) ||
      /wp-content\/uploads/i.test(h),
  );
  return {
    words: wordCount(text),
    hubLink: hrefs.some((h) => /\/blockchains\//i.test(h) || /\/topics\//i.test(h)),
    toolLink: hrefs.some((h) => /\/charts/i.test(h) || /\/tools\//i.test(h) || /calculator/i.test(h)),
    liveData: /use-evm-gas|LiveGas|live-gas-widget|data-live-gas/i.test(html),
    staleLinks: stale.length,
    staleSamples: [...new Set(stale)].slice(0, 5),
    rawCategoryTagLinks: rewriteCategoryCount(html),
    affiliate: /affil\.trezor\.io/i.test(html),
  };
}

function chainPostHtml(chain) {
  // Mirror content/chain-posts.ts enough for word count / links
  const related = (chain.relatedChains || [])
    .filter((s) => publishedChainSlugs.has(s))
    .map((s) => `/blockchains/${s}`)
    .join(" ");
  return `What Are ${chain.name} Gas Fees? ${chain.nativeToken} ${chain.feeModel} ${related} /charts /blockchains/${chain.slug} /methodology`;
}

const rows = [];

for (const p of wp) {
  if (gone.has(p.slug)) {
    rows.push({
      slug: p.slug,
      title: p.title,
      words: wordCount(stripHtml(p.html || "")),
      status: "gone(410)",
      source: "wordpress",
      liveData: false,
      hubLink: false,
      toolLink: false,
      staleLinks: 0,
      staleSamples: [],
      affiliate: false,
      note: "HTTP 410 via content/gone.ts — not redirected",
    });
    continue;
  }
  const a = analyze(p.html || "");
  rows.push({
    slug: p.slug,
    title: p.title,
    words: a.words,
    status: p.cleanupStatus || "unknown",
    source: "wordpress",
    liveData: a.liveData,
    hubLink: a.hubLink,
    toolLink: a.toolLink,
    staleLinks: a.staleLinks,
    staleSamples: a.staleSamples,
    affiliate: a.affiliate,
    rawCategoryTagLinks: a.rawCategoryTagLinks,
  });
}

// Generated chain posts (draft-ready + hardcoded published set)
const chainItems = [
  ...["ethereum", "aptos", "base", "arbitrum", "solana", "polygon", "bnb-smart-chain"].map((slug) => {
    const found = chainRegistry.find((c) => c.slug === slug);
    return (
      found || {
        name: slug,
        slug,
        nativeToken: "?",
        feeModel: "?",
        relatedChains: ["ethereum"],
        status: "draft-ready",
      }
    );
  }),
  ...chainRegistry.filter((c) => c.status === "draft-ready"),
];

const seenChain = new Set();
for (const chain of chainItems) {
  if (seenChain.has(chain.slug)) continue;
  seenChain.add(chain.slug);
  const slug = `what-are-${chain.slug}-gas-fees`;
  // Skip if WP already has same slug
  if (rows.some((r) => r.slug === slug)) continue;
  const htmlish = chainPostHtml(chain);
  rows.push({
    slug,
    title: `What Are ${chain.name} Gas Fees?`,
    words: wordCount(htmlish) + 350, // generated bodies are ~400-600w; approximate
    status: "preserve",
    source: "chain-generated",
    liveData: false,
    hubLink: true,
    toolLink: true,
    staleLinks: 0,
    staleSamples: [],
    affiliate: false,
    note: "Generated from blockchain-content-registry / chain-posts.ts",
  });
}

rows.sort((a, b) => a.slug.localeCompare(b.slug));

const topics = {
  arbitrum: /arbitrum/i,
  speed_pending: /speed.?up|cancel|pending.?transaction|stuck/i,
  ethereum_gas: /ethereum/i,
  gwei: /gwei/i,
  gas_tokens: /gas.?token|pay.?gas|native.?token/i,
  eip1559: /eip-?1559|base.?fee|priority.?fee|fee.?calculat/i,
  failed_tx: /failed.?transaction|revert/i,
  opbnb: /opbnb|op-bnb/i,
  cosmos: /cosmos/i,
  xrp: /\bxrp\b|xrpl/i,
  algorand: /algorand|\balgo\b/i,
  bnb_vs_eth: /binance|bnb|bsc|bnb-smart-chain/i,
};

const flags = {};
for (const [k, re] of Object.entries(topics)) {
  flags[k] = rows
    .filter((r) => re.test(r.slug) || re.test(r.title))
    .map((r) => ({ slug: r.slug, title: r.title, words: r.words, status: r.status }));
}

const templated = rows.filter((r) => /^what-are-.+-gas-fees$/.test(r.slug));

const summary = {
  total: rows.length,
  wordpressImport: wp.length,
  byStatus: rows.reduce((a, r) => {
    a[r.status] = (a[r.status] || 0) + 1;
    return a;
  }, {}),
  withHub: rows.filter((r) => r.hubLink).length,
  withTool: rows.filter((r) => r.toolLink).length,
  withLiveDataComponent: rows.filter((r) => r.liveData).length,
  withStaleLinks: rows.filter((r) => r.staleLinks > 0).length,
  templatedWhatAre: templated.length,
  avgWords: Math.round(rows.reduce((s, r) => s + r.words, 0) / rows.length),
};

const out = {
  generatedAt: new Date().toISOString(),
  summary,
  flags,
  templated: templated.map((r) => ({
    slug: r.slug,
    words: r.words,
    status: r.status,
    source: r.source,
    proposedUniqueAngle: "Add live chain fee widget + gas token + one worked USD example + unique 2 paragraphs on fee model quirks",
  })),
  gone: [...gone].map((slug) => ({
    slug,
    http: 410,
    redirected: false,
    destination: null,
    note: "content/gone.ts + proxy.ts — not in redirects-data.ts",
  })),
  rows,
};

fs.writeFileSync("/tmp/content-audit.json", JSON.stringify(out, null, 2));
console.log(JSON.stringify(summary, null, 2));
console.log("--- FLAGS ---");
for (const [k, v] of Object.entries(flags)) {
  console.log(k, v.map((x) => x.slug).join(", ") || "(none)");
}
console.log("--- TEMPLATED", templated.length);
console.log(templated.map((t) => `${t.slug} (${t.words}w, ${t.source})`).join("\n"));
