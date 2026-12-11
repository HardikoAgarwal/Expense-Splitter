"use client"

import { useEffect, useRef } from "react"

import { Phone } from "@/components/landing/phone"
import { driveView } from "@/lib/scroll/engine"
import { lerp } from "@/lib/scroll/math"

const SHOTS = [
  { src: "/landing/groups.jpg", label: "Your groups", alt: "The groups list with balances for each group", shift: 90 },
  { src: "/landing/summary.jpg", label: "Monthly summary", alt: "The monthly summary with spend by category", shift: -30 },
  { src: "/landing/members.jpg", label: "Group settings", alt: "Group settings with members and admin controls", shift: 130 },
  { src: "/landing/activity.jpg", label: "Activity", alt: "The activity feed of expenses and payments", shift: 10 },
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
    <section ref={root} className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36" aria-labelledby="show-title">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="lp-mono lp-eyebrow">The app</p>
          <h2 id="show-title" className="lp-display mt-4 text-[clamp(2.1rem,5vw,4rem)]">
            Calm on the surface. <span className="lp-serif text-[var(--lp-accent)]">Careful</span> underneath.
          </h2>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-[var(--lp-muted)]">
            Real screens from Hissa, as they look on your phone today.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 items-start gap-4 sm:gap-6 lg:grid-cols-4">
          {SHOTS.map((shot, i) => (
            <figure key={shot.src} data-col className="will-change-transform" style={{ marginTop: i % 2 ? 56 : 0 }}>
              <div data-reveal style={{ ["--i" as string]: i }}>
                <Phone src={shot.src} alt={shot.alt} className="w-full" />
                <figcaption className="lp-mono mt-4 text-center text-[var(--lp-faint)]">{shot.label}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
