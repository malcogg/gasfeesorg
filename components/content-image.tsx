"use client";

import { useState } from "react";
import { CONTENT_IMAGES_ENABLED } from "@/lib/content/media";

const unreliableImageHosts = ["old.gasfees.org"];

function shouldUsePlaceholder(src?: string) {
  if (!CONTENT_IMAGES_ENABLED) return true;
  if (!src) return true;

  try {
    const host = new URL(src).host;
    return unreliableImageHosts.some((unreliableHost) => host.includes(unreliableHost));
  } catch {
    return true;
  }
}

export function ContentImage({
  src,
  alt,
  title,
  eyebrow = "GasFees.org",
  className = "",
  priority = false,
  fullBleed = false,
  showChrome = true,
}: {
  src?: string;
  alt?: string;
  title: string;
  eyebrow?: string;
  className?: string;
  priority?: boolean;
  fullBleed?: boolean;
  /** When false, full-bleed placeholders are atmosphere only (no corner chip/orb). */
  showChrome?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const usePlaceholder = failed || shouldUsePlaceholder(src);

  // While media is gated off, only full-bleed hero atmosphere is allowed — never
  // render "Image update in progress" cards in articles or listings.
  if (!CONTENT_IMAGES_ENABLED && !fullBleed) {
    return null;
  }

  if (!usePlaceholder && src) {
    return (
      // Imported WordPress images remain remote until the media migration is finalized.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt ?? ""}
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        onError={() => setFailed(true)}
      />
    );
  }

  if (fullBleed) {
    return (
      <div
        className={`rd-hero-placeholder absolute inset-0 ${className}`}
        role="img"
        aria-label={alt || `${title} placeholder image`}
      >
        {showChrome ? (
          <>
            <div className="absolute left-5 top-5 md:left-8 md:top-8">
              <span className="rd-hero-placeholder-chip rounded-full px-3 py-1 font-mono text-[0.65rem] font-semibold tracking-[0.18em] uppercase backdrop-blur">
                {eyebrow}
              </span>
            </div>
            <div className="rd-hero-placeholder-orb absolute right-8 top-8 h-16 w-16 rounded-full" aria-hidden />
          </>
        ) : null}
      </div>
    );
  }

  return null;
}
