import { Mark } from "@/components/mark"

/** The shared frame for sign in, create account and reset password: a rounded green panel beside a form. */
export function AuthShell({
  panelTitle,
  panelBody,
  panelNote,
  heading,
  subheading,
  children,
}: {
  panelTitle: string
  panelBody: string
  panelNote: string
  heading: React.ReactNode
  subheading: string
  children: React.ReactNode
}) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[1.1fr_1fr]">
      <aside className="gradient-hero relative hidden flex-col justify-between overflow-hidden rounded-r-[2.75rem] p-12 lg:flex" aria-hidden>
        <div className="flex items-center gap-3">
          <Mark className="size-10" />
          <span className="text-xl font-semibold tracking-tight">Hissa</span>
        </div>
        <div className="max-w-md">
          <p className="text-[2.6rem] leading-[1.1] font-semibold tracking-tight">{panelTitle}</p>
          <p className="mt-4 text-base text-white/75">{panelBody}</p>
        </div>
        <p className="text-sm text-white/60">{panelNote}</p>
      </aside>
      <main
        id="main"
        className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:max-w-lg lg:justify-center lg:px-12"
      >
        <div className="pt-[max(1.25rem,env(safe-area-inset-top))] pb-8 lg:pt-0">
          <Mark className="size-12 lg:hidden" />
          <h1 className="mt-5 text-[2.2rem] leading-none font-semibold tracking-tight lg:mt-0">{heading}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{subheading}</p>
        </div>
        {children}
      </main>
    </div>
  )
}
