import type { MetadataRoute } from "next";
import { authors } from "@/content/authors";
import { blockchains, indexablePosts, topics, tools } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/search",
    "/blog",
    "/topics",
    "/blockchains",
    "/tools",
    "/glossary",
    "/about",
    "/methodology",
    "/editorial-policy",
    "/affiliate-disclosure",
    "/privacy-policy",
    "/terms-of-service",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route || "/"),
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...Object.values(authors).map((author) => ({
      url: absoluteUrl(`/authors/${author.slug}`),
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...indexablePosts.map((post) => ({
      url: absoluteUrl(`/${post.slug}`),
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: post.cleanupStatus === "preserve" ? 0.8 : 0.5,
    })),
    ...topics.map((topic) => ({
      url: absoluteUrl(`/topics/${topic.slug}`),
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...blockchains.map((blockchain) => ({
      url: absoluteUrl(`/blockchains/${blockchain.slug}`),
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...tools.map((tool) => ({
      url: absoluteUrl(tool.href),
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
