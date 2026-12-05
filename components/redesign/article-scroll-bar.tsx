"use client";

import { useEffect, useState } from "react";
import { HeroFeeChip } from "@/components/redesign/hero-fee-chip";

/**
 * Fixed under the site navbar after the hero scrolls away.
 * Shows post title + live fee chip when a chain is available.
 */
export function ArticleScrollBar({
  title,
  chainId,
  chainLabel,
}: {
  title: string;
  chainId?: number;
  chainLabel?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("rd-article-hero-end");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0, rootMargin: "0px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`rd-article-scroll-bar${visible ? " is-visible" : ""}`}
      aria-hidden={!visible}
    >
      <div className="rd-article-scroll-bar-inner">
        <p className="rd-article-scroll-bar-title">{title}</p>
        {chainId != null && chainLabel ? (
          <div className="rd-article-scroll-bar-fee">
            <HeroFeeChip chainId={chainId} chainLabel={chainLabel} variant="bar" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
