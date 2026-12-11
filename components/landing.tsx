import "@/app/landing.css"

import { Bento } from "@/components/landing/bento"
import { LandingEffects } from "@/components/landing/effects"
import { Hero } from "@/components/landing/hero"
import { LandingNav } from "@/components/landing/nav"
import { Closing, Faq, Footer, Journey, Ticker, UseCases } from "@/components/landing/sections"
import { Showcase } from "@/components/landing/showcase"
import { Story } from "@/components/landing/story"
import { FAQ } from "@/components/landing/content"
import { SITE_DESCRIPTION, SITE_NAME, siteUrl } from "@/lib/site"

export function Landing() {
  const url = siteUrl()
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url: `${url}/`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}/#app`,
        name: SITE_NAME,
        url: `${url}/`,
        description: SITE_DESCRIPTION,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web, iOS, Android",
        image: `${url}/opengraph-image`,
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
        <Journey />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </div>
  )
}
