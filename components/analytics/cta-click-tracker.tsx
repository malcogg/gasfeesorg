"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/events";

export function CtaClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const cta = target.closest("[data-cta]");
      if (!(cta instanceof HTMLElement)) return;

      trackEvent("cta_click", {
        cta: cta.dataset.cta ?? "unknown",
        href: cta instanceof HTMLAnchorElement ? cta.href : undefined,
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
