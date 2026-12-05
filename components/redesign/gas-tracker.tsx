"use client";

import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  RefreshCw,
  Search,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatedValue } from "@/components/redesign/animated-value";
import { LiveDot } from "@/components/redesign/live-dot";
import { LiveGasWidget } from "@/components/redesign/live-gas-widget";
import { TickerBar } from "@/components/redesign/ticker-bar";
import { useEvmGasFees, useRelativeUpdatedLabel } from "@/hooks/use-evm-gas-fees";
import { trackEvent } from "@/lib/analytics/events";
import { formatGweiWithUnit, formatUsd, relativeTimeLabel } from "@/lib/gas/format";
import type { GasFeeQuote } from "@/lib/gas/types";
import { filterSearchInput, SEARCH_QUERY_MAX_LENGTH } from "@/lib/search/sanitize";

type SortKey =
  | "name"
  | "symbol"
  | "safeGasPrice"
  | "proposeGasPrice"
  | "fastGasPrice"
  | "baseFee"
  | "gasUsedRatio"
  | "transferCostUsd"
  | "updatedAt";

type SortDirection = "asc" | "desc";

const columns: Array<{ key: SortKey; label: string; align?: "right" }> = [
  { key: "name", label: "Chain" },
  { key: "symbol", label: "Token" },
  { key: "safeGasPrice", label: "Safe / Low", align: "right" },
  { key: "proposeGasPrice", label: "Average", align: "right" },
  { key: "fastGasPrice", label: "Fast", align: "right" },
  { key: "baseFee", label: "Base Fee", align: "right" },
  { key: "gasUsedRatio", label: "Gas Used", align: "right" },
  { key: "transferCostUsd", label: "Send Tx", align: "right" },
  { key: "updatedAt", label: "Updated", align: "right" },
];

function feePillClass(value: number | null) {
  if (value === null) return "border-line bg-surface-alt text-muted";
  if (value <= 1) return "border-[color:var(--gas-low)]/35 bg-[color:var(--gas-low)]/10 text-[color:var(--gas-low)]";
  if (value <= 15) return "border-[color:var(--gas-med)]/35 bg-[color:var(--gas-med)]/10 text-[color:var(--gas-med)]";
  return "border-[color:var(--gas-high)]/35 bg-[color:var(--gas-high)]/10 text-[color:var(--gas-high)]";
}

function compareValues(a: GasFeeQuote, b: GasFeeQuote, key: SortKey, direction: SortDirection) {
  const multiplier = direction === "asc" ? 1 : -1;
  const aValue = a[key];
  const bValue = b[key];

  if (typeof aValue === "string" && typeof bValue === "string") {
    return aValue.localeCompare(bValue) * multiplier;
  }

  const aNumber = typeof aValue === "number" ? aValue : Number.POSITIVE_INFINITY;
  const bNumber = typeof bValue === "number" ? bValue : Number.POSITIVE_INFINITY;
  return (aNumber - bNumber) * multiplier;
}

function SortButton({
  column,
  sortKey,
  sortDirection,
  onSort,
}: {
  column: (typeof columns)[number];
  sortKey: SortKey;
  sortDirection: SortDirection;
  onSort: (key: SortKey) => void;
}) {
  const active = sortKey === column.key;

  return (
    <button
      type="button"
      onClick={() => onSort(column.key)}
      className={`inline-flex items-center gap-1 font-mono text-[0.65rem] font-semibold tracking-[0.16em] uppercase transition duration-[var(--rd-dur-micro)] ${
        column.align === "right" ? "justify-end" : ""
      } ${active ? "text-foreground" : "text-muted hover:text-foreground"}`}
    >
      {column.label}
      {active ? (
        sortDirection === "asc" ? (
          <ArrowUp className="h-3.5 w-3.5" />
        ) : (
          <ArrowDown className="h-3.5 w-3.5" />
        )
      ) : (
        <ArrowUpDown className="h-3.5 w-3.5" />
      )}
    </button>
  );
}

function SkeletonRows() {
  return (
    <>
      {Array.from({ length: 8 }).map((_, index) => (
        <tr key={index} className="border-b border-line">
          {columns.map((column) => (
            <td key={column.key} className="px-4 py-5">
              <div className="rd-skeleton h-4 rounded-full" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export function RedesignGasTracker() {
  const { data, isError, isFetching, isLoading, error, refetch } = useEvmGasFees();
  const updatedLabel = useRelativeUpdatedLabel(data?.updatedAt);
  const [query, setQuery] = useState("");
  const [popularOnly, setPopularOnly] = useState(true);
  const [calculatorChainId, setCalculatorChainId] = useState(1);
  const [gasUnits, setGasUnits] = useState(21_000);
  const [sortKey, setSortKey] = useState<SortKey>("proposeGasPrice");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const rows = useMemo(() => {
    return [...(data?.chains ?? [])]
      .filter((chain) => (popularOnly ? chain.popular : true))
      .filter((chain) => {
        const normalizedQuery = query.trim().toLowerCase();
        if (!normalizedQuery) return true;
        return [chain.name, chain.shortName, chain.symbol].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );
      })
      .sort((a, b) => compareValues(a, b, sortKey, sortDirection));
  }, [data?.chains, popularOnly, query, sortDirection, sortKey]);

  const calculatorChain = data?.chains.find((chain) => chain.chainId === calculatorChainId) ?? data?.chains[0];
  const calculatorNativeCost =
    calculatorChain?.proposeGasPrice === null || calculatorChain?.proposeGasPrice === undefined
      ? null
      : (calculatorChain.proposeGasPrice * gasUnits) / 1_000_000_000;
  const calculatorUsdCost =
    calculatorNativeCost === null || !calculatorChain?.tokenPriceUsd
      ? null
      : calculatorNativeCost * calculatorChain.tokenPriceUsd;

  function onSort(nextKey: SortKey) {
    trackEvent("tracker_interaction", { action: "sort", sort_key: nextKey });
    if (nextKey === sortKey) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(nextKey);
    setSortDirection("asc");
  }

  function trackTracker(action: string, extra: Record<string, string | number | boolean> = {}) {
    trackEvent("tracker_interaction", { action, ...extra });
  }

  const cheapest = useMemo(() => {
    const candidates = (data?.chains ?? []).filter(
      (chain) => chain.popular && chain.transferCostUsd !== null && chain.status === "ok",
    );
    return candidates.sort((a, b) => (a.transferCostUsd ?? 0) - (b.transferCostUsd ?? 0))[0];
  }, [data?.chains]);

  return (
    <>
      <TickerBar />

      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 rd-hero-glow" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,30%)] lg:items-center lg:gap-10 lg:py-16">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5">
              <LiveDot showLabel={false} />
              <p className="font-mono text-[0.65rem] font-semibold tracking-[0.28em] text-muted uppercase">
                Multichain gas tracker
              </p>
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-foreground sm:text-5xl md:text-6xl">
              Live EVM gas fees across Etherscan-supported chains.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted md:text-lg md:leading-8">
              Compare safe, average, and fast gas prices with simple transfer cost estimates. Data refreshes every 30
              seconds from Etherscan API V2 gas oracle.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rd-card p-4">
                <p className="font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
                  Last updated
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-foreground">
                  {data ? updatedLabel : "—"}
                </p>
              </div>
              <div className="rd-card p-4">
                <p className="font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
                  Tracked chains
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-foreground">
                  {data?.chains.length ?? "—"}
                </p>
              </div>
              <div className="rd-card p-4">
                <p className="font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
                  Cheapest send
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[color:var(--gas-low)]">
                  {cheapest ? formatUsd(cheapest.transferCostUsd) : "—"}
                </p>
                <p className="mt-1 text-xs text-muted">{cheapest?.name ?? "Waiting for live data"}</p>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <LiveGasWidget />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="rd-card overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-h-12 items-center gap-3 rounded-[12px] border border-line bg-surface-alt px-4">
              <Search className="h-4 w-4 text-muted" />
              <input
                value={query}
                maxLength={SEARCH_QUERY_MAX_LENGTH}
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => setQuery(filterSearchInput(event.target.value))}
                placeholder="Search chains..."
                className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted lg:w-72"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPopularOnly((current) => {
                    const next = !current;
                    trackTracker("filter_popular", { popular_only: next });
                    return next;
                  });
                }}
                className={`rounded-[12px] border px-4 py-2 text-sm font-semibold transition duration-[var(--rd-dur-micro)] ${
                  popularOnly
                    ? "border-foreground bg-foreground text-background"
                    : "border-line bg-surface text-muted hover:text-foreground"
                }`}
              >
                {popularOnly ? "Popular only" : "All chains"}
              </button>
              <button
                type="button"
                onClick={() => {
                  trackTracker("refresh");
                  void refetch();
                }}
                disabled={isFetching}
                className="inline-flex items-center gap-2 rounded-[12px] border border-line bg-surface px-4 py-2 text-sm font-semibold text-foreground transition duration-[var(--rd-dur-micro)] hover:border-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
                Refresh
              </button>
            </div>
          </div>

          {isError ? (
            <div className="m-4 flex items-start gap-3 rounded-[16px] border border-[color:var(--gas-high)]/30 bg-[color:var(--gas-high)]/10 p-4 text-[color:var(--gas-high)]">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">Gas tracker temporarily unavailable</p>
                <p className="mt-1 text-sm opacity-80">
                  {error instanceof Error
                    ? error.message
                    : "Etherscan data could not be loaded. Try refreshing in a moment."}
                </p>
              </div>
            </div>
          ) : null}

          <div className="grid gap-4 border-b border-line p-4 lg:grid-cols-[1.2fr_1fr_1fr] lg:items-end">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Zap className="h-4 w-4" />
                Quick cost estimator
              </p>
              <p className="mt-1 text-sm text-muted">
                Estimate a transaction with the selected chain&apos;s current average gas price.
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
                Chain
                <select
                  value={calculatorChain?.chainId ?? calculatorChainId}
                  onChange={(event) => {
                    const nextId = Number(event.target.value);
                    setCalculatorChainId(nextId);
                    trackTracker("estimator_chain", { chain_id: nextId });
                  }}
                  className="mt-2 h-11 w-full rounded-[12px] border border-line bg-surface-alt px-3 text-sm text-foreground outline-none"
                >
                  {(data?.chains ?? []).map((chain) => (
                    <option key={chain.chainId} value={chain.chainId}>
                      {chain.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
                Gas units
                <select
                  value={gasUnits}
                  onChange={(event) => setGasUnits(Number(event.target.value))}
                  className="mt-2 h-11 w-full rounded-[12px] border border-line bg-surface-alt px-3 text-sm text-foreground outline-none"
                >
                  <option value={21_000}>Transfer · 21k</option>
                  <option value={65_000}>Token transfer · 65k</option>
                  <option value={100_000}>Approve token · 100k</option>
                  <option value={180_000}>Swap · 180k</option>
                  <option value={300_000}>Complex DeFi · 300k</option>
                </select>
              </label>
            </div>
            <div className="rounded-[16px] border border-line bg-surface-alt p-4">
              <p className="font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
                Estimated cost
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-foreground">
                {calculatorNativeCost === null || !calculatorChain
                  ? "—"
                  : `${calculatorNativeCost.toFixed(calculatorNativeCost < 0.001 ? 6 : 4)} ${calculatorChain.symbol}`}
              </p>
              <p className="text-sm text-muted">
                <AnimatedValue value={formatUsd(calculatorUsdCost)} />
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1060px] border-collapse">
              <thead className="bg-surface-alt/80">
                <tr>
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      className={`px-4 py-4 ${column.align === "right" ? "text-right" : "text-left"}`}
                    >
                      <SortButton column={column} sortKey={sortKey} sortDirection={sortDirection} onSort={onSort} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <SkeletonRows />
                ) : (
                  rows.map((chain) => (
                    <tr
                      key={chain.chainId}
                      className="border-b border-line transition duration-[var(--rd-dur-micro)] hover:bg-surface-alt/60"
                    >
                      <td className="px-4 py-4">
                        <a
                          href={chain.explorerUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3"
                        >
                          <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface font-mono text-xs font-bold text-foreground">
                            {chain.shortName.slice(0, 3)}
                          </span>
                          <span>
                            <span className="block font-semibold text-foreground">{chain.name}</span>
                            <span className="text-xs text-muted">Chain ID {chain.chainId}</span>
                          </span>
                        </a>
                      </td>
                      <td className="px-4 py-4 font-mono text-sm text-foreground">{chain.symbol}</td>
                      <td className="px-4 py-4 text-right">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 font-mono text-sm tabular-nums ${feePillClass(chain.safeGasPrice)}`}
                        >
                          {formatGweiWithUnit(chain.safeGasPrice)}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-sm tabular-nums text-foreground">
                        <AnimatedValue value={formatGweiWithUnit(chain.proposeGasPrice)} />
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-sm tabular-nums text-foreground">
                        {formatGweiWithUnit(chain.fastGasPrice)}
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-sm tabular-nums text-foreground">
                        {formatGweiWithUnit(chain.baseFee)}
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-sm tabular-nums text-foreground">
                        {chain.gasUsedRatio === null ? "—" : `${chain.gasUsedRatio.toFixed(1)}%`}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="font-semibold tabular-nums text-foreground">
                          <AnimatedValue value={formatUsd(chain.transferCostUsd)} />
                        </span>
                        <span className="block text-xs text-muted">21k gas</span>
                      </td>
                      <td className="px-4 py-4 text-right text-sm text-muted">
                        {chain.status === "ok" ? relativeTimeLabel(chain.updatedAt) : "Unavailable"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-2 border-t border-line p-4 text-xs text-muted md:flex-row md:items-center md:justify-between">
            <p>
              Safe, average, and fast values are reported in gwei. Transfer cost estimates assume a simple 21,000 gas
              transfer.{" "}
              <Link href="/methodology" className="text-foreground underline underline-offset-4">
                How we estimate
              </Link>
            </p>
            <p>Data from Etherscan API V2. Prices from CoinGecko when available.</p>
          </div>
        </div>
      </section>
    </>
  );
}
