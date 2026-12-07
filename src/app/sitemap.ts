import type { MetadataRoute } from "next";
import { siteRegistry } from "@/lib/site-registry";

// Keep unreviewed scaffold pages out of the public sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.BSU_SITE_PUBLIC_INDEXING !== "true") return [];
  const configured = process.env.BSU_PUBLIC_SITE_URL || "https://nn.bsu.kg";
  const origin = /^https:\/\/[^\s/]+$/.test(configured) ? configured : "https://nn.bsu.kg";
  const routes = siteRegistry.filter((entry) =>
    entry.implementation === "existing" &&
    !entry.route.startsWith("/admin") &&
    !entry.route.startsWith("/api") &&
    entry.route !== "/site-map" &&
    entry.route !== "/materials"
  );
  return routes.map((entry) => ({ url: `${origin}${entry.route === "/" ? "" : entry.route}`, changeFrequency: "monthly" as const }));
}
