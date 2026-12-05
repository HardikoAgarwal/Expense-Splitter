import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/site"

// Only the public landing page belongs in search. Everything else is private or single-use.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl()}/`, changeFrequency: "monthly", priority: 1 }]
}
