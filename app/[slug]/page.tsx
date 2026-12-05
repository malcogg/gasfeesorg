import { notFound } from "next/navigation";
import Link from "next/link";
import { AffiliateClickTracker } from "@/components/affiliate/affiliate-click-tracker";
import { AffiliateDisclosure } from "@/components/affiliate/affiliate-disclosure";
import { TrezorMidBanner } from "@/components/affiliate/trezor-mid-banner";
import { TrezorSidebar } from "@/components/affiliate/trezor-sidebar";
import { ContentImage } from "@/components/content-image";
import { JsonLd } from "@/components/json-ld";
import { ArticleHero } from "@/components/redesign/article-hero";
import { ArticleScrollBar } from "@/components/redesign/article-scroll-bar";
import { ChainRpcStrip } from "@/components/redesign/chain-rpc-strip";
import { HeroFeeChip } from "@/components/redesign/hero-fee-chip";
import { QuickAnswer } from "@/components/redesign/quick-answer";
import { getChainNetworkBySlug } from "@/content/chain-networks";
import { articleContainsAffiliateLinks } from "@/content/posts";
import { isGoneSlug } from "@/content/gone";
import { getPost, indexablePosts, postsForSlugs, relatedChainGuides } from "@/lib/content";
import { splitHtmlAtMidpoint } from "@/lib/content/split-html";
import { isRedesignEnabled } from "@/lib/redesign/flag";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schema";

export function generateStaticParams() {
  return indexablePosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isGoneSlug(slug)) {
    return {
      title: "Gone",
      robots: { index: false, follow: false },
    };
  }

  const post = getPost(slug);
  if (!post || post.cleanupStatus === "cleanup" || post.cleanupStatus === "noindex") {
    return { robots: { index: false, follow: false } };
  }

  return buildMetadata({
    title: post.seo.title ?? post.title,
    description: post.seo.description ?? post.excerpt,
    path: `/${post.slug}`,
    type: "article",
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isGoneSlug(slug)) notFound();

  const post = getPost(slug);
  if (!post || post.cleanupStatus === "cleanup" || post.cleanupStatus === "noindex") notFound();

  const relatedPosts = postsForSlugs(post.related).slice(0, 3);
  const suggestedGuides = relatedChainGuides(post.slug, 8);
  const showAffiliateDisclosure = articleContainsAffiliateLinks(post);
  const redesign = isRedesignEnabled();
  const { before: htmlBefore, after: htmlAfter } = splitHtmlAtMidpoint(post.html);
  const liveNetwork = post.liveFeeChainSlug
    ? getChainNetworkBySlug(post.liveFeeChainSlug)
    : undefined;

  if (redesign) {
    return (
      <article data-pagefind-body>
        <AffiliateClickTracker />
        <JsonLd data={articleSchema(post)} />
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title, href: `/${post.slug}` },
          ])}
        />

        <ArticleScrollBar
          title={post.title}
          chainId={liveNetwork?.chainId}
          chainLabel={liveNetwork?.name}
        />

        <ArticleHero
          title={post.title}
          excerpt={post.excerpt}
          categories={post.categories}
          author={post.author}
          updatedAt={post.updatedAt}
          image={post.image}
          feeChip={
            liveNetwork ? (
              <HeroFeeChip chainId={liveNetwork.chainId} chainLabel={liveNetwork.name} />
            ) : undefined
          }
          networkPill={liveNetwork ? <ChainRpcStrip network={liveNetwork} /> : undefined}
        />

        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:gap-10 md:py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
          <div className="min-w-0">
            {post.quickAnswer ? <QuickAnswer answerHtml={post.quickAnswer} /> : null}
            <div className="wordpress-content border-y border-line py-10">
              <div dangerouslySetInnerHTML={{ __html: htmlBefore }} />
              <TrezorMidBanner />
              {htmlAfter ? <div dangerouslySetInnerHTML={{ __html: htmlAfter }} /> : null}
            </div>

            <aside className="mt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.2em] text-muted uppercase">
                    More chain guides
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                    Compare fees on other networks
                  </h2>
                </div>
                <Link href="/blockchains" className="text-sm font-medium text-foreground underline underline-offset-4">
                  All blockchains
                </Link>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {suggestedGuides.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/${related.slug}`}
                    className="rounded-[16px] border border-line bg-surface p-4 transition duration-[var(--rd-dur-micro)] hover:-translate-y-0.5 hover:border-foreground"
                  >
                    <p className="font-mono text-[0.65rem] tracking-[0.14em] text-muted uppercase">
                      {related.categories[0] ?? "Guide"}
                    </p>
                    <p className="mt-2 text-base font-semibold tracking-tight text-foreground">{related.title}</p>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{related.excerpt}</p>
                  </Link>
                ))}
              </div>
            </aside>

            <div className="mt-10">
              <AffiliateDisclosure detail="This page includes an affiliate offer for Trezor hardware wallets. We may earn a commission if you buy through our link." />
            </div>
          </div>

          {/* Sticky clears navbar + article scroll bar */}
          <div className="rd-article-sidebar lg:sticky lg:top-36 lg:z-10 lg:pb-16">
            <TrezorSidebar />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-5 py-16" data-pagefind-body>
      <AffiliateClickTracker />
      <JsonLd data={articleSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: post.title, href: `/${post.slug}` },
        ])}
      />
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent-strong uppercase">
        {post.categories.join(" / ")}
      </p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight">{post.title}</h1>
      <p className="mt-5 text-xl leading-8 text-muted">{post.excerpt}</p>
      <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted">
        <span>By {post.author}</span>
        <span>Updated {post.updatedAt}</span>
        <Link href="/editorial-policy" className="underline">
          Editorial policy
        </Link>
      </div>
      {showAffiliateDisclosure ? (
        <div className="mt-6">
          <AffiliateDisclosure />
        </div>
      ) : null}
      <ContentImage
        src={post.image?.src}
        alt={post.image?.alt}
        title={post.title}
        eyebrow={post.categories[0] ?? "Guide"}
        className="mt-10 w-full object-cover"
        priority
      />
      {liveNetwork ? (
        <div className="mt-8">
          <ChainRpcStrip network={liveNetwork} />
        </div>
      ) : null}
      {post.quickAnswer ? <QuickAnswer answerHtml={post.quickAnswer} /> : null}
      <div className="wordpress-content mt-10 border-y border-line py-10">
        <div dangerouslySetInnerHTML={{ __html: htmlBefore }} />
        <TrezorMidBanner />
        {htmlAfter ? <div dangerouslySetInnerHTML={{ __html: htmlAfter }} /> : null}
      </div>
      {showAffiliateDisclosure ? (
        <div className="mt-8">
          <AffiliateDisclosure detail="This article includes affiliate links, including hardware wallet offers where noted." />
        </div>
      ) : null}
      <aside className="mt-10 rounded-3xl border border-line bg-surface-alt p-6">
        <h2 className="text-xl font-semibold">Related reading</h2>
        <div className="mt-4 grid gap-3">
          {relatedPosts.length ? (
            relatedPosts.map((related) => (
              <Link key={related.slug} href={`/${related.slug}`} className="font-medium text-accent-strong underline">
                {related.title}
              </Link>
            ))
          ) : (
            <Link href="/blog" className="font-medium text-accent-strong underline">
              Browse all guides
            </Link>
          )}
        </div>
      </aside>
    </article>
  );
}
