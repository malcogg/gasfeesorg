"use client";

import { useEffect, useState } from "react";
import { LiveDot } from "@/components/redesign/live-dot";
import { useEvmGasFees } from "@/hooks/use-evm-gas-fees";
import { formatGweiWithUnit, formatUsd } from "@/lib/gas/format";

const DEMO_ROWS = [
  { chainId: 1, name: "Ethereum", short: "ETH" },
  { chainId: 8453, name: "Base", short: "BASE" },
  { chainId: 42161, name: "Arbitrum", short: "ARB" },
  { chainId: 10, name: "Optimism", short: "OP" },
  { chainId: 137, name: "Polygon", short: "POL" },
];

export function ProductStage() {
  const { data } = useEvmGasFees({ surface: "home" });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const id = window.setInterval(() => setTick((value) => value + 1), 2400);
    return () => window.clearInterval(id);
  }, []);

  const liveMap = new Map((data?.chains ?? []).map((chain) => [chain.chainId, chain]));
  const highlight = tick % DEMO_ROWS.length;

  return (
    <div className="rd-card relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 rd-stage-grid opacity-40" aria-hidden />
      <div className="relative border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <LiveDot />
            <p className="font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
              Gas tracker preview
            </p>
          </div>
          <p className="font-mono text-[0.65rem] text-muted">multi-chain · USD send costs</p>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-line font-mono text-[0.65rem] tracking-[0.14em] text-muted uppercase">
              <th className="px-4 py-3 font-medium sm:px-5">Chain</th>
              <th className="px-4 py-3 font-medium sm:px-5">Average</th>
              <th className="px-4 py-3 font-medium sm:px-5">Send</th>
              <th className="px-4 py-3 font-medium sm:px-5">Status</th>
            </tr>
          </thead>
          <tbody>
            {DEMO_ROWS.map((row, index) => {
              const live = liveMap.get(row.chainId);
              const active = index === highlight;
              return (
                <tr
                  key={row.name}
                  className={`border-b border-line/70 transition-colors duration-500 ${
                    active ? "bg-surface-alt" : "bg-transparent"
                  }`}
                >
                  <td className="px-4 py-3.5 sm:px-5">
                    <p className="text-sm font-medium text-foreground">{row.name}</p>
                    <p className="font-mono text-[0.65rem] text-muted">{row.short}</p>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-sm tabular-nums text-foreground sm:px-5">
                    {live ? formatGweiWithUnit(live.proposeGasPrice) : "—"}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-sm tabular-nums text-foreground sm:px-5">
                    {live?.transferCostUsd != null
                      ? formatUsd(live.transferCostUsd)
                      : live?.executionOnlyTransferCostUsd != null
                        ? `${formatUsd(live.executionOnlyTransferCostUsd)}*`
                        : "—"}
                  </td>
                  <td className="px-4 py-3.5 sm:px-5">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.12em] uppercase ${
                        live?.feeLevel === "cheap"
                          ? "border-[color:var(--gas-low)]/40 text-[color:var(--gas-low)]"
                          : live?.feeLevel === "busy"
                            ? "border-[color:var(--gas-high)]/40 text-[color:var(--gas-high)]"
                            : "border-line text-muted"
                      }`}
                    >
                      {live?.feeLevel ?? "—"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
