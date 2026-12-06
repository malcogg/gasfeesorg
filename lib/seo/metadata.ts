import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedAt?: string;
  updatedAt?: string;
  /** Ignored for now — every page uses the site-wide OG image. */
  image?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedAt,
  updatedAt,
}: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(siteConfig.ogImagePath);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type,
      publishedTime: publishedAt,
      modifiedTime: updatedAt,
      images: [
        {
          url: ogImage,
          width: siteConfig.ogImageWidth,
          height: siteConfig.ogImageHeight,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
