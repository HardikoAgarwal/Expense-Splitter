"use client"

import { useEffect, useRef } from "react"

import { STAGE } from "@/components/landing/content"
import { Phone } from "@/components/landing/phone"
import { drive } from "@/lib/scroll/engine"
import { clamp, range, smoothstep } from "@/lib/scroll/math"

const SCREENS = [
  { src: "/landing/add.jpg", alt: "Hissa add-expense sheet with an amount and a category" },
  { src: "/landing/group.jpg", alt: "A group with the running balance and the expenses list" },
  { src: "/landing/balances.jpg", alt: "The balances tab showing who owes whom" },
  { src: "/landing/settle.jpg", alt: "The settle-up screen with an approval waiting" },
]
const LABELS = ["Add", "Split", "Net", "Settle"]

/** Each step rests on a plateau (hold), then a short slide to the next, so scrolling never stalls between two steps. */
function stepPosition(r: number, count: number) {
  const x = clamp(r - 0.5, 0, count - 1)
  const k = Math.min(count - 2, Math.floor(x))
  const t = x - k
  return k + smoothstep(range(t, 0.68, 1)) + 0.5
}

export function Story() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = section.current
    if (!el) return
    const copy = [...el.querySelectorAll<HTMLElement>("[data-copy]")]
    const notes = [...el.querySelectorAll<HTMLElement>("[data-note]")]
    const shots = [...el.querySelectorAll<HTMLElement>("[data-shot]")]
    const bars = [...el.querySelectorAll<HTMLElement>("[data-bar]")]
    const labels = [...el.querySelectorAll<HTMLElement>("[data-label]")]
    const count = STAGE.steps.length

    return drive(el, (p) => {
      const u = stepPosition(clamp(p) * count, count)
      const near = (i: number, a: number, b: number) => 1 - smoothstep(range(Math.abs(u - (i + 0.5)), a, b))

      copy.forEach((c, i) => {
        c.style.opacity = near(i, 0.18, 0.5).toFixed(3)
        c.style.transform = `translate3d(0, ${((i + 0.5 - u) * -44).toFixed(1)}px, 0)`
      })
      notes.forEach((n, i) => {
        const w = near(i, 0.18, 0.5)
        n.style.opacity = w.toFixed(3)
        n.style.transform = `translate3d(${((1 - w) * 24).toFixed(1)}px, 0, 0)`
      })
      // A carousel on the scroll: the active screen in front, its neighbours standing either side.
      shots.forEach((sh, i) => {
        const d = i + 0.5 - u
        const ad = Math.min(Math.abs(d), 1.8)
        sh.style.transform = `translate3d(${(-50 + d * 100).toFixed(2)}%, ${(ad * 2.5).toFixed(2)}%, 0) scale(${(1 - 0.14 * ad).toFixed(3)})`
        sh.style.opacity = (1 - 0.45 * Math.min(ad, 1) - 0.55 * range(ad, 1, 1.8)).toFixed(3)
        sh.style.zIndex = String(Math.round((2 - ad) * 10))
      })
      bars.forEach((b, i) => (b.style.transform = `scaleX(${clamp(u - 0.5 - i + 1).toFixed(3)})`))
      labels.forEach((l, i) => (l.style.opacity = (0.55 + 0.45 * near(i, 0.2, 0.6)).toFixed(3)))
    })
  }, [])

  return (
    <section ref={section} id="how" className="relative px-5 sm:px-8" style={{ height: `${STAGE.steps.length * 100 + 40}svh` }} aria-labelledby="story-title">
      <div className="sticky top-0 h-[100svh]">
        {/* The four steps */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 pt-16 pb-5 sm:gap-6">
          <div className="text-center">
            <p className="lp-mono lp-eyebrow justify-center">{STAGE.eyebrow}</p>
            <h2 id="story-title" className="lp-display mt-2 text-[clamp(1.5rem,3.2vw,2.5rem)]">
              Twelve debts in. <span className="lp-serif text-[var(--lp-accent)]">Three</span> payments out.
            </h2>
          </div>

          <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,820px)_minmax(0,1fr)] lg:gap-0">
            <div className="relative order-2 h-[9rem] lg:order-1 lg:h-64">
              {STAGE.steps.map((step, i) => (
                <div key={step.n} data-copy className="absolute inset-0 flex flex-col justify-center text-center will-change-transform lg:items-end lg:text-right" style={{ opacity: i === 0 ? 1 : 0 }}>
                  <span className="lp-serif text-[3.4rem] leading-none text-[var(--lp-accent)] lg:text-[6rem]">{step.n}</span>
                  <h3 className="mt-2 text-[1.35rem] leading-tight font-bold tracking-tight text-[var(--lp-text)] sm:text-[1.9rem]">{step.title}</h3>
                  <p className="mt-2 hidden max-w-sm text-[1.02rem] leading-relaxed font-medium text-[#3b4d43] sm:block lg:ml-auto">{step.body}</p>
                </div>
              ))}
            </div>

            <div className="order-1 relative mx-auto h-[min(44svh,470px)] lg:order-2 lg:h-[min(66svh,640px)]" style={{ aspectRatio: "390 / 895" }}>
              {SCREENS.map((s, i) => (
                <div key={s.src} data-shot className="absolute top-0 left-1/2 h-full w-full will-change-transform" style={{ opacity: i === 0 ? 1 : 0 }}>
                  <Phone src={s.src} alt={s.alt} priority={i === 0} className="h-full w-full" />
                </div>
              ))}
            </div>

            <div className="relative order-3 hidden h-24 lg:block">
              {STAGE.steps.map((step, i) => (
                <div key={step.n} data-note className="absolute inset-0 flex items-center will-change-transform" style={{ opacity: 0 }}>
                  <span className="flex items-center gap-3 rounded-full bg-[var(--lp-accent)] px-6 py-4 text-[0.95rem] font-semibold text-white shadow-[0_20px_44px_-16px_rgba(31,107,74,0.7)]">
                    <span className="size-2.5 rounded-full bg-white" />
                    {step.note}
                    <span className="sr-only">{LABELS[i]}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ol className="grid w-full max-w-md grid-cols-4 gap-2.5 sm:max-w-xl" aria-hidden>
            {LABELS.map((label) => (
              <li key={label} data-label className="lp-mono text-center text-[0.68rem] font-semibold text-[var(--lp-text)]" style={{ opacity: 0.55 }}>
                <span className="mb-2.5 block h-1 overflow-hidden rounded-full bg-[rgba(20,50,35,0.14)]">
                  <span data-bar className="block h-full origin-left rounded-full bg-[var(--lp-accent)]" style={{ transform: "scaleX(0)" }} />
                </span>
                {label}
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  )
}
