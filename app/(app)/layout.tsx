import type { Metadata } from "next"

import { redirect } from "next/navigation"

import { Shell } from "@/components/shell"
import { countUnseenNotices, getSessionUser, listGroups } from "@/lib/queries"
import { NO_INDEX } from "@/lib/site"

export const metadata: Metadata = { robots: NO_INDEX }

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  // Start every read at once. The proxy already turned away signed-out visitors.
  const [user, groups, unseen] = await Promise.all([getSessionUser(), listGroups(), countUnseenNotices()])
  if (!user) redirect("/login")
  const pending = groups.reduce((sum, group) => sum + group.pendingForMe + group.disputesForMe, 0) + unseen
  return (
    <Shell user={user} groups={groups} pending={pending}>
      {children}
    </Shell>
  )
}
