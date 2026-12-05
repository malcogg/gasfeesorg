import Link from "next/link";
import { Reveal } from "@/components/redesign/reveal";
import { getChainNetworkBySlug } from "@/content/chain-networks";
import type { Blockchain, Post } from "@/lib/content/schemas";

function mosaicSpan(index: number): string {
  // Asymmetric spans across a 12-col grid
  const pattern = ["span-7", "span-5", "span-4", "span-8", "span-5", "span-7", "span-6", "span-6"];
  return pattern[index % pattern.length] ?? "span-6";
}

/** Asymmetric mosaic hub for a single blockchain. Guide tiles use placeholders only. */
export function BlockchainHub({
  blockchain,
  posts,
}: {
  blockchain: Blockchain;
  posts: Post[];
}) {
  const network = getChainNetworkBySlug(blockchain.slug);
  const primaryGuide = posts[0];

  return (
    <div className="rd-hub">
      <nav className="rd-hub-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden>/</span>
        <Link href="/blockchains">Blockchains</Link>
        <span aria-hidden>/</span>
        <span>{blockchain.name}</span>
      </nav>

      <div className="rd-mosaic">
        <Reveal className={`rd-mosaic-tile rd-mosaic-hero ${mosaicSpan(0)}`} delayMs={0}>
          <p className="rd-mosaic-kicker">{blockchain.chainType}</p>
          <h1 className="rd-mosaic-title">{blockchain.name} gas fees</h1>
          <p className="rd-mosaic-copy">{blockchain.summary}</p>
          <div className="rd-mosaic-actions">
            {primaryGuide ? (
              <Link href={`/${primaryGuide.slug}`} className="rd-mosaic-btn rd-mosaic-btn-primary">
                Read fee guide
              </Link>
            ) : null}
            <Link href="/charts" className="rd-mosaic-btn" data-cta={`blockchain_${blockchain.slug}_tracker`}>
              Live tracker
            </Link>
          </div>
        </Reveal>

        <Reveal className="rd-mosaic-tile rd-mosaic-stat span-5" delayMs={60}>
          <p className="rd-mosaic-label">Ticker</p>
          <p className="rd-mosaic-stat-value">{blockchain.ticker ?? "Varies"}</p>
          <p className="rd-mosaic-stat-note">Native gas token context for wallet quotes.</p>
        </Reveal>

        <Reveal className="rd-mosaic-tile rd-mosaic-stat span-7" delayMs={100}>
          <p className="rd-mosaic-label">Fee model</p>
          <p className="rd-mosaic-stat-text">{blockchain.feeModel}</p>
        </Reveal>

        {network ? (
          <Reveal className="rd-mosaic-tile rd-mosaic-network span-12" delayMs={120}>
            <p className="rd-mosaic-label">Network</p>
            <div className="rd-mosaic-network-row">
              <span>
                Chain ID <strong>{network.chainId}</strong>
              </span>
              <span>
                Symbol <strong>{network.symbol}</strong>
              </span>
              <a href={network.explorerUrl} target="_blank" rel="noopener noreferrer">
                Explorer
              </a>
              <code>{network.publicRpcUrls[0]}</code>
            </div>
          </Reveal>
        ) : null}

        <Reveal className="rd-mosaic-tile rd-mosaic-faq span-5" delayMs={140}>
          <h2 className="rd-mosaic-section-title">FAQ</h2>
          <dl className="rd-mosaic-faq-list">
            <div>
              <dt>How are {blockchain.name} gas fees paid?</dt>
              <dd>{blockchain.feeModel}</dd>
            </div>
            <div>
              <dt>What type of chain is {blockchain.name}?</dt>
              <dd>{blockchain.chainType}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal className="rd-mosaic-tile rd-mosaic-cta span-7" delayMs={160}>
          <p className="rd-mosaic-label">Next step</p>
          <p className="rd-mosaic-stat-text">
            Read a guide, then compare live fees on the multichain tracker before you sign.
          </p>
          <Link href="/charts" className="rd-mosaic-btn rd-mosaic-btn-primary mt-4 inline-flex">
            Open tracker
          </Link>
        </Reveal>

        {posts.map((post, index) => (
          <Reveal
            key={post.slug}
            className={`rd-mosaic-tile rd-mosaic-guide ${mosaicSpan(index + 2)}`}
            delayMs={180 + Math.min(index * 40, 240)}
          >
            <Link href={`/${post.slug}`} className="rd-mosaic-guide-link">
              <div className="rd-mosaic-placeholder" aria-hidden>
                <span className="rd-mosaic-placeholder-mark">{blockchain.ticker ?? "GF"}</span>
              </div>
              <div className="rd-mosaic-guide-body">
                <p className="rd-mosaic-label">Guide</p>
                <h3 className="rd-mosaic-guide-title">{post.title}</h3>
                <p className="rd-mosaic-guide-excerpt">{post.excerpt}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
