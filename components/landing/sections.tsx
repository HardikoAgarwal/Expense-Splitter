"use client"

import { useEffect, useRef, type ReactNode } from "react"
import Link from "next/link"
import { ArrowUpRightIcon, CarIcon, HomeIcon, PlaneIcon, PlusIcon, ShoppingCartIcon, UtensilsIcon, ZapIcon } from "lucide-react"

import { CLOSING, FAQ, FOR, JOURNEY } from "@/components/landing/content"
import { Phone } from "@/components/landing/phone"
import { Mark } from "@/components/mark"
import { driveView } from "@/lib/scroll/engine"
import { clamp, range } from "@/lib/scroll/math"

const TICKER_ITEMS = [
  { icon: HomeIcon, label: "Rent", amount: "₹24,000" },
  { icon: ShoppingCartIcon, label: "Groceries", amount: "₹9,200" },
  { icon: ZapIcon, label: "Electricity", amount: "₹2,480" },
  { icon: UtensilsIcon, label: "Dinner at O Pedro", amount: "₹3,600" },
  { icon: CarIcon, label: "Cab from the airport", amount: "₹640" },
  { icon: PlaneIcon, label: "Goa, five friends", amount: "₹48,600" },
]

export function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div aria-hidden className="relative overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="lp-ticker gap-3">
        {items.map(({ icon: Icon, label, amount }, i) => (
          <span key={i} className="flex shrink-0 items-center gap-3 rounded-full bg-white py-2.5 pr-5 pl-2.5 shadow-[inset_0_0_0_1px_var(--lp-line),0_10px_26px_-16px_rgba(20,50,35,0.35)]">
            <span className="flex size-9 items-center justify-center rounded-full bg-[var(--lp-accent)]/10 text-[var(--lp-accent)]">
              <Icon className="size-4" />
            </span>
            <span className="text-[0.95rem] font-medium">{label}</span>
            <span className="money text-[0.95rem] text-[var(--lp-muted)]">{amount}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---- Use cases: small interface sketches, each with something moving ---- */

function SceneCard({ tag, title, body, tint, index, children }: { tag: string; title: string; body: string; tint: string; index: number; children: ReactNode }) {
  return (
    <article data-reveal style={{ ["--i" as string]: index % 2 }} className="group lp-card flex flex-col transition-[box-shadow] duration-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(31,107,74,0.3),0_30px_70px_-30px_rgba(20,50,35,0.4)]">
      <div className="relative h-[240px] overflow-hidden">
        <div aria-hidden className="absolute inset-0" style={{ background: tint }} />
        <div aria-hidden className="lp-dots absolute inset-0 opacity-50 [mask-image:linear-gradient(180deg,#000,transparent_85%)]" />
        <span className="lp-mono absolute top-5 left-6 rounded-full bg-white/80 px-3 py-1.5 text-[var(--lp-accent)] shadow-[inset_0_0_0_1px_rgba(31,107,74,0.25)] backdrop-blur">{tag}</span>
        {children}
      </div>
      <div className="p-7 pt-5">
        <h3 className="text-[1.45rem] leading-tight font-semibold tracking-tight">{title}</h3>
        <p className="mt-2.5 max-w-md text-[0.96rem] leading-relaxed text-[var(--lp-muted)]">{body}</p>
      </div>
    </article>
  )
}

function FlatSketch() {
  const rows = [["Rent", "1st", "₹24,000"], ["Wi-Fi", "5th", "₹1,600"], ["Groceries", "Weekly", "₹9,200"]]
  return (
    <div className="absolute inset-x-6 top-16 rounded-2xl bg-white p-3 shadow-[inset_0_0_0_1px_var(--lp-line),0_20px_40px_-20px_rgba(20,50,35,0.4)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 sm:inset-x-10">
      {rows.map(([n, when, a], i) => (
        <div key={n} style={{ ["--delay" as string]: `${i * 2.3}s` }} className="lp-row-hl flex items-center justify-between rounded-xl px-3 py-2.5">
          <span className="flex items-center gap-2.5 text-sm font-medium"><span className="size-2 rounded-full bg-[var(--lp-accent)]" />{n}<span className="lp-mono text-[0.55rem] text-[var(--lp-faint)]">{when}</span></span>
          <span className="money text-sm text-[var(--lp-muted)]">{a}</span>
        </div>
      ))}
    </div>
  )
}

function TripSketch() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 pt-8">
      <div className="flex -space-x-3">
        {["#1f6b4a", "#2b4a6b", "#8a5a2b", "#6b2b4a", "#3b6b2b"].map((bg, i) => (
          <span key={i} style={{ background: bg, ["--delay" as string]: `${i * 0.4}s` }} className="lp-bob flex size-12 items-center justify-center rounded-full text-xs font-semibold text-white ring-[3px] ring-white">{"AMKTR"[i]}</span>
        ))}
      </div>
      <div className="rounded-2xl bg-white px-5 py-3 text-center shadow-[inset_0_0_0_1px_var(--lp-line),0_16px_34px_-16px_rgba(20,50,35,0.4)]">
        <p className="lp-mono text-[0.55rem] text-[var(--lp-faint)]">Goa · 5 friends</p>
        <p className="money mt-0.5 text-2xl">₹48,600</p>
      </div>
    </div>
  )
}

function CoupleSketch() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 pt-8">
      <div className="lp-swing relative h-[6px] w-[62%] rounded-full bg-[var(--lp-accent)]/70">
        <span className="absolute -top-9 left-0 flex size-[3.1rem] -translate-x-1/3 items-center justify-center rounded-full bg-[var(--lp-accent)] text-sm font-semibold text-white shadow-lg">A</span>
        <span className="absolute -top-9 right-0 flex size-[3.1rem] translate-x-1/3 items-center justify-center rounded-full bg-[#2b4a6b] text-sm font-semibold text-white shadow-lg">M</span>
      </div>
      <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-[inset_0_0_0_1px_var(--lp-line),0_12px_26px_-14px_rgba(20,50,35,0.4)]">Almost even · ₹320</span>
    </div>
  )
}

function DinnerSketch() {
  const items = [["Paneer tikka", "₹420"], ["Biryani", "₹560"], ["Mocktails ×2", "₹380"]]
  return (
    <div className="absolute top-14 left-1/2 w-[min(78%,300px)] -translate-x-1/2 rotate-[-2deg] rounded-t-xl bg-white px-5 pt-4 pb-8 shadow-[inset_0_0_0_1px_var(--lp-line),0_20px_40px_-20px_rgba(20,50,35,0.45)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-0">
      <p className="lp-mono text-[0.55rem] text-[var(--lp-faint)]">O Pedro · Table 7</p>
      {items.map(([n, a], i) => (
        <div key={n} className="mt-2 flex items-center justify-between border-b border-dashed border-[var(--lp-line-strong)] pb-1.5 text-sm">
          <span>{n}</span>
          <span className="flex items-center gap-2"><span style={{ ["--delay" as string]: `${i * 1.4}s` }} className="lp-loop rounded-full bg-[var(--lp-accent)]/12 px-2 py-0.5 text-[0.6rem] font-semibold text-[var(--lp-accent)]">{["Aarav", "Meera", "Both"][i]}</span><span className="money text-[var(--lp-muted)]">{a}</span></span>
        </div>
      ))}
    </div>
  )
}

export function UseCases() {
  const sketches = [<FlatSketch key="f" />, <TripSketch key="t" />, <CoupleSketch key="c" />, <DinnerSketch key="d" />]
  const tints = [
    "radial-gradient(90% 80% at 80% 0%, #cfeadb, transparent 70%), linear-gradient(180deg,#eef7f1,#f8fbf9)",
    "radial-gradient(90% 80% at 20% 0%, #f3e3bd, transparent 70%), linear-gradient(180deg,#faf3e2,#fdfaf2)",
    "radial-gradient(90% 80% at 50% 0%, #e7d3ea, transparent 70%), linear-gradient(180deg,#f4eaf6,#fbf8fc)",
    "radial-gradient(90% 80% at 80% 0%, #f2d9cc, transparent 70%), linear-gradient(180deg,#fbeee7,#fdf8f5)",
  ]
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
            <SceneCard key={scene.tag} index={i} tag={scene.tag} title={scene.title} body={scene.body} tint={tints[i]}>
              {sketches[i]}
            </SceneCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---- Journey: a line draws itself across three steps as you scroll past ---- */

export function Journey() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const line = el.querySelector<HTMLElement>("[data-line]")
    const dots = [...el.querySelectorAll<HTMLElement>("[data-dot]")]
    return driveView(el, (p) => {
      const t = range(p, 0.3, 0.7)
      if (line) line.style.transform = `scaleX(${t.toFixed(3)})`
      dots.forEach((d, i) => {
        const on = clamp((t - i * 0.5) * 8)
        d.style.transform = `scale(${(0.6 + 0.4 * on).toFixed(3)})`
        d.style.opacity = (0.4 + 0.6 * on).toFixed(3)
      })
    })
  }, [])

  const visuals = [
    <div key="1" className="flex items-center gap-2 rounded-full bg-white py-2 pr-4 pl-2 text-xs shadow-[inset_0_0_0_1px_var(--lp-line)]">
      <span className="flex size-7 items-center justify-center rounded-full bg-[var(--lp-accent)] text-white"><ArrowUpRightIcon className="size-3.5" /></span>
      <span className="lp-mono text-[0.58rem] normal-case">hissa.app/join/F4B-2K9</span>
    </div>,
    <div key="2" className="w-full space-y-2 rounded-2xl bg-white p-3.5 shadow-[inset_0_0_0_1px_var(--lp-line)]">
      <span className="block h-8 rounded-lg bg-[var(--lp-bg-2)] px-3 text-xs leading-8 text-[var(--lp-muted)]">Aarav Mehta</span>
      <span className="block h-8 rounded-lg bg-[var(--lp-bg-2)] px-3 text-xs leading-8 text-[var(--lp-muted)]">aarav@example.com</span>
      <span className="lp-shimmer block h-9 rounded-lg bg-[var(--lp-accent)] text-center text-xs leading-9 font-semibold text-white">Join Flat 4B</span>
    </div>,
    <div key="3" className="flex w-full items-center justify-between rounded-2xl bg-white p-3.5 shadow-[inset_0_0_0_1px_var(--lp-line)]">
      <span className="text-sm font-medium">Dinner at O Pedro</span>
      <span className="money lp-loop text-sm text-[var(--lp-accent)]">₹3,600</span>
    </div>,
  ]

  return (
    <section ref={root} id="invite" className="px-5 py-28 sm:px-8 sm:py-36" aria-labelledby="journey-title">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="max-w-2xl">
          <p className="lp-mono lp-eyebrow">{JOURNEY.eyebrow}</p>
          <h2 id="journey-title" className="lp-display mt-4 text-[clamp(2.1rem,5vw,4rem)]">
            From invite to <span className="lp-serif text-[var(--lp-accent)]">settled</span> in minutes.
          </h2>
        </div>

        <div className="relative mt-16">
          <span aria-hidden className="absolute top-[13px] right-[16.6%] left-[16.6%] hidden h-[2px] rounded-full bg-[var(--lp-line-strong)] md:block">
            <span data-line className="block h-full origin-left rounded-full bg-[var(--lp-accent)]" style={{ transform: "scaleX(0)" }} />
          </span>
          <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
            {JOURNEY.steps.map((step, i) => (
              <li key={step.title} data-reveal style={{ ["--i" as string]: i }} className="flex flex-col items-center text-center">
                <span data-dot className="relative z-10 flex size-7 items-center justify-center rounded-full bg-[var(--lp-accent)] text-xs font-semibold text-white ring-[6px] ring-[var(--lp-bg)]">{i + 1}</span>
                <div className="lp-card mt-6 w-full p-6">
                  <div className="mx-auto flex h-[150px] max-w-[280px] items-center justify-center">{visuals[i]}</div>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 max-w-xs text-[0.96rem] leading-relaxed text-[var(--lp-muted)]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faq" className="px-5 py-24 sm:px-8 sm:py-32" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <p className="lp-mono lp-eyebrow">Questions</p>
          <h2 id="faq-title" className="lp-display mt-4 text-[clamp(2rem,4.4vw,3.4rem)]">
            Good to <span className="lp-serif text-[var(--lp-accent)]">know.</span>
          </h2>
        </div>
        <div data-reveal className="lp-faq divide-y divide-[var(--lp-line-strong)] border-y border-[var(--lp-line-strong)]">
          {FAQ.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-left text-lg font-semibold tracking-tight">
                {item.q}
                <span className="lp-faq-plus flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--lp-accent)]/10 text-[var(--lp-accent)] transition-transform duration-300">
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <div className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-[var(--lp-muted)]">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Closing() {
  return (
    <section className="px-3 pb-10 sm:px-6" aria-labelledby="closing-title">
      <div data-reveal className="gradient-hero relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2.5rem] px-7 pt-16 sm:px-14 md:grid-cols-[1.2fr_0.8fr] md:pt-0">
        <div aria-hidden className="lp-grid absolute inset-0 opacity-70" />
        <div aria-hidden className="absolute -top-24 -left-20 size-80 rounded-full bg-white/10 blur-3xl" />
        <div className="relative pb-4 md:py-24">
          <h2 id="closing-title" className="lp-display max-w-xl text-[clamp(2.3rem,5.6vw,4.6rem)] text-white">
            Keep the <span className="lp-serif">peace.</span> Split the rest.
          </h2>
          <p className="mt-5 max-w-md text-white/75">{CLOSING.sub}</p>
          <Link href="/login" className="lp-pill mt-9 h-14 bg-white px-9 text-[15px] text-[#0a3624] hover:bg-[#eafff3]">
            Sign in
            <ArrowUpRightIcon className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="relative mx-auto -mb-24 w-[min(62%,250px)] md:mt-20 md:mb-0 md:w-[min(100%,270px)] md:translate-y-10">
          <Phone src="/landing/balances.jpg" alt="The balances screen in Hissa" className="w-full" />
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="px-5 pt-14 pb-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <Mark className="size-8" />
              <span className="text-lg font-semibold tracking-tight">Hissa</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--lp-muted)]">Split rent, groceries and everything in between. Private groups, paise-exact, settled over UPI.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm text-[var(--lp-muted)]">
            <a href="#how" className="hover:text-[var(--lp-text)]">How it works</a>
            <a href="#features" className="hover:text-[var(--lp-text)]">Features</a>
            <a href="#for" className="hover:text-[var(--lp-text)]">Who it&apos;s for</a>
            <a href="#faq" className="hover:text-[var(--lp-text)]">Questions</a>
            <Link href="/login" className="hover:text-[var(--lp-text)]">Sign in</Link>
          </nav>
        </div>
        <p className="lp-mono mt-12 border-t border-[var(--lp-line)] pt-6 text-[var(--lp-faint)]">© {new Date().getFullYear()} Hissa</p>
      </div>
    </footer>
  )
}
