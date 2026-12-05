import type { Metadata } from "next"

import { WelcomeScreen } from "@/components/welcome-screen"
import { NO_INDEX } from "@/lib/site"

export const metadata: Metadata = { title: "Set your password", robots: NO_INDEX }

export default async function WelcomePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  return <WelcomeScreen token={token} />
}
