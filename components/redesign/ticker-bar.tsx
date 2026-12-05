"use client";

import Link from "next/link";
import { LiveDot } from "@/components/redesign/live-dot";
import { useEvmGasFees, useRelativeUpdatedLabel } from "@/hooks/use-evm-gas-fees";
import { formatGweiWithUnit, formatUsd } from "@/lib/gas/format";

const TICKER_CHAIN_IDS = [1, 8453, 42161, 10, 137];

export function TickerBar() {
  const { data, isLoading, isError } = useEvmGasFees({ surface: "home" });
  const updatedLabel = useRelativeUpdatedLabel(data?.updatedAt);
  const chains = (data?.chains ?? [])
    .filter((chain) => TICKER_CHAIN_IDS.includes(chain.chainId) && chain.status === "ok")
    .sort((a, b) => TICKER_CHAIN_IDS.indexOf(a.chainId) - TICKER_CHAIN_IDS.indexOf(b.chainId));

  return (
    <div className="border-b border-line bg-background/90">
      <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto px-5 py-2.5 [scrollbar-width:none]">
        <div className="flex shrink-0 items-center gap-2">
          <LiveDot />
          <span className="font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
            Live
          </span>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-5">
          {isLoading && !data ? (
            <p className="font-mono text-xs text-muted">Loading fees…</p>
          ) : isError && !data ? (
            <p className="font-mono text-xs text-muted">Fees temporarily unavailable</p>
          ) : (
            chains.map((chain) => (
              <div key={chain.chainId} className="flex shrink-0 items-baseline gap-2 font-mono text-xs">
                <span className="text-muted">{chain.shortName}</span>
                <span className="tabular-nums text-foreground">
                  {formatGweiWithUnit(chain.proposeGasPrice)}
                </span>
                <span className="tabular-nums text-muted">{formatUsd(chain.transferCostUsd)}</span>
              </div>
            ))
          )}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <span className="hidden font-mono text-[0.65rem] text-muted sm:inline">
            {data?.updatedAt ? `updated ${updatedLabel}` : "—"}
          </span>
          <Link
            href="/charts"
            className="font-mono text-[0.65rem] font-semibold tracking-[0.14em] text-foreground uppercase underline-offset-4 hover:underline"
            data-cta="ticker_open_tracker"
          >
            Tracker
          </Link>
        </div>
      </div>
    </div>
  );
}
