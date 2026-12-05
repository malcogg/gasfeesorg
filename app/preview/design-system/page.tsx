import type { Metadata } from "next";
import { LiveDot } from "@/components/redesign/live-dot";
import { StatCard } from "@/components/redesign/stat-card";
import { AffiliateDisclosure } from "@/components/affiliate/affiliate-disclosure";
import { isRedesignEnabled } from "@/lib/redesign/flag";
import { gasEstimateAssumptions, gasEstimateActionMeta } from "@/content/gas-estimates";

export const metadata: Metadata = {
  title: "Design system preview",
  description: "Internal redesign component preview. Not for indexing.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/preview/design-system" },
};

export default function DesignSystemPreviewPage() {
  const redesign = isRedesignEnabled();

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-5 py-12">
      <div>
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-muted uppercase">Preview · noindex</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Design system</h1>
        <p className="mt-3 text-muted">
          Flag <code className="font-mono text-sm">NEXT_PUBLIC_REDESIGN</code> is{" "}
          <strong>{redesign ? "ON" : "OFF"}</strong>. Tokens and chrome below require the flag for full dark theme.
        </p>
      </div>

      <section className="rd-card space-y-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Live status</h2>
          <LiveDot />
        </div>
        <p className="text-sm text-muted">Pulsing cyan live indicator (disabled under prefers-reduced-motion).</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Stat cards</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <StatCard label="Safe" value="0.42 gwei" tone="low" hint="Low fee band" />
          <StatCard label="Propose" value="1.10 gwei" tone="med" hint="Moderate fee band" />
          <StatCard label="Fast" value="18.0 gwei" tone="high" hint="High fee band" />
        </div>
      </section>

      <section className="rd-card p-6">
        <h2 className="text-xl font-semibold">Gas estimate assumptions</h2>
        <p className="mt-2 text-sm text-muted">
          From <code className="font-mono">content/gas-estimates.ts</code> (v{gasEstimateAssumptions.version}).
        </p>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          {Object.entries(gasEstimateActionMeta).map(([key, meta]) => (
            <li key={key}>
              <span className="font-medium text-foreground">{meta.label}</span>
              {meta.estimated ? " · Estimated" : " · Exact base"} — {meta.description}
            </li>
          ))}
        </ul>
      </section>

      <section className="rd-card space-y-4 p-6">
        <h2 className="text-xl font-semibold">Surfaces</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[16px] border border-line bg-background p-4 text-sm">background</div>
          <div className="rounded-[16px] border border-line bg-surface p-4 text-sm">surface</div>
          <div className="rounded-[16px] border border-line bg-surface-alt p-4 text-sm">raised / surface-alt</div>
        </div>
        <div className="rd-glass rounded-[16px] p-4 text-sm">Glass panel sample</div>
      </section>

      <AffiliateDisclosure />
    </div>
  );
}
