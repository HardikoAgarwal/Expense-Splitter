"use client"

import { useEffect, useRef, useState } from "react"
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

const SKETCH_SHADOW = "shadow-[inset_0_0_0_1px_var(--lp-line),0_22px_44px_-22px_rgba(20,50,35,0.45)]"

function FlatSketch() {
  const rows = [["Rent", "Every 1st", "₹24,000"], ["Wi-Fi", "Every 5th", "₹1,600"], ["Groceries", "Weekly", "₹9,200"]]
  return (
    <div className={`w-full rounded-3xl bg-white p-4 sm:p-5 ${SKETCH_SHADOW}`}>
      <div className="mb-2 flex items-center justify-between px-3">
        <span className="lp-mono text-[var(--lp-faint)]">December · Flat 4B</span>
        <span className="lp-mono rounded-full bg-[var(--lp-accent)]/10 px-2.5 py-1 text-[var(--lp-accent)]">3 recurring</span>
      </div>
      {rows.map(([n, when, a], i) => (
        <div key={n} style={{ ["--delay" as string]: `${i * 2.3}s` }} className="lp-row-hl flex items-center justify-between rounded-2xl px-3 py-3">
          <span className="flex items-center gap-3 text-[0.95rem] font-medium"><span className="size-2 rounded-full bg-[var(--lp-accent)]" />{n}<span className="lp-mono text-[0.55rem] text-[var(--lp-faint)]">{when}</span></span>
          <span className="money text-[0.95rem] text-[var(--lp-muted)]">{a}</span>
        </div>
      ))}
    </div>
  )
}

function TripSketch() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex -space-x-3">
        {["#1f6b4a", "#2b4a6b", "#8a5a2b", "#6b2b4a", "#3b6b2b"].map((bg, i) => (
          <span key={i} style={{ background: bg, ["--delay" as string]: `${i * 0.4}s` }} className="lp-bob flex size-12 items-center justify-center rounded-full text-xs font-semibold text-white ring-[3px] ring-white sm:size-14">{"AMKTR"[i]}</span>
        ))}
      </div>
      <div className={`rounded-3xl bg-white px-8 py-4 text-center ${SKETCH_SHADOW}`}>
        <p className="lp-mono text-[0.6rem] text-[var(--lp-faint)]">Goa · 5 friends</p>
        <p className="money mt-1 text-3xl">₹48,600</p>
        <p className="lp-mono mt-1.5 text-[0.55rem] text-[var(--lp-accent)]">₹9,720 each</p>
      </div>
    </div>
  )
}

function CoupleSketch() {
  return (
    <div className="flex w-full flex-col items-center gap-7">
      <div className="relative w-[78%] max-w-[340px] pt-10">
        <div className="lp-swing relative h-[6px] w-full rounded-full bg-[var(--lp-accent)]/70">
          <span className="absolute -top-12 -left-1 flex size-12 items-center justify-center rounded-full bg-[var(--lp-accent)] text-sm font-semibold text-white shadow-lg">A</span>
          <span className="absolute -top-12 -right-1 flex size-12 items-center justify-center rounded-full bg-[#2b4a6b] text-sm font-semibold text-white shadow-lg">M</span>
        </div>
      </div>
      <span className={`rounded-full bg-white px-5 py-2.5 text-sm font-semibold ${SKETCH_SHADOW}`}>Almost even · ₹320</span>
    </div>
  )
}

function DinnerSketch() {
  const items = [["Paneer tikka", "₹420"], ["Biryani", "₹560"], ["Mocktails ×2", "₹380"]]
  return (
    <div className={`w-full -rotate-2 rounded-2xl bg-white px-6 py-5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 ${SKETCH_SHADOW}`}>
      <p className="lp-mono text-[0.55rem] text-[var(--lp-faint)]">O Pedro · Table 7</p>
      {items.map(([n, a], i) => (
        <div key={n} className="mt-3 flex items-center justify-between border-b border-dashed border-[var(--lp-line-strong)] pb-2 text-[0.95rem]">
          <span>{n}</span>
          <span className="flex items-center gap-2"><span style={{ ["--delay" as string]: `${i * 1.4}s` }} className="lp-loop rounded-full bg-[var(--lp-accent)]/12 px-2 py-0.5 text-[0.6rem] font-semibold text-[var(--lp-accent)]">{["Aarav", "Meera", "Both"][i]}</span><span className="money text-[var(--lp-muted)]">{a}</span></span>
        </div>
      ))}
      <p className="mt-3 flex justify-between text-sm font-semibold"><span>Total</span><span className="money">₹1,360</span></p>
    </div>
  )
}

const SCENE_TINTS = [
  "radial-gradient(80% 70% at 80% 0%, #cfeadb, transparent 70%), radial-gradient(50% 50% at 0% 100%, #f3e6c6, transparent 70%), linear-gradient(180deg,#eef7f1,#f8fbf9)",
  "radial-gradient(80% 70% at 20% 0%, #f3e3bd, transparent 70%), radial-gradient(50% 50% at 100% 100%, #cfeadb, transparent 70%), linear-gradient(180deg,#faf3e2,#fdfaf2)",
  "radial-gradient(80% 70% at 50% 0%, #e7d3ea, transparent 70%), radial-gradient(50% 50% at 0% 100%, #cfe0ea, transparent 70%), linear-gradient(180deg,#f4eaf6,#fbf8fc)",
  "radial-gradient(80% 70% at 80% 0%, #f2d9cc, transparent 70%), radial-gradient(50% 50% at 0% 100%, #f3e3bd, transparent 70%), linear-gradient(180deg,#fbeee7,#fdf8f5)",
]

/** An editorial list on the left, one large stage on the right. It advances by itself and stops when you pick a row. */
export function UseCases() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const sketches = [<FlatSketch key="f" />, <TripSketch key="t" />, <CoupleSketch key="c" />, <DinnerSketch key="d" />]

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setActive((v) => (v + 1) % FOR.scenes.length), 5200)
    return () => window.clearInterval(id)
  }, [auto])

  return (
    <section id="for" className="px-5 py-28 sm:px-8 sm:py-36" aria-labelledby="for-title">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="max-w-2xl">
          <p className="lp-mono lp-eyebrow">{FOR.eyebrow}</p>
          <h2 id="for-title" className="lp-display mt-4 text-[clamp(2.1rem,5vw,4rem)]">
            Made for how people actually <span className="lp-serif text-[var(--lp-accent)]">share.</span>
          </h2>
        </div>

        <div data-reveal className="mt-14 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative order-2 h-[340px] overflow-hidden rounded-[2.2rem] shadow-[inset_0_0_0_1px_var(--lp-line),0_40px_80px_-40px_rgba(20,50,35,0.45)] sm:h-[460px] lg:order-2">
            {SCENE_TINTS.map((tint, i) => (
              <div key={i} aria-hidden className="absolute inset-0 transition-opacity duration-700" style={{ background: tint, opacity: active === i ? 1 : 0 }} />
            ))}
            <div aria-hidden className="lp-dots absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_70%_at_50%_40%,#000,transparent)]" />
            {sketches.map((sketch, i) => (
              <div
                key={i}
                aria-hidden={active !== i}
                className="absolute inset-0 flex items-center justify-center px-6 transition-opacity duration-700 sm:px-14"
                style={{ opacity: active === i ? 1 : 0, pointerEvents: active === i ? "auto" : "none" }}
              >
                <div className="w-full max-w-[440px] [&>*]:mx-auto">{active === i ? sketch : null}</div>
              </div>
            ))}
          </div>

          <ul className="order-1 divide-y divide-[var(--lp-line-strong)] border-y border-[var(--lp-line-strong)] lg:order-1">
            {FOR.scenes.map((scene, i) => {
              const on = active === i
              return (
                <li key={scene.tag}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setActive(i)
                      setAuto(false)
                    }}
                    className="group/row relative block w-full py-6 text-left"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className={`lp-serif w-9 text-2xl transition-colors duration-500 ${on ? "text-[var(--lp-accent)]" : "text-[var(--lp-faint)]"}`}>0{i + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className={`lp-mono block transition-colors duration-500 ${on ? "text-[var(--lp-accent)]" : "text-[var(--lp-faint)]"}`}>{scene.tag}</span>
                        <span className={`mt-1.5 block text-[clamp(1.25rem,2.4vw,1.9rem)] leading-tight font-semibold tracking-tight transition-colors duration-500 ${on ? "text-[var(--lp-text)]" : "text-[var(--lp-muted)] group-hover/row:text-[var(--lp-text)]"}`}>{scene.title}</span>
                        <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                          <span className="overflow-hidden">
                            <span className="mt-3 block max-w-md text-[0.96rem] leading-relaxed text-[var(--lp-muted)]">{scene.body}</span>
                          </span>
                        </span>
                      </span>
                    </span>
                    <span aria-hidden className="absolute inset-x-0 bottom-[-1px] h-[2px] overflow-hidden">
                      {on && auto ? <span key={active} className="lp-progress block h-full origin-left bg-[var(--lp-accent)]" /> : on ? <span className="block h-full bg-[var(--lp-accent)]" /> : null}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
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
  const cols: [string, [string, string][]][] = [
    ["Explore", [["How it works", "#how"], ["Features", "#features"], ["Who it's for", "#for"], ["Questions", "#faq"]]],
    ["Account", [["Sign in", "/login"], ["Forgot password", "/forgot-password"]]],
  ]
  return (
    <section className="mt-6" aria-labelledby="closing-title">
      <div className="gradient-hero relative overflow-hidden rounded-t-[2.5rem] sm:rounded-t-[4rem]">
        <div aria-hidden className="lp-grid absolute inset-0 opacity-70" />
        <div aria-hidden className="lp-spot absolute -top-24 -left-20 size-[26rem] rounded-full bg-[#7be0ae]/25 blur-3xl" />
        <div aria-hidden className="lp-spot absolute -right-24 bottom-24 size-[28rem] rounded-full bg-[#f3e3bd]/20 blur-3xl" style={{ ["--delay" as string]: "-6s" }} />

        <div className="relative mx-auto grid max-w-6xl items-center gap-8 overflow-hidden px-6 pt-20 sm:px-8 md:grid-cols-[1fr_1fr] md:pt-0">
          <div className="pb-2 md:py-28">
            <h2 id="closing-title" className="lp-display max-w-xl text-[clamp(2.4rem,5.8vw,4.8rem)] text-white">
              Keep the <span className="lp-serif">peace.</span> Split the rest.
            </h2>
            <p className="mt-5 max-w-md text-white/75">{CLOSING.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/login" className="lp-pill h-14 bg-white px-9 text-[15px] text-[#0a3624] hover:bg-[#eafff3]">
                Sign in
                <ArrowUpRightIcon className="size-4" aria-hidden />
              </Link>
              <span className="lp-mono rounded-full px-4 py-3 text-white/70 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22)]">Invite only</span>
            </div>
          </div>
          <div className="relative mx-auto -mb-24 h-[min(78vw,400px)] w-full max-w-[560px] md:mt-16 md:mb-0 md:h-[470px] md:translate-y-14">
            {[
              { src: "/landing/summary.jpg", alt: "The monthly summary in Hissa", cls: "left-[2%] top-[9%] h-[88%] -rotate-[7deg] opacity-90" },
              { src: "/landing/activity.jpg", alt: "The activity feed in Hissa", cls: "right-[2%] top-[9%] h-[88%] rotate-[7deg] opacity-90" },
              { src: "/landing/balances.jpg", alt: "The balances screen in Hissa", cls: "left-1/2 top-0 z-10 h-full -translate-x-1/2" },
            ].map((shot) => (
              <div key={shot.src} className={`absolute ${shot.cls}`} style={{ aspectRatio: "390 / 895" }}>
                <Phone src={shot.src} alt={shot.alt} className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>

        <footer className="relative border-t border-white/12">
          <nav aria-label="Menu" className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-6 pt-10 sm:px-8">
            <span className="lp-mono mr-2 text-white/40">Menu</span>
            {[["How it works", "#how"], ["Features", "#features"], ["Who it's for", "#for"], ["Questions", "#faq"]].map(([label, href]) => (
              <a key={label} href={href} className="rounded-full px-4 py-2 text-sm text-white/85 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] transition-colors hover:bg-white hover:text-[#0a3624]">{label}</a>
            ))}
            <Link href="/login" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0a3624] transition-colors hover:bg-[#eafff3]">Sign in</Link>
          </nav>
          <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-12 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
            <div className="max-w-xs">
              <div className="flex items-center gap-2.5 text-white">
                <Mark className="size-10" />
                <span className="text-2xl font-semibold tracking-tight">Hissa</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/65">Split rent, groceries and everything in between. Private groups, paise-exact, settled over UPI.</p>
            </div>
            {cols.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <p className="lp-mono text-white/40">{title}</p>
                <ul className="mt-4 space-y-3 text-[0.95rem] text-white/75">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      {href.startsWith("/") ? <Link href={href} className="hover:text-white">{label}</Link> : <a href={href} className="hover:text-white">{label}</a>}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="mx-auto mt-14 flex max-w-6xl items-center justify-between border-t border-white/12 px-6 py-5 sm:px-8">
            <span className="lp-mono text-white/45">© {new Date().getFullYear()} Hissa</span>
            <span className="lp-mono text-white/45">Made for shared homes</span>
          </div>
          <p aria-hidden className="lp-serif pointer-events-none -mt-2 -mb-[0.22em] select-none text-center text-[clamp(8rem,32vw,28rem)] leading-[0.85] text-white/[0.08]">Hissa</p>
        </footer>
      </div>
    </section>
  )
}
