import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { CLOSING, FOR, JOURNEY, TICKER } from "@/components/landing/content"
import { Mark } from "@/components/mark"

export function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-[var(--lp-line)] py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="lp-ticker gap-10">
        {items.map((text, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10 pr-10 text-lg text-[var(--lp-muted)]">
            {text}
            <span className="size-1.5 rounded-full bg-[var(--lp-accent)]/70" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function UseCases() {
  return (
    <section id="for" className="px-5 py-28 sm:px-8 sm:py-36" aria-labelledby="for-title">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="max-w-2xl">
          <p className="lp-mono lp-eyebrow">{FOR.eyebrow}</p>
          <h2 id="for-title" className="lp-display mt-4 text-[clamp(2.1rem,5vw,4rem)]">
            Made for how people actually <span className="lp-serif text-[var(--lp-accent)]">share.</span>
          </h2>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {FOR.scenes.map((scene, i) => (
            <article
              key={scene.tag}
              data-reveal
              style={{ ["--i" as string]: i % 2 }}
              className="group lp-card flex min-h-[260px] flex-col justify-between p-7 transition-[box-shadow] duration-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_0_0_1px_rgba(116,214,166,0.28)]"
            >
              <div className="flex items-start justify-between">
                <span className="lp-mono rounded-full px-3 py-1.5 text-[var(--lp-accent)] shadow-[inset_0_0_0_1px_rgba(116,214,166,0.3)]">{scene.tag}</span>
                <span className="lp-mono text-[var(--lp-faint)]">0{i + 1}</span>
              </div>
              <div>
                <h3 className="text-2xl leading-tight font-semibold tracking-tight sm:text-[1.7rem]">{scene.title}</h3>
                <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-[var(--lp-muted)]">{scene.body}</p>
              </div>
              <span aria-hidden className="absolute -right-24 -bottom-24 size-60 rounded-full bg-[var(--lp-accent-deep)] opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-40" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Journey() {
  return (
    <section id="invite" className="px-5 py-28 sm:px-8 sm:py-36" aria-labelledby="journey-title">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="max-w-2xl">
          <p className="lp-mono lp-eyebrow">{JOURNEY.eyebrow}</p>
          <h2 id="journey-title" className="lp-display mt-4 text-[clamp(2.1rem,5vw,4rem)]">
            From invite to <span className="lp-serif text-[var(--lp-accent)]">settled</span> in minutes.
          </h2>
        </div>
        <ol className="mt-14 grid gap-4 md:grid-cols-3">
          {JOURNEY.steps.map((step, i) => (
            <li key={step.title} data-reveal style={{ ["--i" as string]: i }} className="lp-card p-7">
              <span className="font-[family-name:var(--font-display)] text-6xl leading-none text-[var(--lp-accent)]/80 italic">{i + 1}</span>
              <h3 className="mt-8 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-[var(--lp-muted)]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Closing() {
  return (
    <section className="px-5 pb-10 sm:px-8" aria-labelledby="closing-title">
      <div data-reveal className="gradient-hero relative mx-auto max-w-6xl overflow-hidden rounded-[2.2rem] px-7 py-20 text-center sm:py-28">
        <div aria-hidden className="lp-grid absolute inset-0 opacity-60" />
        <h2 id="closing-title" className="lp-display relative mx-auto max-w-3xl text-[clamp(2.3rem,6vw,4.8rem)] text-white">
          Keep the <span className="lp-serif">peace.</span> Split the rest.
        </h2>
        <p className="relative mx-auto mt-5 max-w-md text-white/75">{CLOSING.sub}</p>
        <Link href="/login" className="lp-pill relative mt-9 h-14 bg-white px-9 text-[15px] text-[#0a3624] hover:bg-[#eafff3]">
          Sign in
          <ArrowUpRightIcon className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="px-5 pt-10 pb-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-[var(--lp-line)] pt-8 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <Mark className="size-7" />
          <span className="font-semibold tracking-tight">Hissa</span>
        </div>
        <p className="text-sm text-[var(--lp-faint)]">Split rent, groceries and everything in between.</p>
        <Link href="/login" className="text-sm text-[var(--lp-muted)] hover:text-[var(--lp-text)]">
          Sign in
        </Link>
      </div>
    </footer>
  )
}
