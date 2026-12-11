import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/site"

// The landing page and sign-up belong in search. Everything else is private or single-use.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl()}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl()}/signup`, changeFrequency: "yearly", priority: 0.6 },
  ]
}
