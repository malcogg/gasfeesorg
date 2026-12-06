/**
 * Trezor affiliate placements — prices/reviews sourced from trezor.io product page.
 * Always label pricing as check-current; do not invent ratings.
 *
 * Canonical click URL (all placements): offer_id=399 & aff_id=9823 (no file_id).
 * Creatives are hosted locally under /public/affiliates (not media.go2speed.org).
 */
export const TREZOR_AFFILIATE_HREF =
  "https://affil.trezor.io/aff_c?offer_id=399&aff_id=9823" as const;

export const TREZOR_AFFILIATE_PIXEL =
  "https://affil.trezor.io/aff_i?offer_id=399&aff_id=9823" as const;

export const trezorMidBanners = {
  /** "Your Crypto. Your Goals." light creative */
  goals: {
    id: "goals",
    src: "/affiliates/trezor-bf26-ad4-1200x628.png",
    width: 1200,
    height: 628,
    alt: "Trezor — Your crypto. Your goals. Black Friday sale up to 40% off",
  },
  /** "Security Starts Here" purple creative */
  security: {
    id: "security",
    src: "/affiliates/trezor-bf26-ad1-1200x628.png",
    width: 1200,
    height: 628,
    alt: "Trezor — Security starts here. Black Friday sale up to 40% off",
  },
} as const;

export type TrezorMidBannerId = keyof typeof trezorMidBanners;

/** Active mid-article creative — switch here to flip sitewide. */
export const trezorMidBannerActive: TrezorMidBannerId = "goals";

export const trezorOffer = {
  partnerId: "trezor",
  productName: "Trezor Safe 5",
  variant: "Black Graphite",
  href: TREZOR_AFFILIATE_HREF,
  pixelSrc: TREZOR_AFFILIATE_PIXEL,
  bannerSrc: "/affiliates/trezor-safe5-banner.jpg",
  bannerWidth: 576,
  bannerHeight: 1024,
  saleLabel: "Holiday sale — up to 40% off",
  priceUsd: 79,
  compareAtUsd: 129,
  rating: 4.8,
  reviewCount: 147,
  reviewSource: "Verified buyer reviews on trezor.io",
  bullets: [
    "Color touchscreen + haptic confirmation",
    "EAL 6+ Secure Element protection",
    "Open-source design & Trezor Suite app",
    "Manage 1000s of coins & tokens",
  ],
  cta: "Shop Trezor Safe 5",
  pricingNote: "Sale pricing shown as listed on Trezor — verify current price at checkout.",
} as const;
