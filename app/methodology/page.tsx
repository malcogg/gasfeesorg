import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { SectionHeader } from "@/components/section-header";
import { gasEstimateActionMeta, gasEstimateAssumptions } from "@/content/gas-estimates";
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
        description="Live fees come from public gas oracles. USD action costs use documented gas-unit assumptions — never wallet quotes."
      />
      <div className="content-flow mt-10">
        <h2>Live gas prices</h2>
        <p>
          Chain fees refresh from explorer gas oracles (Etherscan API V2) on a short interval. When a chain or price feed
          is unavailable, we show Unavailable instead of stale numbers.
        </p>

        <h2>USD send costs</h2>
        <p>
          Native transfer estimates use {gasEstimateAssumptions.sendGasUnits.toLocaleString()} gas units (the EVM base
          transfer) times the average propose fee and a CoinGecko native-token USD price.
        </p>

        <h2>Estimated actions</h2>
        <p>
          Swap, bridge, mint, and approval rows are labeled Estimated. They multiply the same live gwei and token price
          by documented gas-unit assumptions (config version {gasEstimateAssumptions.version}):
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
