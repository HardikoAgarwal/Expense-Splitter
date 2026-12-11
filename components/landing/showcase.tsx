"use client"

import { useEffect, useRef } from "react"

import { Phone } from "@/components/landing/phone"
import { driveView } from "@/lib/scroll/engine"
import { lerp } from "@/lib/scroll/math"

const SHOTS = [
  { src: "/landing/groups.jpg", label: "Your groups", note: "Every balance at a glance", alt: "The groups list with balances for each group", shift: 90 },
  { src: "/landing/summary.jpg", label: "Monthly summary", note: "Where the month went", alt: "The monthly summary with spend by category", shift: -30 },
  { src: "/landing/members.jpg", label: "Group settings", note: "Admins stay in control", alt: "Group settings with members and admin controls", shift: 130 },
  { src: "/landing/activity.jpg", label: "Activity", note: "Nothing happens silently", alt: "The activity feed of expenses and payments", shift: 10 },
]

/** The real app, four screens drifting at different speeds as the section crosses the viewport. */
export function Showcase() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const cols = [...el.querySelectorAll<HTMLElement>("[data-col]")]
    return driveView(el, (p) => {
      cols.forEach((col, i) => {
        const shift = SHOTS[i].shift
        col.style.transform = `translate3d(0, ${lerp(shift, -shift, p).toFixed(1)}px, 0)`
      })
    })
  }, [])

  return (
    <section ref={root} className="relative px-3 py-10 sm:px-6" aria-labelledby="show-title">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-5 py-24 sm:px-10 sm:py-32" style={{ background: "radial-gradient(60% 50% at 50% 0%, #d3e9dd, transparent 70%), radial-gradient(40% 40% at 100% 100%, #f3e3bd, transparent 70%), radial-gradient(40% 40% at 0% 100%, #f2d9cc, transparent 70%), linear-gradient(180deg,#f1f6f1,#f7f4ee)", boxShadow: "inset 0 0 0 1px var(--lp-line)" }}>
        <p aria-hidden className="lp-serif pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 text-[clamp(8rem,26vw,22rem)] leading-none whitespace-nowrap text-[var(--lp-accent)]/[0.06] select-none">Hissa</p>
        <div className="relative">
          <div data-reveal className="mx-auto max-w-2xl text-center">
            <p className="lp-mono lp-eyebrow justify-center">The app</p>
            <h2 id="show-title" className="lp-display mt-4 text-[clamp(2.1rem,5vw,4rem)]">
              Calm on the surface. <span className="lp-serif text-[var(--lp-accent)]">Careful</span> underneath.
            </h2>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-[var(--lp-muted)]">Real screens from Hissa, as they look on your phone today.</p>
          </div>

          <div className="mt-16 grid grid-cols-2 items-start gap-4 sm:gap-6 lg:grid-cols-4">
            {SHOTS.map((shot, i) => (
              <figure key={shot.src} data-col className="will-change-transform" style={{ marginTop: i % 2 ? 56 : 0 }}>
                <div data-reveal style={{ ["--i" as string]: i }}>
                  <Phone src={shot.src} alt={shot.alt} className="w-full" />
                  <figcaption className="mt-5 text-center">
                    <span className="block text-sm font-semibold tracking-tight">{shot.label}</span>
                    <span className="mt-0.5 block text-xs text-[var(--lp-muted)]">{shot.note}</span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
