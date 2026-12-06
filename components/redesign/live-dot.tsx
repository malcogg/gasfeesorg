export function LiveDot({ label = "Live", showLabel = true }: { label?: string; showLabel?: boolean }) {
  if (!showLabel) {
    return <span className="rd-live-dot" aria-hidden />;
  }

  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
      <span className="rd-live-dot" aria-hidden />
      {label}
    </span>
  );
}
