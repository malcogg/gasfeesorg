#!/usr/bin/env node
/**
 * Crawl-diff helper for redesign gates.
 * Compares title, canonical, H1, H2s, internal links, and JSON-LD between two origins.
 *
 * Usage:
 *   node scripts/seo/preview-diff.mjs --prod https://gasfees.org --preview http://localhost:3000
 *
 * Exit 1 on any difference for the default route set.
 */

const prod = arg("prod") ?? "https://gasfees.org";
const preview = arg("preview") ?? "http://localhost:3000";

const routes = ["/", "/charts", "/blockchains/ethereum", "/what-are-ethereum-gas-fees"];

function arg(name) {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

function extract(html) {
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/\s+/g, " ").trim();
  const canonical =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1] ??
    html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i)?.[1] ??
    "";
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
  );
  const h2 = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
  );
  const links = [
    ...new Set(
      [...html.matchAll(/href=["']([^"']+)["']/gi)]
        .map((m) => m[1])
        .filter((href) => href.startsWith("/") && !href.startsWith("//"))
        .map((href) => href.split("#")[0].split("?")[0])
        // Ignore build assets — hashes/query params differ between local and Vercel
        .filter((href) => href && !href.startsWith("/_next/") && href !== "/favicon.ico")
        .sort(),
    ),
  ];
  const jsonLd = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => {
      try {
        return JSON.stringify(JSON.parse(m[1]));
      } catch {
        return m[1].replace(/\s+/g, " ").trim();
      }
    })
    .sort();

  return { title, canonical, h1, h2, links, jsonLd };
}

async function fetchPage(origin, route) {
  const url = new URL(route, origin).toString();
  const response = await fetch(url, {
    headers: { "user-agent": "GasFeesSeoDiff/1.0" },
  });
  if (!response.ok) throw new Error(`${url} → ${response.status}`);
  return extract(await response.text());
}

function diffArrays(label, a, b, errors) {
  const left = JSON.stringify(a);
  const right = JSON.stringify(b);
  if (left !== right) {
    errors.push(`${label} mismatch`);
  }
}

const errors = [];

for (const route of routes) {
  process.stdout.write(`Diff ${route} ... `);
  try {
    const [a, b] = await Promise.all([fetchPage(prod, route), fetchPage(preview, route)]);
    if (a.title !== b.title) errors.push(`${route} title`);
    // Compare canonical path only (host may differ preview vs prod)
    const canonPath = (value) => {
      try {
        return new URL(value).pathname.replace(/\/$/, "") || "/";
      } catch {
        return value;
      }
    };
    if (canonPath(a.canonical) !== canonPath(b.canonical)) errors.push(`${route} canonical`);
    diffArrays(`${route} h1`, a.h1, b.h1, errors);
    diffArrays(`${route} h2`, a.h2, b.h2, errors);
    // Link diffs: report but allow header chrome changes to be reviewed manually in Step 1+
    const linkDelta = {
      added: b.links.filter((l) => !a.links.includes(l)),
      removed: a.links.filter((l) => !b.links.includes(l)),
    };
    if (linkDelta.added.length || linkDelta.removed.length) {
      console.log(`links Δ added=${linkDelta.added.length} removed=${linkDelta.removed.length}`);
      if (linkDelta.added.length) console.log("  +", linkDelta.added.slice(0, 20).join(", "));
      if (linkDelta.removed.length) console.log("  -", linkDelta.removed.slice(0, 20).join(", "));
      // Fail only on removed content links (not nav additions) for Step 1
      if (linkDelta.removed.length) errors.push(`${route} links removed`);
    } else {
      console.log("ok");
    }
    diffArrays(`${route} jsonld`, a.jsonLd, b.jsonLd, errors);
  } catch (error) {
    errors.push(`${route} fetch: ${error instanceof Error ? error.message : error}`);
    console.log("error");
  }
}

if (errors.length) {
  console.error("\nSEO diff FAILED:");
  for (const error of errors) console.error("-", error);
  process.exit(1);
}

console.log("\nSEO diff passed (title/canonical/H1/H2/JSON-LD; no removed links).");
