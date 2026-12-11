import type { Metadata } from "next"

import { redirect } from "next/navigation"

import { SignupScreen } from "@/components/signup-screen"
import { safeNext } from "@/lib/paths"
import { getSessionUser } from "@/lib/queries"

export const metadata: Metadata = {
  title: "Create your account",
  description: "Create a free Hissa account, start a group for your flat or trip, and split expenses without the awkward maths.",
  alternates: { canonical: "/signup" },
}

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const user = await getSessionUser()
  const next = safeNext((await searchParams).next)
  if (user) redirect(next)
  return <SignupScreen next={next} />
}
