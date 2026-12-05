import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { Landing } from "@/components/landing"
import { getSessionUser } from "@/lib/queries"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
}

export default async function HomePage() {
  const user = await getSessionUser()
  if (user) redirect("/groups")
  return <Landing />
}
