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
    <header className="relative isolate overflow-hidden border-b border-line">
      <div className="relative min-h-[56vh] w-full md:min-h-[62vh]">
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
        <div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20"
          aria-hidden
        />

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-5 pb-10 pt-24 md:pb-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="min-w-0 max-w-3xl flex-1">
                <p className="font-mono text-xs font-semibold tracking-[0.22em] text-white/70 uppercase">
                  {categories.join(" / ") || "Guide"}
                </p>
                <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl md:text-6xl">
                  {title}
                </h1>
                <p className="mt-5 text-base leading-7 text-white/75 md:text-lg md:leading-8">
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
                      className="h-12 w-12 rounded-full border border-white/25 object-cover object-center"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        By{" "}
                        <Link
                          href={`/authors/${authorProfile.slug}`}
                          className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
                        >
                          {authorProfile.name}
                        </Link>
                      </p>
                      <p className="text-xs text-white/65">Updated {updatedAt}</p>
                    </div>
                  </div>
                  <Link
                    href="/editorial-policy"
                    className="text-sm text-white/75 underline underline-offset-4 hover:text-white"
                  >
                    Editorial policy
                  </Link>
                </div>
              </div>

              {networkPill ? (
                <div className="w-full shrink-0 lg:w-auto lg:max-w-md lg:pb-1">{networkPill}</div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
