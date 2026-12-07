import type { MetadataRoute } from "next";

// Use BSU_SITE_PUBLIC_INDEXING=true ONLY after the university approves public release.
// This is crawler guidance, NOT access control or authentication.
export default function robots(): MetadataRoute.Robots {
  const indexing = process.env.BSU_SITE_PUBLIC_INDEXING === "true";
  const url = process.env.BSU_PUBLIC_SITE_URL || "https://nn.bsu.kg";
  if (!indexing) return { rules: [{ userAgent: "*", disallow: "/" }] };
  const origin = /^https:\/\/[^\s/]+$/.test(url) ? url : "https://nn.bsu.kg";
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/", "/api/"] }],
    sitemap: `${origin}/sitemap.xml`,
  };
}
