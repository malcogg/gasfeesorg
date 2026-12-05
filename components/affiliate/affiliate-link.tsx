"use client";

import type { ComponentProps, MouseEvent } from "react";
import { findAffiliatePartnerByUrl } from "@/content/affiliates";
import { trackEvent } from "@/lib/analytics/events";

type AffiliateLinkProps = ComponentProps<"a"> & {
  href: string;
  partnerId?: string;
  placement?: string;
};

export function AffiliateLink({
  href,
  partnerId,
  placement = "content",
  children,
  onClick,
  ...props
}: AffiliateLinkProps) {
  const partner = partnerId ?? findAffiliatePartnerByUrl(href)?.id ?? "unknown";

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    trackEvent("affiliate_click", {
      partner,
      placement,
      href,
    });
    onClick?.(event);
  }

  return (
    <a
      {...props}
      href={href}
      rel="sponsored nofollow noopener"
      target="_blank"
      data-affiliate={partner}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
