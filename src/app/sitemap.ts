import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Single-page site for now. Add entries here when project detail pages land.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://tylerhoylman.com",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
