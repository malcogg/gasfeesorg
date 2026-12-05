import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedAt?: string;
  updatedAt?: string;
  image?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedAt,
  updatedAt,
  image,
}: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image ?? "/og-default.png");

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
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
