import Link from "next/link";
import { Reveal } from "@/components/redesign/reveal";
import type { Blockchain } from "@/lib/content/schemas";

/** HN-style ranked blockchain directory — dense list, no cards. */
export function BlockchainIndex({ chains }: { chains: Blockchain[] }) {
  return (
    <div className="rd-hn">
      <header className="rd-hn-header">
        <p className="rd-hn-eyebrow">Blockchains</p>
        <h1 className="rd-hn-title">Gas fee models by chain</h1>
        <p className="rd-hn-desc">
          A simple directory of networks we cover. Open a hub for fee model, guides, and tracking.
        </p>
      </header>

      <ol className="rd-hn-list">
        {chains.map((chain, index) => (
          <Reveal key={chain.slug} as="li" className="rd-hn-item" delayMs={Math.min(index * 28, 280)}>
            <span className="rd-hn-rank" aria-hidden>
              {index + 1}.
            </span>
            <div className="rd-hn-body">
              <div className="rd-hn-topline">
                <Link href={`/blockchains/${chain.slug}`} className="rd-hn-link">
                  {chain.name}
                </Link>
                {chain.ticker ? <span className="rd-hn-ticker">{chain.ticker}</span> : null}
                <span className="rd-hn-type">{chain.chainType}</span>
              </div>
              <p className="rd-hn-summary">{chain.summary}</p>
              <p className="rd-hn-meta">
                {chain.featuredSlugs.length} guide{chain.featuredSlugs.length === 1 ? "" : "s"}
                <span aria-hidden> · </span>
                <Link href={`/blockchains/${chain.slug}`} className="rd-hn-sublink">
                  open hub
                </Link>
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
