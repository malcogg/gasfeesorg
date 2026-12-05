export type AffiliatePartner = {
  id: string;
  name: string;
  category: "hardware-wallet" | "exchange" | "wallet" | "bridge" | "tax" | "other";
  baseUrl: string;
  /** Hostnames that identify this partner in migrated HTML */
  matchHosts: string[];
  trackingParams?: Record<string, string>;
  disclosure: string;
  /** Placeholder until real partner URLs are confirmed */
  placeholder?: boolean;
};

export const affiliateDisclosureSummary =
  "GasFees.org may earn a commission when you buy through links on this page, at no extra cost to you.";

export const affiliatePartners: AffiliatePartner[] = [
  {
    id: "trezor",
    name: "Trezor",
    category: "hardware-wallet",
    baseUrl: "https://affil.trezor.io/aff_c?offer_id=399&aff_id=9823",
    matchHosts: ["affil.trezor.io"],
    disclosure:
      "Some hardware wallet links (including Trezor) are affiliate links. We may earn a commission if you purchase through them.",
  },
];

export function findAffiliatePartnerByUrl(url: string) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return affiliatePartners.find((partner) =>
      partner.matchHosts.some((matchHost) => host === matchHost || host.endsWith(`.${matchHost}`)),
    );
  } catch {
    return undefined;
  }
}
