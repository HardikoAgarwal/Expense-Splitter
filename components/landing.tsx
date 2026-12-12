import "@/app/landing.css"

import { Bento } from "@/components/landing/bento"
import { LandingEffects } from "@/components/landing/effects"
import { Hero } from "@/components/landing/hero"
import { LandingNav } from "@/components/landing/nav"
import { Closing, Faq, Ticker, UseCases } from "@/components/landing/sections"
import { Showcase } from "@/components/landing/showcase"
import { Story } from "@/components/landing/story"
import { FAQ } from "@/components/landing/content"
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, siteUrl } from "@/lib/site"

export function Landing() {
  const url = siteUrl()
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#org`,
        name: SITE_NAME,
        url: `${url}/`,
        logo: `${url}/icons/icon-512.png`,
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url: `${url}/`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
        publisher: { "@id": `${url}/#org` },
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url: `${url}/`,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${url}/#website` },
        about: { "@id": `${url}/#app` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${url}/opengraph-image` },
        inLanguage: "en-IN",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}/#app`,
        name: SITE_NAME,
        url: `${url}/`,
        description: SITE_DESCRIPTION,
        applicationCategory: "FinanceApplication",
        applicationSubCategory: "Expense splitting",
        operatingSystem: "Web, iOS, Android",
        browserRequirements: "Requires JavaScript",
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        image: `${url}/opengraph-image`,
        screenshot: ["group", "balances", "settle"].map((name) => `${url}/landing/${name}.jpg`),
        featureList: [
          "Split equally, by exact amounts or among chosen people",
          "Balances netted down to the fewest payments",
          "Settle up over UPI with approval",
          "Recurring expenses and monthly summary",
          "Works offline as a home screen app",
          "Private groups joined by link or code",
        ],
        publisher: { "@id": `${url}/#org` },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  }

  return (
    <div className="lp min-h-dvh">
      <script
        type="application/ld+json"
        // Static, trusted content built above: no user input reaches this.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <LandingEffects />
      <LandingNav />
      <main id="main">
        <Hero />
        <Ticker />
        <Story />
        <Bento />
        <Showcase />
        <UseCases />
        <Faq />
        <Closing />
      </main>
    </div>
  )
}
