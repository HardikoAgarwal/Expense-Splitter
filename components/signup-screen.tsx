"use client"

import { useState } from "react"
import Link from "next/link"

import { Mark } from "@/components/mark"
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
    <div className="min-h-dvh lg:grid lg:grid-cols-[1.1fr_1fr]">
      <aside className="gradient-hero relative hidden flex-col justify-between overflow-hidden p-12 lg:flex" aria-hidden>
        <div className="flex items-center gap-3">
          <Mark className="size-10" />
          <span className="text-xl font-semibold tracking-tight">Hissa</span>
        </div>
        <div className="max-w-md">
          <p className="text-[2.6rem] leading-[1.1] font-semibold tracking-tight">Start a group. Split the rest.</p>
          <p className="mt-4 text-base text-white/75">
            Create your account, make a group for your flat or trip, and share one link so everyone can join.
          </p>
        </div>
        <p className="text-sm text-white/60">Free · Private to your group</p>
      </aside>
      <main
        id="main"
        className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:max-w-lg lg:justify-center lg:px-12"
      >
        <div className="pt-[max(1.25rem,env(safe-area-inset-top))] pb-4 lg:pt-0">
          <Mark className="size-12 lg:hidden" />
          <h1 className="mt-5 text-[2.2rem] leading-none font-semibold tracking-tight lg:mt-0">Create your account</h1>
          <p className="mt-3 text-sm text-muted-foreground">Free to use. It takes under a minute.</p>
        </div>
        <SignupForm onSubmit={submit} pending={pending} error={error} label="Create account" pendingLabel="Creating…" />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already on Hissa? <Link href={loginHref} className="font-medium text-foreground underline">Sign in</Link>
        </p>
      </main>
    </div>
  )
}
