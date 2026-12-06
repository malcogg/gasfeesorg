import Link from "next/link";
import { ChainIcon } from "@/components/redesign/chain-icon";
import { Reveal } from "@/components/redesign/reveal";
import { getChainNetworkBySlug } from "@/content/chain-networks";
import type { Blockchain, Post } from "@/lib/content/schemas";

/** Editorial chain hub — facts + 2-column guides, FAQ centered at the bottom. */
export function BlockchainHub({
  blockchain,
  posts,
}: {
  blockchain: Blockchain;
  posts: Post[];
}) {
  const network = getChainNetworkBySlug(blockchain.slug);
  const primaryGuide = posts[0];
  const chainIdForIcon =
    network?.chainId ??
    ({ ethereum: 1, base: 8453, arbitrum: 42161, optimism: 10, polygon: 137 } as Record<string, number>)[
      blockchain.slug
    ];

  return (
    <div className="rd-hub">
      <nav className="rd-hub-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden>/</span>
        <Link href="/blockchains">Blockchains</Link>
        <span aria-hidden>/</span>
        <span>{blockchain.name}</span>
      </nav>

      <header className="rd-hub-hero">
        <div className="rd-hub-hero-top">
          {chainIdForIcon != null ? <ChainIcon chainId={chainIdForIcon} size={28} /> : null}
          <p className="rd-hub-kicker">{blockchain.chainType}</p>
        </div>
        <h1 className="rd-hub-title">{blockchain.name} gas fees</h1>
        <p className="rd-hub-lede">{blockchain.summary}</p>
        <div className="rd-hub-actions">
          {primaryGuide ? (
            <Link href={`/${primaryGuide.slug}`} className="rd-hub-btn rd-hub-btn-primary">
              Read fee guide
            </Link>
          ) : null}
          <Link
            href="/charts"
            className="rd-hub-btn"
            data-cta={`blockchain_${blockchain.slug}_tracker`}
          >
            Live tracker
          </Link>
        </div>
      </header>

      <dl className="rd-hub-facts">
        <div className="rd-hub-fact">
          <dt>Ticker</dt>
          <dd>{blockchain.ticker ?? "Varies"}</dd>
        </div>
        <div className="rd-hub-fact rd-hub-fact-wide">
          <dt>Fee model</dt>
          <dd>{blockchain.feeModel}</dd>
        </div>
        {network ? (
          <>
            <div className="rd-hub-fact">
              <dt>Chain ID</dt>
              <dd>{network.chainId}</dd>
            </div>
            <div className="rd-hub-fact rd-hub-fact-wide">
              <dt>Public RPC</dt>
              <dd>
                <code>{network.publicRpcUrls[0]}</code>
                <span aria-hidden> · </span>
                <a href={network.explorerUrl} target="_blank" rel="noopener noreferrer">
                  Explorer
                </a>
              </dd>
            </div>
          </>
        ) : null}
      </dl>

      <section className="rd-hub-section">
        <div className="rd-hub-section-head">
          <h2>Guides</h2>
          <p>Start with these {blockchain.name} fee explainers.</p>
        </div>
        {posts.length ? (
          <div className="rd-hub-guide-grid">
            {posts.map((post, index) => (
              <Reveal key={post.slug} className="rd-hub-guide-panel" delayMs={Math.min(index * 24, 200)}>
                <span className="rd-hub-guide-rank" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Link href={`/${post.slug}`} className="rd-hub-guide-link">
                  {post.title}
                </Link>
                <p className="rd-hub-guide-excerpt">{post.excerpt}</p>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="rd-hub-empty">No dedicated guides yet — check the live tracker meanwhile.</p>
        )}
      </section>

      <section className="rd-hub-section rd-hub-next">
        <h2>Next step</h2>
        <p>
          Read a guide, then confirm the live estimate in your wallet. Compare networks on the{" "}
          <Link href="/charts">multichain tracker</Link>.
        </p>
      </section>

      <section className="rd-hub-section rd-hub-faq-section">
        <div className="rd-hub-section-head rd-hub-section-head-center">
          <h2>FAQ</h2>
          <p>Short answers for the two questions people ask first.</p>
        </div>
        <dl className="rd-hub-faq">
          <div>
            <dt>How are {blockchain.name} gas fees paid?</dt>
            <dd>{blockchain.feeModel}</dd>
          </div>
          <div>
            <dt>What type of chain is {blockchain.name}?</dt>
            <dd>{blockchain.chainType}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
