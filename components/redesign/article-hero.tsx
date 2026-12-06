import Link from "next/link";
import type { ReactNode } from "react";
import { ContentImage } from "@/components/content-image";
import { getAuthor } from "@/content/authors";

/** Format ecosystem labels like "BNB Chain Layer 2" → parts for "BNB Chain | Layer 2". */
function heroTagParts(categories: string[]): { left: string; right?: string } {
  const primary = categories[0]?.trim() || "Guide";
  const layerMatch = primary.match(/^(.*?)\s+(Layer\s+[12])$/i);
  if (layerMatch) {
    return { left: layerMatch[1], right: layerMatch[2] };
  }
  const rollupMatch = primary.match(/^(.*?)\s+(ZK\s+rollup|rollup)$/i);
  if (rollupMatch) {
    return { left: rollupMatch[1], right: rollupMatch[2] };
  }
  return { left: primary };
}

export function ArticleHero({
  title,
  excerpt,
  categories,
  author,
  updatedAt,
  image,
  feeChip,
  networkPill,
}: {
  title: string;
  excerpt: string;
  categories: string[];
  author: string;
  updatedAt: string;
  image?: { src: string; alt?: string };
  feeChip?: ReactNode;
  networkPill?: ReactNode;
}) {
  const authorProfile = getAuthor(author);
  const avatar = authorProfile.avatarSrc;
  const tag = heroTagParts(categories);

  return (
    <header className="rd-article-hero relative isolate overflow-hidden border-b border-line">
      <div className="rd-article-hero-stage relative flex min-h-0 w-full flex-col justify-end md:min-h-[62vh]">
        {/* Sentinel for ArticleScrollBar — when the hero top exits, show the fixed bar */}
        <div id="rd-article-hero-end" className="pointer-events-none absolute inset-x-0 top-0 h-px" aria-hidden />
        <ContentImage
          src={image?.src}
          alt={image?.alt}
          title={title}
          className="absolute inset-0 h-full w-full rounded-none border-0 object-cover"
          priority
          fullBleed
          showChrome={false}
        />
        <div className="rd-article-hero-veil absolute inset-0" aria-hidden />

        {/* Single content column — same px as body; flows on mobile, tall on desktop */}
        <div className="relative z-[1] mx-auto w-full max-w-7xl px-5 pb-8 pt-5 md:pb-12 md:pt-10">
          <span className="rd-article-hero-tag">
            <span>{tag.left}</span>
            {tag.right ? (
              <>
                <span className="rd-article-hero-tag-sep" aria-hidden>
                  |
                </span>
                <span>{tag.right}</span>
              </>
            ) : null}
          </span>

          <div className="mt-8 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0 max-w-3xl flex-1">
              <h1 className="rd-article-hero-title text-[2rem] font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl md:text-6xl">
                {title}
              </h1>
              <p className="rd-article-hero-excerpt mt-4 text-[0.95rem] leading-7 md:mt-5 md:text-lg md:leading-8">
                {excerpt}
              </p>
              {feeChip ? <div className="mt-4">{feeChip}</div> : null}

              <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
                <div className="flex items-center gap-3">
                  {/* Local SVG avatar */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatar}
                    alt={authorProfile.name}
                    width={48}
                    height={48}
                    className="rd-article-hero-avatar h-10 w-10 rounded-full object-cover object-center md:h-12 md:w-12"
                  />
                  <div>
                    <p className="rd-article-hero-byline text-sm font-semibold">
                      By{" "}
                      <Link href={`/authors/${authorProfile.slug}`} className="rd-article-hero-link">
                        {authorProfile.name}
                      </Link>
                    </p>
                    <p className="rd-article-hero-meta text-xs">Updated {updatedAt}</p>
                  </div>
                </div>
                <Link href="/editorial-policy" className="rd-article-hero-policy text-sm">
                  Editorial policy
                </Link>
              </div>
            </div>

            {networkPill ? (
              <div className="rd-article-hero-network w-full min-w-0 shrink-0 lg:w-auto lg:max-w-2xl">
                {networkPill}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
