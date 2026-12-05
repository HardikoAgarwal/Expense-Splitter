import type { Metadata } from "next"

import { ForgotPasswordScreen } from "@/components/forgot-password-screen"
import { isDemoMode } from "@/lib/env"
import { NO_INDEX } from "@/lib/site"

export const metadata: Metadata = { title: "Forgot password", robots: NO_INDEX }

export default function ForgotPasswordPage() {
  return <ForgotPasswordScreen demo={isDemoMode()} />
}
