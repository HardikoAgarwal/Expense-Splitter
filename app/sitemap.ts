import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/site"

// The landing page and sign-up belong in search. Everything else is private or single-use.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [
    { url: `${siteUrl()}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl()}/signup`, lastModified, changeFrequency: "yearly", priority: 0.6 },
  ]
}
