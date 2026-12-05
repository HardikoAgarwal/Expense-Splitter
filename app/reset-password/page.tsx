import type { Metadata } from "next"

import { ResetPasswordScreen } from "@/components/reset-password-screen"
import { getSessionUser } from "@/lib/queries"
import { NO_INDEX } from "@/lib/site"

export const metadata: Metadata = { title: "New password", robots: NO_INDEX }

export default async function ResetPasswordPage() {
  const user = await getSessionUser()
  return <ResetPasswordScreen signedIn={Boolean(user)} />
}