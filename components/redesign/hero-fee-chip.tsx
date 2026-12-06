"use client";

import Link from "next/link";
import { useEvmGasFees } from "@/hooks/use-evm-gas-fees";
import { formatGweiWithUnit, formatUsd } from "@/lib/gas/format";

/**
 * Compact live fee chip for article heroes and the sticky scroll bar.
 * Hides invented numbers — missing/stale quotes degrade gracefully.
 */
export function HeroFeeChip({
  chainId,
  chainLabel,
  variant = "hero",
}: {
  chainId: number;
  chainLabel: string;
  variant?: "hero" | "bar";
}) {
  const { data, isLoading } = useEvmGasFees({ surface: "home" });
  const quote = data?.chains.find((chain) => chain.chainId === chainId);
  const rootClass = variant === "bar" ? "rd-bar-fee-chip" : "rd-hero-fee-chip";

  if (isLoading && !quote) {
    return (
      <p className={`${rootClass} ${rootClass}-loading`} aria-busy="true">
        Loading {chainLabel} fee…
      </p>
    );
  }

  if (!quote || quote.status !== "ok" || quote.freshness === "stale") {
    return (
      <p className={`${rootClass} ${rootClass}-muted`}>
        <Link href="/charts" className="underline underline-offset-2">
          Tracker
        </Link>
        {variant === "hero" ? (
          <>
            <span aria-hidden> · </span>
            {chainLabel} quote unavailable
          </>
        ) : null}
      </p>
    );
  }

  const send =
    quote.costCompleteness === "execution_only" ? null : quote.transferCostUsd;
  const gwei = quote.proposeGasPrice;

  return (
    <p className={rootClass} title={`Updated ${quote.updatedAt}`}>
      <span className={`${rootClass}-name`}>{chainLabel}</span>
      <span aria-hidden>·</span>
      {send !== null && send !== undefined ? (
        <>
          <span>
            send <strong>{formatUsd(send)}</strong>
          </span>
          <span aria-hidden>·</span>
        </>
      ) : quote.executionOnlyTransferCostUsd != null ? (
        <>
          <span>
            exec. <strong>{formatUsd(quote.executionOnlyTransferCostUsd)}</strong>
          </span>
          <span aria-hidden>·</span>
        </>
      ) : null}
      {gwei != null ? <span>{formatGweiWithUnit(gwei)}</span> : null}
      <span aria-hidden>·</span>
      <Link href="/charts" className={`${rootClass}-link`}>
        Tracker
      </Link>
    </p>
  );
}
