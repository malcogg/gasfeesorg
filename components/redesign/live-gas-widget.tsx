"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LiveDot } from "@/components/redesign/live-dot";
import { gasEstimateAssumptions, gasEstimateActionMeta } from "@/content/gas-estimates";
import { useEvmGasFees } from "@/hooks/use-evm-gas-fees";
import { estimateActionUsd, formatGwei, formatUsd, relativeTimeLabel } from "@/lib/gas/format";

const WIDGET_CHAIN_IDS = [1, 8453, 42161, 10, 137];

export function LiveGasWidget({ className = "" }: { className?: string }) {
  const { data, isLoading, isError, isFetching } = useEvmGasFees();
  const chains = useMemo(
    () =>
      (data?.chains ?? [])
        .filter((chain) => WIDGET_CHAIN_IDS.includes(chain.chainId))
        .sort((a, b) => WIDGET_CHAIN_IDS.indexOf(a.chainId) - WIDGET_CHAIN_IDS.indexOf(b.chainId)),
    [data?.chains],
  );

  const [selectedId, setSelectedId] = useState<number>(1);
  const selected = chains.find((chain) => chain.chainId === selectedId) ?? chains[0];
  const gwei = selected?.proposeGasPrice ?? null;
  const price = selected?.tokenPriceUsd ?? null;

  const sendUsd = selected?.transferCostUsd ?? estimateActionUsd(gwei, price, gasEstimateAssumptions.sendGasUnits);
  const swapUsd = estimateActionUsd(gwei, price, gasEstimateAssumptions.swapGasUnits);
  const bridgeUsd = estimateActionUsd(gwei, price, gasEstimateAssumptions.bridgeGasUnits);

  return (
    <div
      className={`rd-card overflow-hidden ${className}`.trim()}
      style={{ minHeight: "17.5rem" }}
      aria-busy={isLoading && !data}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <LiveDot />
          <p className="font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
            Live gas costs
          </p>
        </div>
        <p className="font-mono text-[0.65rem] text-muted">
          {isFetching && !isLoading ? "Refreshing…" : data?.updatedAt ? `updated ${relativeTimeLabel(data.updatedAt)}` : "—"}
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto border-b border-line px-4 py-3 sm:px-5">
        {chains.length
          ? chains.map((chain) => {
              const active = selected?.chainId === chain.chainId;
              return (
                <button
                  key={chain.chainId}
                  type="button"
                  onClick={() => setSelectedId(chain.chainId)}
                  className={`shrink-0 rounded-[12px] border px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-line bg-surface-alt text-muted hover:text-foreground"
                  }`}
                >
                  {chain.shortName}
                </button>
              );
            })
          : WIDGET_CHAIN_IDS.map((id) => (
              <span
                key={id}
                className="shrink-0 rounded-[12px] border border-line bg-surface-alt px-3 py-1.5 font-mono text-xs text-muted"
              >
                …
              </span>
            ))}
      </div>

      <div className="grid gap-4 px-4 py-5 sm:grid-cols-[1.1fr_1fr] sm:px-5">
        <div>
          <p className="text-sm text-muted">{selected?.name ?? "Select a chain"}</p>
          <p className="mt-2 font-mono text-4xl font-semibold tracking-tight tabular-nums text-foreground">
            {isLoading && !data ? "—" : formatGwei(gwei)}
            <span className="ml-2 text-base font-medium text-muted">gwei</span>
          </p>
          {isError && !data ? (
            <p className="mt-3 text-sm text-muted">Live data unavailable. Open the tracker to retry.</p>
          ) : (
            <p className="mt-3 text-sm text-muted">
              Average propose fee · not a wallet quote.
            </p>
          )}
        </div>

        <div className="grid gap-2">
          <CostRow label={gasEstimateActionMeta.sendGasUnits.label} value={formatUsd(sendUsd)} estimated={false} />
          <CostRow
            label={gasEstimateActionMeta.swapGasUnits.label}
            value={formatUsd(swapUsd)}
            estimated={gasEstimateActionMeta.swapGasUnits.estimated}
          />
          <CostRow
            label={gasEstimateActionMeta.bridgeGasUnits.label}
            value={formatUsd(bridgeUsd)}
            estimated={gasEstimateActionMeta.bridgeGasUnits.estimated}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-5">
        <Link
          href="/methodology"
          className="text-xs text-muted underline-offset-4 hover:text-foreground hover:underline"
        >
          How we estimate
        </Link>
        <Link
          href="/charts"
          className="rounded-[12px] bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:opacity-90"
          data-cta="widget_open_tracker"
        >
          Open live gas tracker
        </Link>
      </div>
    </div>
  );
}

function CostRow({
  label,
  value,
  estimated,
}: {
  label: string;
  value: string;
  estimated: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[12px] border border-line bg-surface-alt px-3 py-2.5">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted">{label}</span>
        {estimated ? (
          <span className="font-mono text-[0.6rem] tracking-[0.12em] text-muted uppercase">Estimated</span>
        ) : null}
      </div>
      <span className="font-mono text-sm font-semibold tabular-nums text-foreground">{value}</span>
    </div>
  );
}
