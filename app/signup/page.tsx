import type { Metadata } from "next"

import { redirect } from "next/navigation"

import { SignupScreen } from "@/components/signup-screen"
import { safeNext } from "@/lib/paths"
import { getSessionUser } from "@/lib/queries"
import { socialMeta } from "@/lib/site"

const SIGNUP_TITLE = "Create your free account · Hissa"
const SIGNUP_DESCRIPTION = "Create a free Hissa account, start a group for your flat or trip, and split expenses without the awkward maths."

export const metadata: Metadata = {
  title: { absolute: SIGNUP_TITLE },
  description: SIGNUP_DESCRIPTION,
  alternates: { canonical: "/signup" },
  ...socialMeta({ title: SIGNUP_TITLE, description: SIGNUP_DESCRIPTION, path: "/signup" }),
}

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const user = await getSessionUser()
  const next = safeNext((await searchParams).next)
  if (user) redirect(next)
  return <SignupScreen next={next} />
}
