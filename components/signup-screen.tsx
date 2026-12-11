"use client"

import { useState } from "react"
import Link from "next/link"

import { AuthShell } from "@/components/auth-shell"
import { SignupForm, type SignupValues } from "@/components/signup-form"
import { signUpAction } from "@/lib/actions"
import { useAction } from "@/lib/use-action"

export function SignupScreen({ next }: { next: string }) {
  const [error, setError] = useState<string | null>(null)
  const { pending, run } = useAction()
  const loginHref = next === "/groups" ? "/login" : `/login?next=${encodeURIComponent(next)}`

  function submit(values: SignupValues) {
    setError(null)
    run(() => signUpAction(values), {
      navigate: next,
      replace: true,
      success: (user) => `Welcome, ${user.displayName.split(" ")[0]}`,
      onError: setError,
      toastError: false,
    })
  }

  return (
    <AuthShell
      panelTitle="Start a group. Split the rest."
      panelBody="Create your account, make a group for your flat or trip, and share one link so everyone can join."
      panelNote="Free · Private to your group"
      heading="Create your account"
      subheading="Free to use. It takes under a minute."
    >
      <SignupForm onSubmit={submit} pending={pending} error={error} label="Create account" pendingLabel="Creating…" />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already on Hissa? <Link href={loginHref} className="font-medium text-foreground underline">Sign in</Link>
      </p>
    </AuthShell>
  )
}
