"use client"

import { useEffect, useRef } from "react"

import { STAGE } from "@/components/landing/content"
import { Phone } from "@/components/landing/phone"
import { drive } from "@/lib/scroll/engine"
import { clamp, range, smoothstep } from "@/lib/scroll/math"

const SCREENS = [
  { src: "/landing/add.jpg", alt: "Hissa add-expense sheet with an amount and a category", chip: "₹3,600 · Dinner at O Pedro", chipAt: "top-[18%] -left-10" },
  { src: "/landing/group.jpg", alt: "A group with the running balance and the expenses list", chip: "÷ 2 · ₹1,800 each", chipAt: "top-[30%] -right-8" },
  { src: "/landing/balances.jpg", alt: "The balances tab showing who owes whom", chip: "Meera owes ₹22,939.50", chipAt: "top-[46%] -left-12" },
  { src: "/landing/settle.jpg", alt: "The settle-up screen with an approval waiting", chip: "Approved ✓", chipAt: "top-[22%] -right-6" },
]

/**
 * The one scroll moment: a pinned stage. Progress 0 → 1 walks four beats. Each step in the list
 * brightens and fills its own bar as you reach it, the phone swaps screens by crossfade, and a
 * floating annotation follows. Nothing here uses React state; every frame writes styles directly.
 */
export function Story() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = section.current
    if (!el) return
    const phone = el.querySelector<HTMLElement>("[data-phone]")
    const counter = el.querySelector<HTMLElement>("[data-counter]")
    const steps = [...el.querySelectorAll<HTMLElement>("[data-step]")]
    const bars = [...el.querySelectorAll<HTMLElement>("[data-bar]")]
    const shots = [...el.querySelectorAll<HTMLElement>("[data-shot]")]
    const chips = [...el.querySelectorAll<HTMLElement>("[data-chip]")]
    const count = STAGE.steps.length
    let shown = -1

    return drive(el, (p) => {
      const u = p * count
      const index = Math.min(count - 1, Math.floor(u * 0.999))
      if (index !== shown && counter) {
        shown = index
        counter.textContent = `0${index + 1} / 0${count}`
      }
      const weight = (i: number) => 1 - smoothstep(range(Math.abs(u - (i + 0.5)), 0.28, 0.75))
      steps.forEach((s, i) => {
        const w = weight(i)
        s.style.opacity = (0.32 + 0.68 * w).toFixed(3)
        s.style.transform = `translate3d(${(w * 10).toFixed(1)}px, 0, 0)`
      })
      bars.forEach((b, i) => (b.style.transform = `scaleX(${clamp(u - i).toFixed(3)})`))
      shots.forEach((sh, i) => {
        const w = weight(i)
        const d = u - (i + 0.5)
        sh.style.opacity = w.toFixed(3)
        sh.style.transform = `translate3d(${(d * 40).toFixed(1)}px, ${(-d * 70).toFixed(1)}px, 0) scale(${(0.92 + 0.08 * w).toFixed(3)}) rotateY(${(d * -14).toFixed(1)}deg)`
      })
      chips.forEach((c, i) => {
        const w = smoothstep(range(weight(i), 0.35, 0.9))
        c.style.opacity = w.toFixed(3)
        c.style.transform = `translate3d(0, ${((1 - w) * 16).toFixed(1)}px, 0) scale(${(0.94 + 0.06 * w).toFixed(3)})`
      })
      if (phone) phone.style.transform = `perspective(1400px) rotateY(${(-8 + smoothstep(p) * 16).toFixed(2)}deg) rotateX(2deg)`
    })
  }, [])

  return (
    <section ref={section} id="how" className="relative px-3 sm:px-6" style={{ height: `${STAGE.steps.length * 95 + 40}svh` }} aria-labelledby="story-title">
      <div className="sticky top-0 flex h-[100svh] items-center py-4">
        <div className="relative mx-auto flex h-[min(86svh,760px)] w-full max-w-6xl items-center overflow-hidden rounded-[2.5rem] px-6 sm:px-12" style={{ background: "radial-gradient(70% 90% at 85% 40%, #cfe8da, transparent 70%), radial-gradient(50% 60% at 0% 100%, #f3e6c6, transparent 70%), linear-gradient(180deg,#eef5ef,#f7f4ee)", boxShadow: "inset 0 0 0 1px var(--lp-line)" }}>
          <div aria-hidden className="lp-dots absolute inset-0 opacity-50 [mask-image:linear-gradient(90deg,#000,transparent_70%)]" />
          <div className="relative grid w-full items-center gap-4 lg:grid-cols-[1.05fr_auto] lg:gap-16">
            <div>
              <p className="lp-mono lp-eyebrow">{STAGE.eyebrow}</p>
              <h2 id="story-title" className="lp-display mt-3 max-w-xl text-[clamp(1.8rem,4.2vw,3.3rem)]">
                Twelve debts in. <span className="lp-serif text-[var(--lp-accent)]">Three</span> payments out.
              </h2>
              <ol className="mt-6 space-y-3.5 sm:mt-8 sm:space-y-5">
                {STAGE.steps.map((step, i) => (
                  <li key={step.n} data-step className="flex gap-4 will-change-transform" style={{ opacity: i === 0 ? 1 : 0.32 }}>
                    <span className="lp-mono mt-1 w-6 shrink-0 text-[var(--lp-accent)]">{step.n}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[1.02rem] font-semibold tracking-tight sm:text-xl">{step.title}</h3>
                      <p className="mt-1 hidden max-w-md text-sm leading-relaxed text-[var(--lp-muted)] sm:block">{step.body}</p>
                      <span className="mt-2.5 block h-[3px] max-w-md overflow-hidden rounded-full bg-[var(--lp-line-strong)] sm:mt-3">
                        <span data-bar className="block h-full origin-left rounded-full bg-[var(--lp-accent)]" style={{ transform: "scaleX(0)" }} />
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
              <p data-counter className="lp-mono mt-5 text-[var(--lp-faint)]">01 / 04</p>
            </div>

            <div className="relative mx-auto w-[34vw] max-w-[150px] sm:w-[min(40vw,250px)] sm:max-w-none lg:w-[300px]">
              <div data-phone className="relative will-change-transform">
                <Phone src={SCREENS[0].src} alt="" className="w-full opacity-0" />
                <div className="absolute inset-0">
                  {SCREENS.map((s, i) => (
                    <div key={s.src} data-shot className="absolute inset-0 will-change-transform" style={{ opacity: i === 0 ? 1 : 0 }}>
                      <Phone src={s.src} alt={s.alt} className="h-full w-full" />
                    </div>
                  ))}
                </div>
                {SCREENS.map((s) => (
                  <span key={s.chip} data-chip className={`lp-mono absolute z-10 hidden rounded-full sm:block bg-white px-3.5 py-2 text-[0.62rem] whitespace-nowrap text-[var(--lp-text)] shadow-[inset_0_0_0_1px_var(--lp-line),0_16px_34px_-12px_rgba(20,50,35,0.45)] ${s.chipAt}`} style={{ opacity: 0 }}>
                    {s.chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
