import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // BSU Stage 5: baseline browser protections. Enable indexing only after approval.
  async headers() {
    const publicIndexing = process.env.BSU_SITE_PUBLIC_INDEXING === "true";
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(!publicIndexing ? [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] : []),
      ],
    }];
  },

  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      new URL("https://cdn-1.aki.kg/st_gallery/24/984124.7d8b588e322af6c4dc7ce1a0c29cba70.jpg"),
      new URL("https://www.siluxgc.com/image/2024-01-13/1195823654929203200.jpg"),
      new URL("https://cdn.ruwiki.ru/commonswiki/files/thumb/2/27/BHU_fantan.jpg/1200px-BHU_fantan.jpg"),
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
