/**
 * Trezor Safe 5 affiliate placement — prices/reviews sourced from trezor.io product page.
 * Always label pricing as check-current; do not invent ratings.
 */
export const trezorOffer = {
  partnerId: "trezor",
  productName: "Trezor Safe 5",
  variant: "Black Graphite",
  href: "https://affil.trezor.io/aff_c?offer_id=399&aff_id=9823&file_id=1278",
  pixelSrc: "https://affil.trezor.io/aff_i?offer_id=399&file_id=1278&aff_id=9823",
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
