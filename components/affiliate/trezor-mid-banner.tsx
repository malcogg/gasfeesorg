import { AffiliateLink } from "@/components/affiliate/affiliate-link";
import {
  TREZOR_AFFILIATE_PIXEL,
  trezorMidBannerActive,
  trezorMidBanners,
  trezorOffer,
  type TrezorMidBannerId,
} from "@/content/trezor-offer";

export function TrezorMidBanner({
  creativeId = trezorMidBannerActive,
  className = "",
}: {
  creativeId?: TrezorMidBannerId;
  className?: string;
}) {
  const creative = trezorMidBanners[creativeId];

  return (
    <aside
      className={`my-10 ${className}`.trim()}
      data-affiliate-mid="trezor"
      aria-label="Trezor offer"
    >
      <AffiliateLink
        href={trezorOffer.href}
        partnerId={trezorOffer.partnerId}
        placement="article_mid_banner"
        className="block overflow-hidden rounded-[var(--radius-card,16px)] border border-line bg-surface"
      >
        {/* Local creative — not media.go2speed.org */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={creative.src}
          alt={creative.alt}
          width={creative.width}
          height={creative.height}
          className="h-auto w-full"
          loading="lazy"
        />
      </AffiliateLink>

      {/* Impression pixel (affiliate network) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={TREZOR_AFFILIATE_PIXEL}
        alt=""
        width={0}
        height={0}
        className="pointer-events-none absolute h-0 w-0 opacity-0"
        aria-hidden
      />
    </aside>
  );
}
