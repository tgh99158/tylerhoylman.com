import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://tylerhoylman.com",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://tylerhoylman.com/portfolio",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
