"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowDownIcon, CheckIcon } from "lucide-react"

import { HERO, READOUTS } from "@/components/landing/content"
import { onFrame, scrollToTarget, scrollY } from "@/lib/scroll/engine"
import { Phone } from "@/components/landing/phone"
import { clamp } from "@/lib/scroll/math"

/** Parallax depth of each floating card: how far it drifts against the scroll, and how far the pointer moves it. */
const DEPTHS = [0.06, 0.14, 0.24, 0.1]

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 })

  useEffect(() => {
    const el = root.current
    if (!el) return
    const layers = [...el.querySelectorAll<HTMLElement>("[data-depth]")]
    const copy = el.querySelector<HTMLElement>("[data-hero-copy]")
    const fine = matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches

    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      pointer.current.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.current.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }
    if (fine) el.addEventListener("pointermove", move)

    const stop = onFrame(() => {
      const y = scrollY()
      const vh = window.innerHeight
      if (y > vh * 1.4) return
      const p = pointer.current
      p.x += (p.tx - p.x) * 0.06
      p.y += (p.ty - p.y) * 0.06
      layers.forEach((layer, i) => {
        const depth = DEPTHS[i] ?? 0.1
        const dx = p.x * depth * 90
        const dy = p.y * depth * 60 - y * depth * 1.1
        layer.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`
      })
      if (copy) {
        const t = clamp(y / (vh * 0.9))
        copy.style.transform = `translate3d(0, ${(-t * 60).toFixed(1)}px, 0)`
        copy.style.opacity = String(1 - t * 0.9)
      }
    })
    return () => {
      stop()
      if (fine) el.removeEventListener("pointermove", move)
    }
  }, [])

  return (
    <section ref={root} className="relative isolate min-h-[100svh] overflow-hidden px-5 pt-28 pb-16 sm:px-8 lg:pt-32" aria-labelledby="hero-title">
      <div className="lp-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] -z-10 size-[620px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(31,107,74,0.75), transparent)" }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:min-h-[calc(100svh-11rem)] lg:grid-cols-[1.15fr_0.85fr]">
        <div data-hero-copy className="will-change-transform">
          <p className="lp-mono lp-eyebrow lp-fade-up" style={{ ["--d" as string]: 0 }}>
            {HERO.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="lp-display mt-6 text-[clamp(2.7rem,6.4vw,5.6rem)]"
            aria-label={HERO.lines.map((line) => line.join(" ")).join(" ")}
          >
            {HERO.lines.map((line, row) => (
              <span key={row} className="block" aria-hidden>
                {line.map((word, col) => {
                  const index = row * 3 + col
                  const serif = word === HERO.serifWord
                  return (
                    <span key={word} className="lp-word mr-[0.22em]" style={{ ["--w" as string]: index }}>
                      <span className={serif ? "lp-serif text-[var(--lp-accent)]" : undefined}>{word}</span>
                    </span>
                  )
                })}
              </span>
            ))}
          </h1>
          <p className="lp-fade-up mt-7 max-w-lg text-[1.05rem] leading-relaxed text-[var(--lp-muted)] md:text-lg" style={{ ["--d" as string]: 3 }}>
            {HERO.sub}
          </p>
          <div className="lp-fade-up mt-9 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: 4 }}>
            <Link href="/login" className="lp-pill lp-pill-solid h-13 px-8 text-[15px]">
              Sign in
            </Link>
            <a
              href="#how"
              onClick={(event) => {
                event.preventDefault()
                scrollToTarget("#how")
              }}
              className="lp-pill lp-pill-ghost h-13 px-7 text-[15px]"
            >
              See how it works
              <ArrowDownIcon className="size-4" aria-hidden />
            </a>
          </div>
          <p className="lp-fade-up mt-5 text-sm text-[var(--lp-faint)]" style={{ ["--d" as string]: 5 }}>
            {HERO.note}
          </p>
        </div>

        <HeroVisual />
      </div>

      <dl className="lp-fade-up mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--lp-line)] pt-6 sm:grid-cols-4" style={{ ["--d" as string]: 7 }}>
        {READOUTS.map((item) => (
          <div key={item.k}>
            <dt className="lp-mono text-[var(--lp-faint)]">{item.k}</dt>
            <dd className="mt-1.5 text-sm font-medium">{item.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] lg:max-w-none" aria-hidden>
      <div data-depth className="absolute inset-y-0 left-1/2 w-[58%] -translate-x-1/2 will-change-transform">
        <div className="lp-float h-full" style={{ animationDelay: "-3s" }}>
          <Phone src="/landing/group.jpg" alt="" priority className="h-full w-full" />
        </div>
      </div>

      <div data-depth className="absolute top-[44%] right-[-3%] will-change-transform sm:right-[2%]">
        <div className="lp-float lp-card flex items-center gap-3 rounded-[20px] px-4 py-3" style={{ animationDelay: "-1s" }}>
          <span className="flex size-9 items-center justify-center rounded-full bg-[var(--lp-accent)] text-[#04110a]">
            <CheckIcon className="size-5" />
          </span>
          <div>
            <p className="text-sm font-semibold">Meera paid ₹8,000</p>
            <p className="text-xs text-[var(--lp-muted)]">Approved just now</p>
          </div>
        </div>
      </div>

      <div data-depth className="absolute top-[18%] left-[-3%] will-change-transform sm:left-[0%]">
        <div className="lp-float lp-card rounded-[18px] px-4 py-2.5" style={{ animationDelay: "-5s" }}>
          <p className="lp-mono text-[var(--lp-accent)]">New expense</p>
          <p className="mt-0.5 text-sm font-medium">Wi-Fi bill · ₹1,600</p>
        </div>
      </div>

      <div data-depth className="absolute bottom-[8%] left-[2%] will-change-transform">
        <div className="lp-float lp-card rounded-[18px] px-4 py-2.5" style={{ animationDelay: "-2s" }}>
          <p className="lp-mono text-[var(--lp-faint)]">Split equally</p>
          <p className="mt-0.5 text-sm font-medium">4 people · ₹400 each</p>
        </div>
      </div>
    </div>
  )
}
