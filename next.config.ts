import type { NextConfig } from "next";
import { toNextConfigRedirects } from "./content/redirects-data";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return toNextConfigRedirects();
  },
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "old.gasfees.org" }],
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
