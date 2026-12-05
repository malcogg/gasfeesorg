"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { GasTrackerResponse } from "@/lib/gas/types";

async function fetchGasFees(surface?: "home" | "tracker") {
  const url = surface === "home" ? "/api/gas/evm?surface=home" : "/api/gas/evm";
  const response = await fetch(url, {
    cache: "no-store",
  });

  const data = (await response.json()) as GasTrackerResponse;

  if (!response.ok) {
    throw new Error(data.errors[0]?.message ?? "Unable to load gas fees");
  }

  return data;
}

function subscribeVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

function getVisibilitySnapshot() {
  return !document.hidden;
}

function getVisibilityServerSnapshot() {
  return true;
}

function useTabVisible() {
  return useSyncExternalStore(subscribeVisibility, getVisibilitySnapshot, getVisibilityServerSnapshot);
}

export function useEvmGasFees(options?: { surface?: "home" | "tracker" }) {
  const visible = useTabVisible();
  const surface = options?.surface ?? "tracker";

  return useQuery({
    queryKey: ["evm-gas-fees", surface],
    queryFn: () => fetchGasFees(surface),
    refetchInterval: visible ? 30_000 : false,
    refetchIntervalInBackground: false,
  });
}

/** Ticking relative-time label that pauses while the tab is hidden. */
export function useRelativeUpdatedLabel(iso: string | undefined) {
  const visible = useTabVisible();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!visible || !iso) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [visible, iso]);

  if (!iso) return "—";
  const seconds = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  return `${Math.round(minutes / 60)}h ago`;
}
