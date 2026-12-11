"use client"

import { useEffect } from "react"

import { useReveals } from "@/components/landing/use-reveals"
import { startScroll } from "@/lib/scroll/engine"

/** Mounted once: starts the single scroll loop and the reveal observer. */
export function LandingEffects() {
  useReveals()
  useEffect(() => startScroll(), [])
  return null
}
