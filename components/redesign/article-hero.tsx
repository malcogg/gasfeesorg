import Link from "next/link";
import type { ReactNode } from "react";
import { ContentImage } from "@/components/content-image";
import { getAuthor } from "@/content/authors";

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
  const eyebrow = categories[0] ?? "Guide";

  return (
    <header className="rd-article-hero relative isolate overflow-hidden border-b border-line">
      <div className="rd-article-hero-stage relative min-h-[56vh] w-full md:min-h-[62vh]">
        {/* Sentinel for ArticleScrollBar — when the hero top exits, show the fixed bar */}
        <div id="rd-article-hero-end" className="pointer-events-none absolute inset-x-0 top-0 h-px" aria-hidden />
        <ContentImage
          src={image?.src}
          alt={image?.alt}
          title={title}
          eyebrow={eyebrow}
          className="absolute inset-0 h-full w-full rounded-none border-0 object-cover"
          priority
          fullBleed
        />
        <div className="rd-article-hero-veil absolute inset-0" aria-hidden />

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-5 pb-10 pt-24 md:pb-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="min-w-0 max-w-3xl flex-1">
                <p className="rd-article-hero-eyebrow font-mono text-xs font-semibold tracking-[0.22em] uppercase">
                  {categories.join(" / ") || "Guide"}
                </p>
                <h1 className="rd-article-hero-title mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl md:text-6xl">
                  {title}
                </h1>
                <p className="rd-article-hero-excerpt mt-5 text-base leading-7 md:text-lg md:leading-8">
                  {excerpt}
                </p>
                {feeChip ? <div className="mt-4">{feeChip}</div> : null}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-3">
                    {/* Local SVG avatar */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={avatar}
                      alt={authorProfile.name}
                      width={48}
                      height={48}
                      className="rd-article-hero-avatar h-12 w-12 rounded-full object-cover object-center"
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
                <div className="w-full shrink-0 lg:w-auto lg:max-w-xl lg:pb-1">{networkPill}</div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
