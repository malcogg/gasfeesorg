# Blockchain Content Drafts

This folder contains reviewable draft material for expanding GasFees.org chain coverage.

## Workflow

1. Update `content/blockchain-content-registry.json` with target chains and editorial angles.
2. Run `npm run content:chain-drafts`.
3. Review `blockchain-coverage-report.json` to see covered, missing, and draft-ready chains.
4. Edit drafts in `blockchains/` for factual specificity, current examples, and internal links.
5. Promote approved drafts into the site content model in a separate publishing pass.

## Quality Bar

- Each post needs chain-specific details, not just a generic gas-fee template.
- Verify native token, chain ID, explorer URL, and whether live gas data is available.
- Link to `/charts`, the relevant `/blockchains/<slug>` page, and related guides.
- Avoid claims like "always cheap" or "instant" unless sourced and qualified.
- Publish in batches so indexing, engagement, and Search Console data can be monitored.
