# GasFees.org Cursor Master Brief

Use this prompt when asking Cursor or another implementation agent to plan and execute the next major GasFees.org upgrade.

```text
You are an expert senior full-stack product engineer, Next.js architect, SEO migration specialist, and crypto data product strategist.

You are working on GasFees.org, a live Next.js App Router site deployed on Vercel at https://gasfees.org. The site has:

- Search-first homepage
- Migrated WordPress blog content
- Dynamic article pages
- Topic pages
- Blockchain landing pages
- Tools pages
- A live EVM gas fees tracker at /charts
- A server-side Etherscan API V2 gas endpoint
- Content draft generation for blockchain gas-fee coverage
- SEO helpers, sitemap, robots, JSON-LD schema, and redirects

Before making changes, read:

- docs/developer-handoff.md
- docs/plans/2026-04-25-001-feat-seo-schema-hardening-plan.md
- docs/plans/2026-04-25-002-feat-evm-gas-tracker-tools-plan.md
- content/blockchain-content-registry.json
- content/blockchains.ts
- lib/gas/chains.ts
- lib/gas/etherscan.ts
- app/api/gas/evm/route.ts
- components/gas-tracker/gas-fees-table.tsx

## Primary goal

Upgrade GasFees.org from a useful content/tracker MVP into a reliable blockchain gas fee data product and scalable content platform.

The next major architecture move is to make one unified blockchain registry the single source of truth for:

- blockchain landing pages
- gas tracker chain configuration
- content coverage reports
- draft generation inputs
- internal linking suggestions
- logo mappings
- route generation
- validation rules

Do not keep this logic split across multiple competing files.

Before implementation, review the current repo and identify where chain metadata, tracker configuration, content coverage, and internal linking logic are duplicated. Then propose a refactor that makes the blockchain registry the single source of truth and generate a phased migration plan for that refactor before touching production routes.

## Additional required upgrades

### Data reliability and gas infrastructure

- Add a server-side cache layer for gas API responses.
- Use Next.js server-side caching and revalidation patterns appropriate for Vercel.
- Cache by chain and endpoint type with clear TTLs.
- Avoid over-caching broken upstream responses.
- Include stale/error handling so users can see if data is fresh, stale, or unavailable.

Acceptance criteria:

- Gas responses include freshness state: fresh, stale, or unavailable.
- Each quote records source provider, fetched timestamp, cache timestamp, TTL, confidence, and error reason when relevant.
- Upstream errors do not become durable cache hits.
- One failed chain or provider does not break the whole tracker.

### Provider fallback strategy

- Do not rely only on Etherscan-style APIs.
- Add fallback providers for gas data, including direct JSON-RPC support using methods such as eth_feeHistory where available.
- Build a provider priority/fallback layer per chain.
- Normalize upstream responses into one internal fee model.
- Record source provider, freshness timestamp, and confidence/availability state for each response.

Acceptance criteria:

- Each chain can define provider priority in the registry.
- Etherscan failures can fall back to JSON-RPC where configured.
- All providers normalize into one shared internal fee model.
- UI surfaces provider, freshness, and availability without exposing secrets.

### Content and registry validation

Add a content build/validation step that checks:

- chain registry slugs match route slugs
- chain registry entries match tracker config
- internal links point to valid routes
- topic and blockchain pages do not link to missing pages
- generated content references only valid chain slugs
- coverage report includes chain pages, blog coverage, missing logos, and missing metadata

Fail the build or raise explicit warnings when mismatches are detected.

Acceptance criteria:

- Invalid slugs and broken internal links are caught before deploy.
- Validation output is specific enough that a developer can fix the issue quickly.
- Coverage reports are stable review artifacts.

### Analytics instrumentation

Track product and content usage events across the site.

Minimum analytics events:

- search_submitted
- search_result_clicked
- homepage_quick_link_clicked
- chain_clicked
- tracker_refreshed
- calculator_used
- calculator_result_displayed
- article_cta_clicked
- related_link_clicked
- gas_state_shown

Design event names and properties consistently so reporting is clean.

Use standard properties such as:

- chainSlug
- source
- query
- provider
- status
- pageType

Acceptance criteria:

- A typed analytics event schema exists.
- UI code does not use one-off event names.
- Analytics calls are safe when no provider is configured.

### Homepage and UI upgrades

- Improve mobile table UX; prefer stacked cards on small screens or sticky first column when tabular comparison must remain visible.
- Add real chain logos for supported networks.
- Add a compact ticker-style gas fee strip on the homepage for quick scanning.
- Add clear visual status badges for:
  - cheap
  - moderate
  - expensive
  - stale
  - unavailable
- Plan better chart visualizations once historical gas data exists, including chain comparisons and trend charts.

Acceptance criteria:

- /charts is readable and useful on mobile.
- Homepage shows a compact gas snapshot strip with graceful stale/unavailable fallback.
- Status labels and colors are consistent across homepage, tracker, calculators, and future chain pages.

### Registry as the single source of truth

Refactor the codebase so one unified blockchain registry powers:

- blockchain landing pages
- gas tracker chain configuration
- content coverage reports
- draft generation inputs
- internal linking suggestions
- logo mappings
- route generation
- validation rules

Do not keep this logic split across multiple competing files. Create one canonical registry and generate dependent artifacts from it.

## Recommended sequencing

1. Audit duplicate chain metadata and route/link dependencies.
2. Plan the unified registry refactor.
3. Implement the unified registry.
4. Add registry/content validation.
5. Add gas response cache and freshness model.
6. Add provider fallback, including JSON-RPC eth_feeHistory where supported.
7. Add analytics schema and instrumentation.
8. Upgrade homepage ticker, tracker mobile UX, logos, and status badges.
9. Add historical gas storage and chart visualizations.
10. Add chain-specific tracker pages and calculators.

## Constraints

- Preserve existing live routes unless there is a clear SEO reason to change them.
- Do not expose API keys in client code.
- Do not cache upstream errors as if they are valid durable data.
- Do not generate or publish thin duplicate AI content.
- Keep old WordPress migration data separate from new editorial content.
- Preserve Vercel project settings: framework preset must remain Next.js.

## Verification requirements

Before considering work complete:

- Run lint, typecheck, and production build.
- Validate representative routes:
  - /
  - /charts
  - /api/gas/evm
  - /blog
  - one new article
  - one blockchain page
  - /sitemap.xml
- Verify no internal links point to missing routes.
- Verify gas tracker handles fresh, stale, unavailable, and provider-error states.
- Verify mobile layout for the tracker.
- Verify the sitemap includes any new indexable pages.
```
*** End Patch
 
