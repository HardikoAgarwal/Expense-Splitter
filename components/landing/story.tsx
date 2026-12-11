"use client"

import { useEffect, useRef } from "react"
import { ArrowUpRightIcon } from "lucide-react"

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
    const main = el.querySelector<HTMLElement>("[data-main]")
    const intro = el.querySelector<HTMLElement>("[data-intro]")
    const outro = el.querySelector<HTMLElement>("[data-outro]")
    const count = STAGE.steps.length

    return drive(el, (p) => {
      const inE = 1 - range(p, 0.03, 0.12) // 1 at the very start, 0 once steps begin
      const outE = range(p, 0.88, 0.97) // 0 until the end, then 1
      const edge = Math.max(inE, outE)
      const q = clamp((p - 0.12) / 0.76)
      const u = stepPosition(q * count, count)
      const near = (i: number, a: number, b: number) => 1 - smoothstep(range(Math.abs(u - (i + 0.5)), a, b))

      if (intro) {
        intro.style.opacity = (1 - range(p, 0.02, 0.1)).toFixed(3)
        intro.style.transform = `translate3d(0, ${(-range(p, 0, 0.1) * 40).toFixed(1)}px, 0) scale(${(1 - range(p, 0, 0.1) * 0.04).toFixed(3)})`
        intro.style.pointerEvents = inE > 0.5 ? "auto" : "none"
      }
      if (outro) {
        outro.style.opacity = range(p, 0.9, 0.98).toFixed(3)
        outro.style.transform = `translate3d(0, ${((1 - range(p, 0.9, 0.98)) * 40).toFixed(1)}px, 0)`
        outro.style.pointerEvents = outE > 0.5 ? "auto" : "none"
      }
      if (main) {
        main.style.opacity = (1 - edge).toFixed(3)
        main.style.transform = `translate3d(0, ${(edge * 24).toFixed(1)}px, 0) scale(${(1 - edge * 0.04).toFixed(3)})`
      }
      copy.forEach((c, i) => {
        c.style.opacity = near(i, 0.18, 0.5).toFixed(3)
        c.style.transform = `translate3d(0, ${((i + 0.5 - u) * -44).toFixed(1)}px, 0)`
      })
      notes.forEach((n, i) => {
        const w = near(i, 0.18, 0.5)
        n.style.opacity = w.toFixed(3)
        n.style.transform = `translate3d(${((1 - w) * 24).toFixed(1)}px, 0, 0)`
      })
      // Only the active screen is shown; the next one slides up as the current one leaves.
      shots.forEach((sh, i) => {
        const d = i + 0.5 - u
        const ad = Math.abs(d)
        sh.style.opacity = (1 - smoothstep(range(ad, 0.15, 0.55))).toFixed(3)
        sh.style.transform = `translate3d(${(-50 + d * 38).toFixed(2)}%, ${(d * 6).toFixed(2)}%, 0) scale(${(1 - 0.1 * Math.min(ad, 1)).toFixed(3)})`
        sh.style.zIndex = String(Math.round((2 - Math.min(ad, 2)) * 10))
      })
      bars.forEach((b, i) => (b.style.transform = `scaleX(${clamp(u - 0.5 - i + 1).toFixed(3)})`))
      labels.forEach((l, i) => (l.style.opacity = (0.55 + 0.45 * near(i, 0.2, 0.6)).toFixed(3)))
    })
  }, [])

  return (
    <section ref={section} id="how" className="relative px-5 sm:px-8" style={{ height: `${STAGE.steps.length * 100 + 150}svh` }} aria-labelledby="story-title">
      <div className="sticky top-0 h-[100svh]">
        {/* Opening title */}
        <div data-intro className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center will-change-transform">
          <p className="lp-mono lp-eyebrow justify-center">{STAGE.eyebrow}</p>
          <h2 id="story-title" className="lp-display mt-5 max-w-4xl text-[clamp(2.6rem,7.4vw,6.2rem)]">
            Twelve debts in. <span className="lp-serif text-[var(--lp-accent)]">Three</span> payments out.
          </h2>
          <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-[var(--lp-muted)]">Four steps from a pile of bills to everyone square. Keep scrolling.</p>
          <span aria-hidden className="mt-10 flex h-12 w-7 justify-center rounded-full shadow-[inset_0_0_0_1.5px_var(--lp-line-strong)]">
            <span className="lp-bob mt-2.5 h-2.5 w-1 rounded-full bg-[var(--lp-accent)]" />
          </span>
        </div>

        {/* The four steps */}
        <div data-main className="absolute inset-0 flex flex-col items-center justify-center gap-4 pt-16 pb-5 will-change-transform sm:gap-6" style={{ opacity: 0 }}>
          <div className="text-center">
            <p className="lp-mono lp-eyebrow justify-center">{STAGE.eyebrow}</p>
            <p className="lp-display mt-2 text-[clamp(1.5rem,3.2vw,2.5rem)]">
              Twelve debts in. <span className="lp-serif text-[var(--lp-accent)]">Three</span> payments out.
            </p>
          </div>

          <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-14">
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

        {/* Closing title */}
        <div data-outro className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center will-change-transform" style={{ opacity: 0 }}>
          <p className="lp-mono lp-eyebrow justify-center">All square</p>
          <p className="lp-display mt-5 max-w-3xl text-[clamp(2.6rem,7vw,5.6rem)]">
            Nobody&apos;s keeping <span className="lp-serif text-[var(--lp-accent)]">score.</span>
          </p>
          <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-[var(--lp-muted)]">Everyone paid their hissa, every balance reads zero, and the group goes back to being friends.</p>
          <a href="#features" className="lp-pill lp-pill-solid mt-9 h-13 px-8 text-[15px]">
            See what&apos;s inside
            <ArrowUpRightIcon className="size-4 rotate-90" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
