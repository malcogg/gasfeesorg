import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { AptosCalculator } from "./aptos-calculator";

const path = "/tools/aptos-gas-fee-calculator";

export const metadata = buildMetadata({
  title: "Aptos Gas Fee Calculator",
  description:
    "Estimate Aptos transaction costs from instruction gas, storage gas, and payload size. Educational model with methodology notes — not a wallet quote.",
  path,
});

export default function AptosCalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Tools", href: "/tools" },
          { name: "Aptos Gas Fee Calculator", href: path },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Aptos Gas Fee Calculator",
          url: `https://gasfees.org${path}`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          description:
            "Estimate Aptos transaction costs from instruction gas, storage gas, and payload size assumptions.",
        }}
      />
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent-strong uppercase">Tool</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight">Aptos Gas Fee Calculator</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
        Estimate Aptos fees from instruction gas, storage gas, and payload size. This is an educational model,
        not a wallet quote.
      </p>
      <AptosCalculator />
      <div className="content-flow mt-10 max-w-3xl">
        <h2>Methodology</h2>
        <p>
          The calculator follows the legacy WordPress example: add instruction gas, storage gas, base payload
          gas, and extra payload gas above the large transaction cutoff, then convert to external gas units.
        </p>
        <p>
          Pair this tool with the <Link href="/blockchains/aptos">Aptos hub</Link>,{" "}
          <Link href="/what-are-aptos-gas-fees">Aptos gas fees guide</Link>, and the{" "}
          <Link href="/charts">multichain tracker</Link>.
        </p>
      </div>
    </div>
  );
}
