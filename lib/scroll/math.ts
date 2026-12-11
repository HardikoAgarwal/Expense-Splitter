export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** Where v sits between a and b, clamped to 0–1. The unit every beat is written in. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a))
export const smoothstep = (t: number) => t * t * (3 - 2 * t)
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

/** Progress through a tall section whose child is position: sticky (0 at its top, 1 as it unpins). */
export function pinProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight
  return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect, vh }
}

/** Progress of an ordinary section crossing the viewport: 0 as it enters, 1 as it leaves. */
export function viewProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight
  return { p: clamp((vh - rect.top) / (vh + rect.height)), rect, vh }
}
