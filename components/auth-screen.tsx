"use client";

import { useState } from "react";
import Link from "next/link";

import { AuthShell } from "@/components/auth-shell";
import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signInAction } from "@/lib/actions";
import { DEMO_ACCOUNTS } from "@/lib/env";
import { useAction } from "@/lib/use-action";
import { cn } from "@/lib/utils";

export function AuthScreen({ next, demo }: { next: string; demo: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { pending, run } = useAction();

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    // The button keeps spinning until the dashboard has rendered; the greeting comes after.
    run(() => signInAction(email, password), {
      navigate: next,
      replace: true,
      success: (user) => `Welcome back, ${user.displayName.split(" ")[0]}`,
      onError: setError,
      toastError: false,
    });
  }

  return (
    <AuthShell
      panelTitle="Split rent, groceries and everything in between."
      panelBody="One shared ledger for your flat. Everyone sees who paid, who owes, and settles up without the awkward maths."
      panelNote="Free · Private to your group"
      heading={
        <>
          <span className="lg:hidden">Hissa</span>
          <span className="hidden lg:inline">Welcome back</span>
        </>
      }
      subheading="Sign in to pick up where your group left off."
    >
      <form onSubmit={submit} className="space-y-5">
        <label htmlFor="login-email" className="sr-only">
          Email
        </label>
        <Input
          id="login-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          autoComplete="email"
          className="h-12 rounded-[12px] px-3.5 text-base"
        />
        <label htmlFor="login-password" className="sr-only">
          Password
        </label>
        <Input
          id="login-password"
          type="password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          autoComplete="current-password"
          className="h-12 rounded-[12px] px-3.5 text-base"
        />
        <div className="-mt-2 flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-primary"
          >
            Forgot password?
          </Link>
        </div>
        {error ? (
          <Notice tone="negative" title="Could not sign in">
            {error}
          </Notice>
        ) : null}
        <Button type="submit" size="xl" className="w-full" pending={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
      <div className="mt-8 space-y-5">
        <div
          className="flex items-center gap-3 text-xs text-muted-foreground"
          aria-hidden
        >
          <span className="h-px flex-1 bg-border" />
          New to Hissa?
          <span className="h-px flex-1 bg-border" />
        </div>
        <Link
          href={
            next === "/groups"
              ? "/signup"
              : `/signup?next=${encodeURIComponent(next)}`
          }
          className="inline-flex h-12 w-full items-center justify-center rounded-[12px] border border-border bg-card text-[15px] font-semibold text-foreground transition-colors hover:bg-accent"
        >
          Create an account
        </Link>
      </div>

      {demo ? (
        <div className="mt-auto space-y-3 lg:mt-10">
          <Notice title="Demo flat">
            Aarav is the admin. Password demo1234.
          </Notice>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.email}
                type="button"
                onClick={() => {
                  setEmail(account.email);
                  setPassword(account.password);
                }}
                className={cn(
                  "rounded-[12px] border px-3 py-2.5 text-left text-sm font-medium",
                  email === account.email
                    ? "border-primary bg-accent"
                    : "border-border",
                )}
              >
                {account.name.split(" ")[0]}
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                  {account.email}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </AuthShell>
  );
}
