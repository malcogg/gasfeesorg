import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isGoneSlug } from "./content/gone";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/$/, "") || "/";
  const slug = pathname.replace(/^\//, "");

  if (!isGoneSlug(slug)) {
    return NextResponse.next();
  }

  return new NextResponse(
    `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Gone | GasFees.org</title>
    <meta name="description" content="This page has been permanently removed." />
  </head>
  <body style="font-family: system-ui, sans-serif; max-width: 40rem; margin: 4rem auto; padding: 0 1rem; line-height: 1.6;">
    <p style="letter-spacing: 0.12em; text-transform: uppercase; font-size: 0.75rem; color: #666;">410 Gone</p>
    <h1>This page has been permanently removed</h1>
    <p>The content at this URL was empty or unsalvageable after the WordPress migration and has no replacement.</p>
    <p><a href="/">Return to GasFees.org</a> · <a href="/blog">Browse guides</a> · <a href="/charts">Live gas tracker</a></p>
  </body>
</html>`,
    {
      status: 410,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-robots-tag": "noindex, nofollow",
      },
    },
  );
}

export const config = {
  matcher: [
    "/how-gas-fees-affect-your-crypto-investments",
    "/how-gas-fees-affect-your-crypto-investments/",
    "/real-time-gas-fee-trackers-do-you-need-one",
    "/real-time-gas-fee-trackers-do-you-need-one/",
    "/simple-strategies-for-predicting-gas-fee-spikes",
    "/simple-strategies-for-predicting-gas-fee-spikes/",
    "/comparing-gas-fees-ethereum-vs-binance-smart-chain",
    "/comparing-gas-fees-ethereum-vs-binance-smart-chain/",
    "/why-gas-fees-matter-a-beginners-guide",
    "/why-gas-fees-matter-a-beginners-guide/",
  ],
};
