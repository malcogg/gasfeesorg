import type { ReactNode } from "react";

export function StatCard({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  tone?: "default" | "low" | "med" | "high";
}) {
  const toneClass =
    tone === "low"
      ? "text-[color:var(--gas-low)]"
      : tone === "med"
        ? "text-[color:var(--gas-med)]"
        : tone === "high"
          ? "text-[color:var(--gas-high)]"
          : "text-foreground";

  return (
    <div className="rd-card p-4">
      <p className="font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">{label}</p>
      <p className={`mt-2 font-mono text-2xl font-semibold tabular-nums tracking-tight ${toneClass}`}>{value}</p>
      {hint ? <p className="mt-2 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
