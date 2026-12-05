"use client";

import Link from "next/link";
import { ChainIcon } from "@/components/redesign/chain-icon";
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
    <div className="rd-ticker border-b border-line bg-background/90">
      <div className="rd-ticker-inner mx-auto flex max-w-7xl items-stretch gap-0 overflow-x-auto px-5 [scrollbar-width:none]">
        <div className="rd-ticker-live flex shrink-0 items-center gap-2 pr-4">
          <LiveDot showLabel={false} />
          <span className="font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
            Live
          </span>
        </div>

        <div className="rd-ticker-chains flex min-w-0 flex-1 items-stretch">
          {isLoading && !data ? (
            <p className="flex items-center px-3 font-mono text-xs text-muted">Loading fees…</p>
          ) : isError && !data ? (
            <p className="flex items-center px-3 font-mono text-xs text-muted">Fees temporarily unavailable</p>
          ) : (
            chains.map((chain) => (
              <div key={chain.chainId} className="rd-ticker-item">
                <ChainIcon chainId={chain.chainId} size={16} />
                <span className="rd-ticker-name">{chain.shortName}</span>
                <span className="rd-ticker-gwei tabular-nums">
                  {formatGweiWithUnit(chain.proposeGasPrice)}
                </span>
                <span className="rd-ticker-usd tabular-nums">{formatUsd(chain.transferCostUsd)}</span>
              </div>
            ))
          )}
        </div>

        <div className="rd-ticker-meta ml-auto flex shrink-0 items-center gap-3 pl-4">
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
