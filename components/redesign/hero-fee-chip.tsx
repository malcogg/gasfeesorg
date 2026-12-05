"use client";

import Link from "next/link";
import { useEvmGasFees } from "@/hooks/use-evm-gas-fees";
import { formatGweiWithUnit, formatUsd } from "@/lib/gas/format";

/**
 * Compact live fee chip for article heroes.
 * Hides when the chain quote is missing or not ok — never invents numbers.
 */
export function HeroFeeChip({
  chainId,
  chainLabel,
}: {
  chainId: number;
  chainLabel: string;
}) {
  const { data, isLoading } = useEvmGasFees({ surface: "home" });
  const quote = data?.chains.find((chain) => chain.chainId === chainId);

  if (isLoading && !quote) {
    return (
      <p className="rd-hero-fee-chip rd-hero-fee-chip-loading" aria-busy="true">
        Loading {chainLabel} fee…
      </p>
    );
  }

  if (!quote || quote.status !== "ok" || quote.freshness === "stale") {
    return (
      <p className="rd-hero-fee-chip rd-hero-fee-chip-muted">
        <Link href="/charts" className="underline underline-offset-2">
          Open live tracker
        </Link>
        <span aria-hidden> · </span>
        {chainLabel} quote unavailable
      </p>
    );
  }

  const send =
    quote.costCompleteness === "execution_only"
      ? null
      : quote.transferCostUsd;
  const gwei = quote.proposeGasPrice;

  return (
    <p className="rd-hero-fee-chip" title={`Updated ${quote.updatedAt}`}>
      <span className="rd-hero-fee-chip-name">{chainLabel}</span>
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
      <Link href="/charts" className="rd-hero-fee-chip-link">
        Tracker
      </Link>
    </p>
  );
}
