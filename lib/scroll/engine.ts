import Lenis from "lenis"

import { pinProgress, viewProgress } from "@/lib/scroll/math"

type Frame = (time: number) => void

const subscribers = new Set<Frame>()
let lenis: Lenis | null = null

/** Start once, on the landing page. One rAF loop runs every scroll-driven part of it. */
export function startScroll() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
  // Smoothing is the only change to how the page scrolls, and reduced motion turns it off.
  if (!reduced) lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 })

  let raf = 0
  const loop = (time: number) => {
    lenis?.raf(time)
    subscribers.forEach((fn) => fn(time))
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

export function onFrame(fn: Frame) {
  subscribers.add(fn)
  return () => {
    subscribers.delete(fn)
  }
}

/**
 * Run render(p) for one pinned section, only while it is on screen and only when its progress moved.
 * It also runs once straight away, so the section starts in the right state.
 */
export function drive(section: HTMLElement, render: (p: number, rect: DOMRect, vh: number) => void) {
  const first = pinProgress(section)
  render(first.p, first.rect, first.vh)
  let last = first.p
  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section)
    if (rect.bottom < 0 || rect.top > vh) return
    if (Math.abs(p - last) < 0.00005) return
    last = p
    render(p, rect, vh)
  })
}

/** Same as drive, for an ordinary section scrolling past: p runs 0 → 1 across the viewport. */
export function driveView(section: HTMLElement, render: (p: number, rect: DOMRect, vh: number) => void) {
  const first = viewProgress(section)
  render(first.p, first.rect, first.vh)
  let last = first.p
  return onFrame(() => {
    const { p, rect, vh } = viewProgress(section)
    if (rect.bottom < -200 || rect.top > vh + 200) return
    if (Math.abs(p - last) < 0.00005) return
    last = p
    render(p, rect, vh)
  })
}

/** In-page links go through Lenis so they glide instead of jumping. */
export function scrollToTarget(selector: string) {
  const target = document.querySelector<HTMLElement>(selector)
  if (!target) return
  if (lenis) lenis.scrollTo(target, { duration: 1.6 })
  else target.scrollIntoView()
}

/** Current scroll position. Lenis moves the real scroll, so the native value is always current. */
export function scrollY() {
  return window.scrollY
}

/** Glide to a scroll position (used to settle pinned scenes on a step). */
export function scrollToY(y: number, duration = 0.9) {
  if (lenis) lenis.scrollTo(y, { duration, easing: (t: number) => 1 - (1 - t) ** 3 })
  else window.scrollTo({ top: y, behavior: "smooth" })
}
