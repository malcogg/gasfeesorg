export function LiveDot({ label = "Live" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
      <span className="rd-live-dot" aria-hidden />
      {label}
    </span>
  );
}
