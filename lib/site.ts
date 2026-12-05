/** Public details about the site, used for SEO, social previews and structured data. */
export const SITE_NAME = "Hissa"
export const SITE_TAGLINE = "Split rent, groceries and everything in between"
export const SITE_DESCRIPTION =
  "Hissa is a shared expense tracker for flatmates and friends. Add expenses, split them fairly, see who owes whom and settle up over UPI, without the awkward maths."

export const SITE_KEYWORDS = [
  "expense splitter",
  "split expenses",
  "split rent with flatmates",
  "shared expenses app",
  "roommate expense tracker",
  "group expense tracker",
  "settle up UPI",
  "split bills India",
  "Hissa",
]

/** Absolute site address with no trailing slash. Set NEXT_PUBLIC_APP_URL in production. */
export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "")
  return raw || "http://localhost:3847"
}

/** For screens that are private or single-use: keep them out of search results. */
export const NO_INDEX = { index: false, follow: false, nocache: true } as const
