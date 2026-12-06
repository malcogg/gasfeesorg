import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/docs/", "/api/", "/preview/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
