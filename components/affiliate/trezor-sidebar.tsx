"use client";

import Link from "next/link";
import { AffiliateLink } from "@/components/affiliate/affiliate-link";
import { trezorOffer } from "@/content/trezor-offer";

export function TrezorSidebar({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`rd-card sticky top-24 overflow-hidden ${className}`.trim()}
      data-affiliate-sidebar="trezor"
    >
      <AffiliateLink
        href={trezorOffer.href}
        partnerId={trezorOffer.partnerId}
        placement="article_sidebar_banner"
        className="block overflow-hidden"
      >
        {/* Local affiliate creative */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={trezorOffer.bannerSrc}
          alt="Trezor Black Friday sale — up to 40% off hardware wallets"
          width={trezorOffer.bannerWidth}
          height={trezorOffer.bannerHeight}
          className="max-h-[22rem] w-full object-cover object-top"
          loading="lazy"
        />
      </AffiliateLink>

      {/* Tracking pixel */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={trezorOffer.pixelSrc}
        alt=""
        width={0}
        height={0}
        className="absolute h-0 w-0 opacity-0"
        aria-hidden
      />

      <div className="space-y-4 p-4">
        <div>
          <p className="font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-[color:var(--accent-cyan)] uppercase">
            {trezorOffer.saleLabel}
          </p>
          <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
            {trezorOffer.productName}
          </h2>
          <p className="mt-1 text-sm text-muted">{trezorOffer.variant}</p>
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <p className="font-mono text-3xl font-semibold tabular-nums text-foreground">
            ${trezorOffer.priceUsd}
          </p>
          <p className="mb-1 font-mono text-sm text-muted line-through">${trezorOffer.compareAtUsd}</p>
          <p className="mb-1 rounded-full border border-line px-2 py-0.5 font-mono text-[0.65rem] text-muted">
            Save ${trezorOffer.compareAtUsd - trezorOffer.priceUsd}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-foreground">{trezorOffer.rating}</span>
          <span className="text-[color:var(--gas-med)]" aria-hidden>
            ★★★★★
          </span>
          <span className="text-muted">{trezorOffer.reviewCount} reviews</span>
        </div>
        <p className="text-xs text-muted">{trezorOffer.reviewSource}</p>

        <ul className="space-y-2 text-sm text-muted">
          {trezorOffer.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent-cyan)]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <AffiliateLink
          href={trezorOffer.href}
          partnerId={trezorOffer.partnerId}
          placement="article_sidebar_cta"
          className="flex w-full items-center justify-center rounded-[12px] bg-foreground px-4 py-3 text-sm font-semibold text-background transition duration-[var(--rd-dur-micro)] hover:opacity-90 active:translate-y-px"
        >
          {trezorOffer.cta}
        </AffiliateLink>

        <p className="text-xs leading-5 text-muted">
          {trezorOffer.pricingNote} Affiliate link — we may earn a commission.{" "}
          <Link href="/affiliate-disclosure" className="underline underline-offset-4 hover:text-foreground">
            Disclosure
          </Link>
        </p>
      </div>
    </aside>
  );
}
