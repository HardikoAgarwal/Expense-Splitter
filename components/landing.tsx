import Link from "next/link"
import {
  BarChart3Icon,
  BellIcon,
  CheckCheckIcon,
  FlagIcon,
  ScaleIcon,
  SmartphoneIcon,
} from "lucide-react"

import { Mark } from "@/components/mark"
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, siteUrl } from "@/lib/site"

const FEATURES = [
  {
    icon: ScaleIcon,
    title: "Fair splits, your way",
    body: "Split equally, by exact amounts, or between just the people involved. Every rupee is tracked to the paisa.",
  },
  {
    icon: CheckCheckIcon,
    title: "Settle up in one tap",
    body: "Hissa works out the fewest payments to clear everyone, and opens UPI so you can pay. The other person confirms.",
  },
  {
    icon: FlagIcon,
    title: "Disputes without drama",
    body: "Something looks wrong? Flag an expense with a note. It stays visible until the person who added it fixes it.",
  },
  {
    icon: BarChart3Icon,
    title: "Monthly summary",
    body: "See where the money went by category and by person, and how this month compares with the last.",
  },
  {
    icon: BellIcon,
    title: "Know what changed",
    body: "An activity feed and notifications tell you when an expense is added, edited or settled, so nothing is a surprise.",
  },
  {
    icon: SmartphoneIcon,
    title: "Works like an app",
    body: "Add Hissa to your home screen on iPhone or Android. No store download, and it opens instantly.",
  },
]

const STEPS = [
  { title: "Get an invite", body: "Hissa is invite only. A member of your group shares a link or code." },
  { title: "Add what you spend", body: "Log rent, groceries or a night out in seconds and choose who shares it." },
  { title: "See who owes whom", body: "Balances update live. When you are ready, settle up and start fresh." },
]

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
    ],
  }

  return (
    <div className="min-h-dvh">
      <script
        type="application/ld+json"
        // Static, trusted content built above: no user input reaches this.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-2">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE_NAME} home`}>
          <Mark className="size-9" />
          <span className="text-lg font-semibold tracking-tight">{SITE_NAME}</span>
        </Link>
        <Link
          href="/login"
          className="inline-flex h-10 items-center rounded-[12px] px-4 text-sm font-semibold ring-1 ring-border transition hover:bg-muted"
        >
          Sign in
        </Link>
      </header>

      <main id="main">
        <section className="mx-auto w-full max-w-5xl px-5 pt-10 pb-12 md:pt-16">
          <div className="gradient-hero relative overflow-hidden rounded-[28px] px-6 py-12 md:px-12 md:py-16">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-white/70 uppercase">Shared expense tracker</p>
            <h1 className="mt-4 max-w-2xl text-[2.4rem] leading-[1.08] font-semibold tracking-tight md:text-[3.4rem]">
              {SITE_TAGLINE}.
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/80 md:text-lg">
              One shared ledger for your flat or friend group. Everyone sees who paid and who owes, and settles up over UPI
              without the awkward maths.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/login"
                className="inline-flex h-12 items-center rounded-[14px] bg-white px-6 text-[15px] font-semibold text-[#1F6B4A] shadow-sm transition hover:bg-white/90"
              >
                Sign in
              </Link>
              <span className="text-sm text-white/70">Invite only. Ask a member of your group for a link.</span>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-5 pb-14" aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
            Everything a shared home needs
          </h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Built for flatmates, trips and friend groups who share costs and want to keep the peace.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-[18px] bg-card p-5 ring-1 ring-border">
                <span className="flex size-10 items-center justify-center rounded-[12px] bg-accent text-accent-foreground">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto w-full max-w-5xl px-5 pb-16" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
            How it works
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="rounded-[18px] bg-card p-5 ring-1 ring-border">
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl border-t px-5 py-8 text-sm text-muted-foreground">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p>
            <span className="font-semibold text-foreground">{SITE_NAME}</span> · split expenses with the people you live with
          </p>
          <Link href="/login" className="font-medium text-primary">
            Sign in
          </Link>
        </div>
      </footer>
    </div>
  )
}
