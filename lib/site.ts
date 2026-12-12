/** Public details about the site, used for SEO, social previews and structured data. */
export const SITE_NAME = "Hissa"
export const SITE_TAGLINE = "Split rent, groceries and everything in between"
/** The search title: names the product and what it does, under about 60 characters. */
export const SITE_TITLE = "Hissa: Split expenses with flatmates and friends"
export const SITE_DESCRIPTION =
  "Free expense splitter for flatmates, trips and friend groups. Split rent and bills fairly, see who owes whom, and settle up over UPI. Works offline."

export const SITE_KEYWORDS = [
  "expense splitter",
  "split expenses with friends",
  "split rent with flatmates",
  "shared expenses app",
  "roommate expense tracker",
  "group expense tracker",
  "trip expense splitter",
  "settle up UPI",
  "split bills India",
  "Splitwise alternative",
  "Hissa",
]

/** Absolute site address with no trailing slash. Set NEXT_PUBLIC_APP_URL in production. */
export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "")
  return raw || "http://localhost:3847"
}

/** For screens that are private or single-use: keep them out of search results. */
export const NO_INDEX = { index: false, follow: false, nocache: true } as const

/** Open Graph and Twitter details shared by the pages that set their own. */
export function socialMeta(input: { title?: string; description?: string; path: string }) {
  const title = input.title ?? SITE_TITLE
  const description = input.description ?? SITE_DESCRIPTION
  return {
    openGraph: { type: "website" as const, siteName: SITE_NAME, locale: "en_IN", title, description, url: input.path },
    twitter: { card: "summary_large_image" as const, title, description },
  }
}
