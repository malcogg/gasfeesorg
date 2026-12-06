import Link from "next/link";
import { affiliateDisclosureSummary } from "@/content/affiliates";

export function AffiliateDisclosure({
  variant = "inline",
  detail,
}: {
  variant?: "inline" | "page";
  detail?: string;
}) {
  if (variant === "page") {
    return (
      <aside className="rounded-3xl border border-line bg-surface-alt p-6 text-sm leading-7 text-muted">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-accent-strong uppercase">
          Affiliate disclosure
        </p>
        <p className="mt-3 text-foreground">{detail ?? affiliateDisclosureSummary}</p>
        <p className="mt-3">
          Editorial coverage is independent of affiliate partnerships. We do not publish fake ratings, fabricated
          reviews, or invented pricing. When pricing is mentioned, verify current pricing with the provider.
        </p>
      </aside>
    );
  }

  return (
    <p className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm leading-6 text-muted" data-affiliate-disclosure>
      <span className="font-medium text-foreground">Disclosure: </span>
      {detail ?? affiliateDisclosureSummary}{" "}
      <Link href="/affiliate-disclosure" className="font-medium text-accent-strong underline">
        Learn more
      </Link>
      .
    </p>
  );
}
