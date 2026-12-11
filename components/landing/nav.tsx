"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRightIcon, MenuIcon, XIcon } from "lucide-react"

import { NAV_LINKS } from "@/components/landing/content"
import { Mark } from "@/components/mark"
import { onFrame, scrollToTarget, scrollY } from "@/lib/scroll/engine"

/** A floating capsule: wordmark, a centred segmented control that tracks the section you are in, and a green call to action. */
export function LandingNav() {
  const bar = useRef<HTMLElement>(null)
  const [active, setActive] = useState("")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let scrolled = false
    let current = ""
    return onFrame(() => {
      const next = scrollY() > 24
      if (next !== scrolled && bar.current) {
        scrolled = next
        bar.current.dataset.scrolled = String(next)
      }
      const line = window.innerHeight * 0.4
      let found = ""
      for (const link of NAV_LINKS) {
        const el = document.querySelector<HTMLElement>(link.href)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= line && rect.bottom > line) found = link.href
      }
      if (found !== current) {
        current = found
        setActive(found)
      }
    })
  }, [])

  const go = (href: string) => {
    setOpen(false)
    scrollToTarget(href)
  }

  return (
    <header ref={bar} data-scrolled="false" className="group/nav fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5">
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full bg-white/55 pr-2 pl-2.5 shadow-[inset_0_0_0_1px_rgba(20,50,35,0.08),0_12px_40px_-18px_rgba(20,50,35,0.3)] backdrop-blur-xl transition-[max-width,background-color,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[scrolled=true]/nav:max-w-4xl group-data-[scrolled=true]/nav:bg-white/80 group-data-[scrolled=true]/nav:shadow-[inset_0_0_0_1px_rgba(20,50,35,0.1),0_20px_50px_-20px_rgba(20,50,35,0.4)]"
      >
        <Link href="/" className="flex items-center gap-2.5 rounded-full py-1 pr-3" aria-label="Hissa home">
          <Mark className="size-9" />
          <span className="text-[1.05rem] font-semibold tracking-tight">Hissa</span>
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full bg-[rgba(20,50,35,0.05)] p-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  go(link.href)
                }}
                className="block rounded-full px-4 py-1.5 text-[0.82rem] whitespace-nowrap font-medium text-[var(--lp-muted)] transition-[background-color,color,box-shadow] duration-300 hover:text-[var(--lp-text)] aria-[current=true]:bg-white aria-[current=true]:text-[var(--lp-text)] aria-[current=true]:shadow-[0_4px_14px_-6px_rgba(20,50,35,0.4)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link href="/login" className="hidden h-10 items-center px-3 text-sm font-medium text-[var(--lp-text)] hover:text-[var(--lp-accent)] lg:inline-flex">
            Sign in
          </Link>
          <Link href="/signup" className="group/cta lp-pill h-10 bg-[var(--lp-accent)] pr-2 pl-5 text-sm text-white shadow-[0_8px_20px_-8px_rgba(31,107,74,0.7)] hover:bg-[#185a3d]">
            Get started
            <span className="flex size-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover/cta:translate-x-0.5">
              <ArrowRightIcon className="size-3.5" aria-hidden />
            </span>
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full bg-[rgba(20,50,35,0.06)] md:hidden"
          >
            {open ? <XIcon className="size-4" /> : <MenuIcon className="size-4" />}
          </button>
        </div>

        {open ? (
          <ul className="absolute top-[calc(100%+0.5rem)] right-0 left-0 rounded-3xl bg-white/95 p-2 shadow-[inset_0_0_0_1px_rgba(20,50,35,0.08),0_30px_60px_-20px_rgba(20,50,35,0.4)] backdrop-blur-xl md:hidden">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault()
                    go(link.href)
                  }}
                  className="block rounded-2xl px-4 py-3.5 text-base font-medium hover:bg-[rgba(20,50,35,0.05)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/login" className="block rounded-2xl px-4 py-3.5 text-base font-medium hover:bg-[rgba(20,50,35,0.05)]">
                Sign in
              </Link>
            </li>
          </ul>
        ) : null}
      </nav>
    </header>
  )
}
