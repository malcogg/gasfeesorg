import { NextResponse } from "next/server";
import { filterHomepageChains, getOrRefreshGasTracker } from "@/lib/gas/cache";
import { fetchGasTrackerPayload } from "@/lib/gas/fetch-tracker";
import type { GasTrackerResponse } from "@/lib/gas/types";
import { gasEstimateAssumptions } from "@/content/gas-estimates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const apiKey = process.env.ETHERSCAN_API_KEY;
  const { searchParams } = new URL(request.url);
  const homepage = searchParams.get("surface") === "home";

  if (!apiKey) {
    return NextResponse.json(
      {
        updatedAt: new Date().toISOString(),
        refreshIntervalMs: gasEstimateAssumptions.freshness.refreshIntervalMs,
        chains: [],
        errors: [{ chainId: 0, name: "Etherscan", message: "Missing ETHERSCAN_API_KEY environment variable" }],
      } satisfies GasTrackerResponse,
      { status: 500 },
    );
  }

  try {
    const payload = await getOrRefreshGasTracker(() => fetchGasTrackerPayload(apiKey));
    const response: GasTrackerResponse = homepage
      ? { ...payload, chains: filterHomepageChains(payload.chains) }
      : payload;

    return NextResponse.json(response, {
      headers: {
        "Cache-Control": "s-maxage=15, stale-while-revalidate=30",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        updatedAt: new Date().toISOString(),
        refreshIntervalMs: gasEstimateAssumptions.freshness.refreshIntervalMs,
        chains: [],
        errors: [
          {
            chainId: 0,
            name: "Gas tracker",
            message: error instanceof Error ? error.message : "Unable to refresh gas data",
          },
        ],
      } satisfies GasTrackerResponse,
      { status: 503 },
    );
  }
}
