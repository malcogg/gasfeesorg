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

  return (
    <div
      className={`flex aspect-[16/9] flex-col justify-between overflow-hidden rounded-3xl border border-line bg-[linear-gradient(135deg,#fffaf0_0%,#dff3ef_55%,#f4efe7_100%)] p-6 ${className}`}
      role="img"
      aria-label={alt || `${title} placeholder image`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full bg-surface/80 px-3 py-1 font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-accent-strong uppercase">
          {eyebrow}
        </span>
        <span className="h-10 w-10 rounded-full border border-accent/30 bg-surface/70" />
      </div>
      <div>
        <p className="max-w-md text-2xl font-semibold tracking-tight text-accent-strong">{title}</p>
        <p className="mt-2 text-sm font-medium text-muted">Image update in progress</p>
      </div>
    </div>
  );
}
