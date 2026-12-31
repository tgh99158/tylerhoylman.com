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
    {
      url: "https://tylerhoylman.com/projects",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://tylerhoylman.com/projects/college-football-rankings",
      changeFrequency: "daily",
      priority: 0.7,
    },
  ];
}
