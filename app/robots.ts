import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Signed-in screens: nothing here is useful in search results.
        disallow: ["/groups", "/activity", "/summary", "/account", "/admin", "/api", "/invite", "/join", "/welcome", "/reset-password"],
      },
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
    host: siteUrl(),
  }
}
