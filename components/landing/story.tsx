"use client"

import { useEffect, useRef } from "react"

import { STAGE } from "@/components/landing/content"
import { Phone } from "@/components/landing/phone"
import { drive } from "@/lib/scroll/engine"
import { range, smoothstep } from "@/lib/scroll/math"

const SCREENS = ["/landing/add.jpg", "/landing/group.jpg", "/landing/balances.jpg", "/landing/settle.jpg"]
const SCREEN_ALTS = [
  "Hissa add-expense sheet with an amount and a category",
  "A group with the running balance and the expenses list",
  "The balances tab showing who owes whom",
  "The settle-up screen with an approval waiting",
]

/**
 * The one scroll moment: a pinned stage. Progress 0 → 1 walks four beats; the phone
 * swaps screens, the copy swaps with it, and a line draws down the rail. Only the
 * beat index touches the DOM when it changes; the line and phone tilt follow p directly.
 */
export function Story() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = section.current
    if (!el) return
    const phone = el.querySelector<HTMLElement>("[data-phone]")
    const line = el.querySelector<SVGLineElement>("[data-line]")
    const counter = el.querySelector<HTMLElement>("[data-counter]")
    const beats = [...el.querySelectorAll<HTMLElement>("[data-beat]")]
    const shots = [...el.querySelectorAll<HTMLElement>("[data-shot]")]
    const count = STAGE.steps.length
    let shown = -1

    return drive(el, (p) => {
      const u = p * count // 0..count, each beat owns one unit
      const index = Math.min(count - 1, Math.floor(u * 0.999))
      if (index !== shown && counter) {
        shown = index
        counter.textContent = `0${index + 1} / 0${count}`
      }
      // Every beat fades by its distance from its own centre, so neighbours crossfade as you scroll.
      const weight = (i: number) => 1 - smoothstep(range(Math.abs(u - (i + 0.5)), 0.28, 0.75))
      beats.forEach((b, i) => {
        const w = weight(i)
        b.style.opacity = w.toFixed(3)
        b.style.transform = `translate3d(0, ${((i + 0.5 - u) * -48).toFixed(1)}px, 0)`
        b.style.pointerEvents = w > 0.5 ? "auto" : "none"
      })
      shots.forEach((sh, i) => {
        const w = weight(i)
        const d = u - (i + 0.5)
        sh.style.opacity = w.toFixed(3)
        sh.style.transform = `translate3d(${(d * 40).toFixed(1)}px, ${(-d * 70).toFixed(1)}px, 0) scale(${(0.92 + 0.08 * w).toFixed(3)}) rotateY(${(d * -14).toFixed(1)}deg)`
      })
      if (line) line.style.strokeDashoffset = String(1 - range(p, 0.02, 0.98))
      if (phone) phone.style.transform = `perspective(1400px) rotateY(${(-9 + smoothstep(p) * 18).toFixed(2)}deg) rotateX(3deg)`
    })
  }, [])

  return (
    <section ref={section} id="how" className="story relative" style={{ height: `${STAGE.steps.length * 95 + 40}svh` }} aria-labelledby="story-title">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden px-5 sm:px-8">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(60%_60%_at_75%_50%,rgba(31,107,74,0.14),transparent)]" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 pt-20 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div>
            <p className="lp-mono lp-eyebrow">{STAGE.eyebrow}</p>
            <h2 id="story-title" className="lp-display mt-4 max-w-xl text-[clamp(1.9rem,4.6vw,3.6rem)]">
              Twelve debts in. <span className="lp-serif text-[var(--lp-accent)]">Three</span> payments out.
            </h2>

            <div className="mt-8 flex gap-5">
              <svg aria-hidden viewBox="0 0 2 100" preserveAspectRatio="none" className="hidden h-44 w-[2px] shrink-0 sm:block">
                <line x1="1" y1="0" x2="1" y2="100" stroke="var(--lp-line-strong)" strokeWidth="2" />
                <line data-line x1="1" y1="0" x2="1" y2="100" pathLength={1} stroke="var(--lp-accent)" strokeWidth="2" strokeDasharray="1" strokeDashoffset="1" />
              </svg>
              <div className="relative min-h-[9rem] flex-1 sm:min-h-[10.5rem]">
                {STAGE.steps.map((step, i) => (
                  <div key={step.n} data-beat className="absolute inset-x-0 top-0 will-change-transform" style={{ opacity: i === 0 ? 1 : 0 }}>
                    <p className="lp-mono text-[var(--lp-accent)]">{step.n}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{step.title}</h3>
                    <p className="mt-2 max-w-md text-[0.98rem] leading-relaxed text-[var(--lp-muted)]">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <p data-counter className="lp-mono mt-4 text-[var(--lp-faint)]">01 / 04</p>
          </div>

          <div className="mx-auto w-[min(42vw,230px)] sm:w-[min(50vw,280px)] lg:w-[320px]">
            <div data-phone className="relative will-change-transform">
              <Phone src={SCREENS[0]} alt="" className="w-full opacity-0" />
              <div className="absolute inset-0">
                {SCREENS.map((src, i) => (
                  <div key={src} data-shot className="absolute inset-0 will-change-transform" style={{ opacity: i === 0 ? 1 : 0 }}>
                    <Phone src={src} alt={SCREEN_ALTS[i]} className="h-full w-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
