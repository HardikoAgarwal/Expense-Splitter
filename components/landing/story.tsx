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

/**
 * The scroll moment, kept quiet: a pinned stage with the phone in the middle. As progress walks four
 * beats, the screen crossfades, the step number and words on the left glide out and in, a note on the
 * right follows, and four segments along the bottom fill. Every frame writes styles directly.
 */
export function Story() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = section.current
    if (!el) return
    const phone = el.querySelector<HTMLElement>("[data-phone]")
    const copy = [...el.querySelectorAll<HTMLElement>("[data-copy]")]
    const notes = [...el.querySelectorAll<HTMLElement>("[data-note]")]
    const shots = [...el.querySelectorAll<HTMLElement>("[data-shot]")]
    const bars = [...el.querySelectorAll<HTMLElement>("[data-bar]")]
    const labels = [...el.querySelectorAll<HTMLElement>("[data-label]")]
    const count = STAGE.steps.length

    return drive(el, (p) => {
      const u = p * count
      const weight = (i: number) => 1 - smoothstep(range(Math.abs(u - (i + 0.5)), 0.26, 0.74))
      const sharp = (i: number) => 1 - smoothstep(range(Math.abs(u - (i + 0.5)), 0.2, 0.5))
      copy.forEach((c, i) => {
        const w = sharp(i)
        c.style.opacity = w.toFixed(3)
        c.style.transform = `translate3d(0, ${((i + 0.5 - u) * -44).toFixed(1)}px, 0)`
      })
      notes.forEach((n, i) => {
        const w = sharp(i)
        n.style.opacity = w.toFixed(3)
        n.style.transform = `translate3d(${((1 - w) * 24).toFixed(1)}px, 0, 0)`
      })
      shots.forEach((sh, i) => {
        const w = weight(i)
        const d = u - (i + 0.5)
        sh.style.opacity = w.toFixed(3)
        sh.style.transform = `translate3d(0, ${(-d * 46).toFixed(1)}px, 0) scale(${(0.94 + 0.06 * w).toFixed(3)})`
      })
      bars.forEach((b, i) => (b.style.transform = `scaleX(${clamp(u - i).toFixed(3)})`))
      labels.forEach((l, i) => (l.style.opacity = (0.4 + 0.6 * weight(i)).toFixed(3)))
      if (phone) phone.style.transform = `perspective(1600px) rotateY(${(-6 + smoothstep(p) * 12).toFixed(2)}deg)`
    })
  }, [])

  return (
    <section ref={section} id="how" className="relative px-5 sm:px-8" style={{ height: `${STAGE.steps.length * 95 + 40}svh` }} aria-labelledby="story-title">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-4 pt-16 pb-5 sm:gap-6">
        <div className="text-center">
          <p className="lp-mono lp-eyebrow justify-center">{STAGE.eyebrow}</p>
          <h2 id="story-title" className="lp-display mt-3 text-[clamp(1.7rem,3.8vw,3rem)]">
            Twelve debts in. <span className="lp-serif text-[var(--lp-accent)]">Three</span> payments out.
          </h2>
        </div>

        <div className="grid w-full max-w-5xl flex-1 grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
          <div className="relative order-2 h-[8.5rem] lg:order-1 lg:h-56">
            {STAGE.steps.map((step, i) => (
              <div key={step.n} data-copy className="absolute inset-0 flex flex-col justify-center text-center will-change-transform lg:items-end lg:text-right" style={{ opacity: i === 0 ? 1 : 0 }}>
                <span className="lp-serif text-[3.2rem] leading-none text-[var(--lp-accent)]/80 lg:text-[5.5rem]">{step.n}</span>
                <h3 className="mt-1 text-lg font-semibold tracking-tight sm:text-2xl">{step.title}</h3>
                <p className="mt-1.5 hidden max-w-sm text-[0.95rem] leading-relaxed text-[var(--lp-muted)] sm:block lg:ml-auto">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="order-1 mx-auto h-[min(40svh,430px)] lg:order-2 lg:h-[min(54svh,520px)]" style={{ aspectRatio: "390 / 925" }}>
            <div data-phone className="relative h-full w-full will-change-transform">
              {SCREENS.map((s, i) => (
                <div key={s.src} data-shot className="absolute inset-0 will-change-transform" style={{ opacity: i === 0 ? 1 : 0 }}>
                  <Phone src={s.src} alt={s.alt} priority={i === 0} className="h-full w-full" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative order-3 hidden h-24 lg:block">
            {STAGE.steps.map((step, i) => (
              <div key={step.n} data-note className="absolute inset-0 flex items-center will-change-transform" style={{ opacity: 0 }}>
                <span className="lp-mono flex items-center gap-3 rounded-full bg-white px-5 py-3.5 text-[0.68rem] text-[var(--lp-text)] shadow-[inset_0_0_0_1px_var(--lp-line),0_18px_40px_-16px_rgba(20,50,35,0.4)]">
                  <span className="size-2 rounded-full bg-[var(--lp-accent)]" />
                  {step.note}
                  <span className="sr-only">{LABELS[i]}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <ol className="grid w-full max-w-md grid-cols-4 gap-2 sm:max-w-xl" aria-hidden>
          {LABELS.map((label) => (
            <li key={label} data-label className="lp-mono text-center text-[0.6rem]" style={{ opacity: 0.4 }}>
              <span className="mb-2 block h-[3px] overflow-hidden rounded-full bg-[var(--lp-line-strong)]">
                <span data-bar className="block h-full origin-left rounded-full bg-[var(--lp-accent)]" style={{ transform: "scaleX(0)" }} />
              </span>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
