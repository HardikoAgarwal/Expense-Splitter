import { useEffect } from "react"

/** Marks [data-reveal] elements .is-in the first time they are seen. Elements stay visible without script. */
export function useReveals() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add("lp-js")
    const mark = (el: Element) => el.classList.add("is-in")
    const all = () => document.querySelectorAll("[data-reveal]:not(.is-in)")
    if (!("IntersectionObserver" in window)) {
      all().forEach(mark)
      return () => root.classList.remove("lp-js")
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          mark(entry.target)
          io.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    )
    all().forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      root.classList.remove("lp-js")
    }
  }, [])
}
