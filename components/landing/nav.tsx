"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"

import { NAV_LINKS } from "@/components/landing/content"
import { Mark } from "@/components/mark"
import { onFrame, scrollToTarget, scrollY } from "@/lib/scroll/engine"

export function LandingNav() {
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    let scrolled = false
    return onFrame(() => {
      const next = scrollY() > 24
      if (next === scrolled || !bar.current) return
      scrolled = next
      bar.current.dataset.scrolled = String(next)
    })
  }, [])

  return (
    <header
      ref={bar}
      data-scrolled="false"
      className="group/nav fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5"
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full px-3 pl-4 transition-[background-color,box-shadow,backdrop-filter] duration-500 group-data-[scrolled=true]/nav:bg-[rgba(247,244,238,0.78)] group-data-[scrolled=true]/nav:shadow-[inset_0_0_0_1px_var(--lp-line),0_20px_60px_-20px_rgba(20,50,35,0.25)] group-data-[scrolled=true]/nav:backdrop-blur-xl"
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label="Hissa home">
          <Mark className="size-8" />
          <span className="text-[1.05rem] font-semibold tracking-tight">Hissa</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => {
                  event.preventDefault()
                  scrollToTarget(link.href)
                }}
                className="rounded-full px-4 py-2 text-sm text-[var(--lp-muted)] transition-colors hover:text-[var(--lp-text)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <Link href="/login" className="lp-pill lp-pill-solid h-10 px-5 text-sm">
          Sign in
        </Link>
      </nav>
    </header>
  )
}
