"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatedValue } from "@/components/redesign/animated-value";
import { LiveDot } from "@/components/redesign/live-dot";
import { gasEstimateAssumptions, gasEstimateActionMeta } from "@/content/gas-estimates";
import { useEvmGasFees, useRelativeUpdatedLabel } from "@/hooks/use-evm-gas-fees";
import { estimateActionUsd, formatGweiWithUnit, formatUsd } from "@/lib/gas/format";
import type { FeeLevel } from "@/lib/gas/types";

const WIDGET_CHAIN_IDS = [1, 8453, 42161, 10, 137];

export function LiveGasWidget({ className = "" }: { className?: string }) {
  const { data, isLoading, isError, isFetching } = useEvmGasFees({ surface: "home" });
  const updatedLabel = useRelativeUpdatedLabel(data?.updatedAt);
  const chains = useMemo(
    () =>
      (data?.chains ?? [])
        .filter((chain) => WIDGET_CHAIN_IDS.includes(chain.chainId) && chain.status === "ok")
        .sort((a, b) => WIDGET_CHAIN_IDS.indexOf(a.chainId) - WIDGET_CHAIN_IDS.indexOf(b.chainId)),
    [data?.chains],
  );

  const [selectedId, setSelectedId] = useState<number>(1);
  const selected = chains.find((chain) => chain.chainId === selectedId) ?? chains[0];
  const gwei = selected?.proposeGasPrice ?? null;
  const price = selected?.tokenPriceUsd ?? null;
  const feeLevel: FeeLevel = selected?.feeLevel ?? "normal";

  const sendUsd =
    selected?.transferCostUsd ??
    (selected?.costCompleteness === "execution_only" ? null : estimateActionUsd(gwei, price, gasEstimateAssumptions.sendGasUnits));
  const swapUsd = estimateActionUsd(gwei, price, gasEstimateAssumptions.swapGasUnits);
  const bridgeUsd = estimateActionUsd(gwei, price, gasEstimateAssumptions.bridgeGasUnits);

  const showSkeleton = isLoading && !data;

  return (
    <div
      className={`rd-widget rd-widget-${feeLevel} relative overflow-hidden ${className}`.trim()}
      style={{ minHeight: "22rem" }}
      aria-busy={showSkeleton}
    >
      <div className="rd-widget-pulse" aria-hidden />
      <div className="rd-widget-sheen" aria-hidden />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <LiveDot showLabel={false} />
          <p className="font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-white/70 uppercase">
            Live gas costs
          </p>
        </div>
        <p className="font-mono text-[0.65rem] text-white/55">
          {isFetching && !isLoading ? "Refreshing…" : `updated ${updatedLabel}`}
        </p>
      </div>

      <div className="relative z-10 flex gap-2 overflow-x-auto border-b border-white/10 px-4 py-3 sm:px-5">
        {showSkeleton
          ? WIDGET_CHAIN_IDS.map((id) => <span key={id} className="rd-skeleton h-8 w-14 shrink-0 rounded-[12px]" />)
          : chains.map((chain) => {
              const active = selected?.chainId === chain.chainId;
              return (
                <button
                  key={chain.chainId}
                  type="button"
                  onClick={() => setSelectedId(chain.chainId)}
                  className={`shrink-0 rounded-[12px] border px-3 py-1.5 font-mono text-xs transition duration-[var(--rd-dur-micro)] ${
                    active
                      ? "border-white bg-white text-black"
                      : "border-white/15 bg-white/5 text-white/70 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {chain.shortName}
                </button>
              );
            })}
      </div>

      <div className="relative z-10 grid gap-5 px-4 py-5 sm:px-5">
        <div>
          <p className="text-sm text-white/65">{showSkeleton ? "Loading chain…" : (selected?.name ?? "Select a chain")}</p>
          {showSkeleton ? (
            <div className="rd-skeleton mt-3 h-12 w-40 rounded-lg" />
          ) : (
            <p className="mt-2 font-mono text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              <AnimatedValue value={formatGweiWithUnit(gwei)} />
            </p>
          )}
          {isError && !data ? (
            <p className="mt-3 text-sm text-white/65">Live data unavailable. Open the tracker to retry.</p>
          ) : selected?.costCompleteness === "execution_only" ? (
            <p className="mt-3 text-sm text-white/55">Execution only — L1 data fee not included.</p>
          ) : (
            <p className="mt-3 text-sm text-white/55">
              {data?.updatedAt && selected?.freshness === "stale" ? "As of " : ""}
              not a wallet quote.
            </p>
          )}
        </div>

        <div className="grid gap-2">
          {showSkeleton ? (
            <>
              <div className="rd-skeleton h-11 rounded-[12px]" />
              <div className="rd-skeleton h-11 rounded-[12px]" />
              <div className="rd-skeleton h-11 rounded-[12px]" />
            </>
          ) : (
            <>
              <CostRow
                label={gasEstimateActionMeta.sendGasUnits.label}
                value={
                  sendUsd === null && selected?.executionOnlyTransferCostUsd != null
                    ? `${formatUsd(selected.executionOnlyTransferCostUsd)} (exec only)`
                    : formatUsd(sendUsd)
                }
                estimated={selected?.costCompleteness !== "full"}
                tone="send"
              />
              <CostRow
                label={gasEstimateActionMeta.swapGasUnits.label}
                value={formatUsd(swapUsd)}
                estimated={gasEstimateActionMeta.swapGasUnits.estimated}
                tone="swap"
              />
              <CostRow
                label={gasEstimateActionMeta.bridgeGasUnits.label}
                value={formatUsd(bridgeUsd)}
                estimated={gasEstimateActionMeta.bridgeGasUnits.estimated}
                tone="bridge"
              />
            </>
          )}
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 sm:px-5">
        <Link href="/methodology" className="text-xs text-white/55 underline-offset-4 hover:text-white hover:underline">
          How we estimate
        </Link>
        <Link
          href="/charts"
          className="rounded-[12px] bg-white px-4 py-2 text-sm font-semibold text-black transition duration-[var(--rd-dur-micro)] hover:bg-white/90 active:translate-y-px"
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
  tone,
}: {
  label: string;
  value: string;
  estimated: boolean;
  tone: "send" | "swap" | "bridge";
}) {
  return (
    <div className={`rd-cost-row rd-cost-row-${tone} flex items-center justify-between gap-3 rounded-[12px] px-3 py-2.5`}>
      <div className="flex items-center gap-2">
        <span className="text-sm text-white/75">{label}</span>
        {estimated ? (
          <span className="font-mono text-[0.6rem] tracking-[0.12em] text-white/45 uppercase">Estimated</span>
        ) : null}
      </div>
      <AnimatedValue value={value} className="font-mono text-sm font-semibold text-white" />
    </div>
  );
}
