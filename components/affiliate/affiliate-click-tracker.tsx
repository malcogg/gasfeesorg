"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/events";

/**
 * Captures clicks on affiliate anchors rewritten into migrated HTML
 * (`data-affiliate` + rel=sponsored) without hydrating each link.
 */
export function AffiliateClickTracker({ rootSelector = "article" }: { rootSelector?: string }) {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[data-affiliate]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const root = document.querySelector(rootSelector);
      if (root && !root.contains(anchor)) return;

      trackEvent("affiliate_click", {
        partner: anchor.dataset.affiliate ?? "unknown",
        placement: "html_content",
        href: anchor.href,
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [rootSelector]);

  return null;
}
