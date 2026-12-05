import type { Metadata } from "next"

import { SignupInviteScreen } from "@/components/signup-invite-screen"
import { previewSignupLink } from "@/lib/queries"
import { NO_INDEX } from "@/lib/site"

export const metadata: Metadata = { title: "Join Hissa", robots: NO_INDEX }

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const preview = await previewSignupLink(token)
  return <SignupInviteScreen token={token} preview={preview} />
}
