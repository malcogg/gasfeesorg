import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { SectionHeader } from "@/components/section-header";
import {
  ARBITRUM_NODE_INTERFACE,
  OP_STACK_GAS_PRICE_ORACLE,
  gasEstimateActionMeta,
  gasEstimateAssumptions,
} from "@/content/gas-estimates";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Methodology",
  description:
    "How GasFees.org sources live gas prices and labels estimated USD costs for send, swap, and bridge actions.",
  path: "/methodology",
});

export default function MethodologyPage() {
  return (
    <PageShell className="max-w-4xl">
      <SectionHeader
        eyebrow="Trust"
        title="How we estimate costs"
        description="Live fees come from explorer oracles and keyed RPCs. USD action costs use documented gas-unit assumptions — never wallet quotes."
      />
      <div className="content-flow mt-10">
        <h2>Data sources</h2>
        <p>
          A single server-side job refreshes quotes about every{" "}
          {Math.round(gasEstimateAssumptions.freshness.refreshIntervalMs / 1000)} seconds. Visitors read from our API
          cache — browsers never call Etherscan or RPC providers directly.
        </p>
        <ul>
          <li>
            <strong>Etherscan API V2 gas oracle</strong> when available for a chain.
          </li>
          <li>
            <strong>RPC fallback</strong> (Alchemy/keyed URLs first, then official public endpoints as last resort) for
            Base, OP Mainnet, Arbitrum One, and other gaps: <code>eth_gasPrice</code> and optionally{" "}
            <code>eth_feeHistory</code>.
          </li>
          <li>
            <strong>Token USD</strong> from CoinGecko simple price when available.
          </li>
        </ul>
        <p>
          Quotes newer than {gasEstimateAssumptions.freshness.liveMaxAgeMs / 1000}s may be labeled live. Older quotes are
          marked stale. Homepage surfaces omit chains with no usable data rather than showing empty gwei.
        </p>

        <h2>Per-chain send cost formulas</h2>
        <p>Config version {gasEstimateAssumptions.version}. Units: {gasEstimateAssumptions.sendGasUnits.toLocaleString()} gas for a simple transfer unless noted.</p>
        <ul>
          <li>
            <strong>Ethereum / oracle EVM chains:</strong>{" "}
            <code>send USD = proposeGwei × {gasEstimateAssumptions.sendGasUnits.toLocaleString()} / 1e9 × tokenUSD</code>.
          </li>
          <li>
            <strong>Base &amp; OP Mainnet (OP Stack):</strong> L2 execution as above, plus L1 data fee from{" "}
            <code>GasPriceOracle.getL1FeeUpperBound</code> at <code>{OP_STACK_GAS_PRICE_ORACLE}</code> using a{" "}
            {gasEstimateAssumptions.opStackSampleTxBytes}-byte unsigned transfer size. Total = execution + L1. If the
            oracle call fails, we label the row <strong>execution only</strong> and do not present it as a full send
            total.
          </li>
          <li>
            <strong>Arbitrum One:</strong> <code>eth_estimateGas</code> for a simple transfer (includes L1 component per
            Arbitrum docs) × <code>eth_gasPrice</code>, then × token USD. Fallback without estimateGas is marked{" "}
            <strong>execution only</strong>. NodeInterface reference address: <code>{ARBITRUM_NODE_INTERFACE}</code>.
          </li>
        </ul>

        <h2>Fee status labels (cheap / normal / busy)</h2>
        <p>
          Labels come from <strong>USD send cost</strong>, never from comparing raw gwei across chains. Until 7-day
          history exists: cheap ≤ ${gasEstimateAssumptions.feeStatusUsd.cheapMax}, normal ≤ $
          {gasEstimateAssumptions.feeStatusUsd.normalMax}, otherwise busy. Later: each chain vs its own 7-day median (±20%).
        </p>

        <h2>Estimated actions</h2>
        <p>
          Swap, bridge, mint, and approval rows are labeled Estimated. They multiply live gwei and token price by
          documented gas-unit assumptions:
        </p>
        <ul>
          {(Object.keys(gasEstimateActionMeta) as Array<keyof typeof gasEstimateActionMeta>).map((key) => (
            <li key={key}>
              <strong>{gasEstimateActionMeta[key].label}</strong>
              {gasEstimateActionMeta[key].estimated ? " (Estimated)" : ""} — {gasEstimateActionMeta[key].description}{" "}
              ({gasEstimateAssumptions[key].toLocaleString()} gas units)
            </li>
          ))}
        </ul>

        <h2>Display rules</h2>
        <ul>
          <li>USD: two decimal places; values under $0.01 show as &lt;$0.01.</li>
          <li>Gwei: spaced unit form, e.g. <code>0.32 gwei</code>.</li>
          <li>Ticker, widget, and tables share one <code>updatedAt</code> timestamp per refresh.</li>
        </ul>

        <h2>What this is not</h2>
        <p>
          These figures are educational. Your wallet may quote a different max fee, priority fee, or contract gas usage.
          Always confirm in-wallet before signing.
        </p>

        <p>
          Related:{" "}
          <Link href="/editorial-policy" className="font-medium text-accent-strong underline">
            Editorial policy
          </Link>{" "}
          ·{" "}
          <Link href="/affiliate-disclosure" className="font-medium text-accent-strong underline">
            Affiliate disclosure
          </Link>
        </p>
      </div>
    </PageShell>
  );
}
