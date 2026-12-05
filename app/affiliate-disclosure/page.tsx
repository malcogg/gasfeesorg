import { AffiliateDisclosure } from "@/components/affiliate/affiliate-disclosure";
import { PageShell } from "@/components/page-shell";
import { SectionHeader } from "@/components/section-header";
import { affiliatePartners } from "@/content/affiliates";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description:
    "How GasFees.org handles affiliate partnerships, sponsored links, and editorial independence.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <PageShell className="max-w-4xl">
      <SectionHeader
        eyebrow="Trust"
        title="Affiliate disclosure"
        description="We disclose commercial relationships clearly and keep product recommendations grounded in transaction-cost usefulness."
      />
      <div className="mt-10 space-y-6">
        <AffiliateDisclosure variant="page" />
        <div className="content-flow">
          <h2>Current partner categories</h2>
          <p>
            Partners may include hardware wallets, software wallets, exchanges, bridges, and crypto tax tools when
            they help readers execute or account for lower-cost transactions. Placeholder partner slots are never
            shown with fake ratings or invented pricing.
          </p>
          <ul>
            {affiliatePartners.map((partner) => (
              <li key={partner.id}>
                <strong>{partner.name}</strong> ({partner.category})
                {partner.placeholder ? " — link placeholder pending" : ""}
              </li>
            ))}
          </ul>
          <h2>How links appear</h2>
          <p>
            Affiliate links use <code>rel=&quot;sponsored nofollow noopener&quot;</code>. Pages that include them
            also show an inline disclosure near the recommendation.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
