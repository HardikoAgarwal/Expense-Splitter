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
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="lp-spot absolute -top-32 -right-24 size-[640px] rounded-full opacity-80 blur-[90px]" style={{ background: "radial-gradient(closest-side, rgba(31,107,74,0.5), transparent)" }} />
        <span className="lp-spot absolute top-[38%] -left-40 size-[520px] rounded-full opacity-90 blur-[90px]" style={{ ["--delay" as string]: "-5s", background: "radial-gradient(closest-side, rgba(243,214,150,0.75), transparent)" }} />
        <span className="lp-spot absolute -bottom-40 left-[30%] size-[560px] rounded-full opacity-80 blur-[100px]" style={{ ["--delay" as string]: "-9s", background: "radial-gradient(closest-side, rgba(242,190,170,0.6), transparent)" }} />
        <span className="lp-spot absolute top-[8%] left-[34%] size-[360px] rounded-full opacity-70 blur-[80px]" style={{ ["--delay" as string]: "-3s", background: "radial-gradient(closest-side, rgba(150,200,225,0.55), transparent)" }} />
      </div>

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
            <Link href="/signup" className="lp-pill lp-pill-solid h-13 px-8 text-[15px]">
              Get started free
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
          <div className="lp-fade-up mt-7 flex items-center gap-3" style={{ ["--d" as string]: 5 }}>
            <div className="flex -space-x-2">
              {["#1f6b4a", "#2b4a6b", "#8a5a2b", "#6b2b4a"].map((bg, i) => (
                <span key={i} style={{ background: bg }} className="flex size-8 items-center justify-center rounded-full text-[0.65rem] font-semibold text-white ring-2 ring-[var(--lp-bg)]">{"AMKT"[i]}</span>
              ))}
            </div>
            <p className="text-sm text-[var(--lp-muted)]">{HERO.note}</p>
          </div>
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
  const live = "lp-loop absolute z-10 flex items-center gap-3 rounded-[20px] bg-white px-4 py-3 shadow-[inset_0_0_0_1px_var(--lp-line),0_22px_44px_-18px_rgba(20,50,35,0.5)]"
  return (
    <div className="relative mx-auto aspect-[4/4.7] w-full max-w-[460px] lg:max-w-none" aria-hidden>
      <div className="absolute inset-[6%] rounded-full opacity-80 blur-3xl" style={{ background: "radial-gradient(closest-side, rgba(31,107,74,0.28), transparent), radial-gradient(40% 40% at 85% 85%, rgba(243,227,189,0.9), transparent)" }} />

      <div data-depth className="absolute top-[10%] left-[2%] w-[50%] will-change-transform">
        <div className="lp-float" style={{ animationDelay: "-4s" }}>
          <Phone src="/landing/balances.jpg" alt="" className="w-full -rotate-6 opacity-95" />
        </div>
      </div>
      <div data-depth className="absolute top-0 right-[2%] w-[56%] will-change-transform">
        <div className="lp-float" style={{ animationDelay: "-1s" }}>
          <Phone src="/landing/group.jpg" alt="" priority className="w-full rotate-3" />
        </div>
      </div>

      <div data-depth className="absolute top-[52%] right-[-4%] will-change-transform sm:right-[0%]">
        <div style={{ ["--delay" as string]: "0s" }} className={`${live} top-0 right-0`}>
          <span className="flex size-9 items-center justify-center rounded-full bg-[var(--lp-accent)] text-white"><CheckIcon className="size-5" /></span>
          <div className="whitespace-nowrap">
            <p className="text-sm font-semibold">Meera paid ₹8,000</p>
            <p className="text-xs text-[var(--lp-muted)]">Approved just now</p>
          </div>
        </div>
        <div style={{ ["--delay" as string]: "4.5s" }} className={`${live} top-0 right-0`}>
          <span className="flex size-9 items-center justify-center rounded-full bg-[var(--lp-accent)] text-white"><CheckIcon className="size-5" /></span>
          <div className="whitespace-nowrap">
            <p className="text-sm font-semibold">Kabir paid ₹4,200</p>
            <p className="text-xs text-[var(--lp-muted)]">Approved just now</p>
          </div>
        </div>
        <div className="invisible flex items-center gap-3 px-4 py-3"><span className="size-9" /><div className="whitespace-nowrap text-sm">Meera paid ₹8,000<br />x</div></div>
      </div>

      <div data-depth className="absolute bottom-[10%] left-[-2%] will-change-transform">
        <div className="lp-bob rounded-[18px] bg-white px-4 py-3 shadow-[inset_0_0_0_1px_var(--lp-line),0_22px_44px_-18px_rgba(20,50,35,0.5)]">
          <p className="lp-mono text-[var(--lp-accent)]">Split equally</p>
          <p className="mt-0.5 text-sm font-semibold">4 people · <span className="money">₹400</span> each</p>
        </div>
      </div>
    </div>
  )
}
