import type { ReactNode } from "react"

import { BENTO } from "@/components/landing/content"
import { Phone } from "@/components/landing/phone"

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]"

function Card({
  title,
  body,
  className = "",
  index,
  children,
}: {
  title: string
  body: string
  className?: string
  index: number
  children: ReactNode
}) {
  return (
    <article
      data-reveal
      style={{ ["--i" as string]: index % 3 }}
      className={`group lp-card flex flex-col transition-[box-shadow,transform] duration-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(31,107,74,0.35),0_30px_70px_-30px_rgba(20,50,35,0.4)] ${className}`}
    >
      <div className="relative min-h-[240px] flex-1 overflow-hidden">{children}</div>
      <div className="p-6 pt-2">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--lp-muted)]">{body}</p>
      </div>
    </article>
  )
}

/** A real screenshot, cropped so only the top of the phone shows; it rises on hover. */
function Peek({ shots }: { shots: { src: string; alt: string; chip?: string }[] }) {
  const n = shots.length
  return (
    <div className="absolute inset-0 flex items-start justify-center gap-4 px-6 pt-8">
      {shots.map((shot, i) => (
        <div
          key={shot.src}
          className={`relative w-[min(58%,230px)] translate-y-2 transition-transform duration-700 ${EASE} group-hover:-translate-y-2 ${n > 1 ? (i === 0 ? "-rotate-3 group-hover:-rotate-6" : "rotate-3 group-hover:rotate-6") : "group-hover:scale-[1.03]"}`}
        >
          <Phone src={shot.src} alt={shot.alt} className="w-full" />
          {shot.chip ? (
            <span className="lp-mono absolute top-10 -right-3 rounded-full bg-[var(--lp-accent)] px-3 py-1.5 text-[0.6rem] text-white shadow-lg transition-transform duration-500 group-hover:-translate-y-1.5">{shot.chip}</span>
          ) : null}
        </div>
      ))}
    </div>
  )
}

/** 2 · A tangle of debts collapses to the fewest transfers. */
function SimplifyVisual() {
  const nodes = [
    [60, 50],
    [220, 40],
    [50, 140],
    [230, 150],
  ]
  const tangle = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
  ]
  const clean = [
    [0, 3],
    [2, 1],
  ]
  return (
    <svg viewBox="0 0 280 190" className="absolute inset-0 h-full w-full" aria-hidden>
      {tangle.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="var(--lp-line-strong)"
          strokeWidth="1.5"
          className={`transition-opacity duration-700 group-hover:opacity-0`}
        />
      ))}
      {clean.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          pathLength={1}
          stroke="var(--lp-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="1"
          className={`[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-1000 ${EASE} group-hover:[stroke-dashoffset:0]`}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="18" fill="var(--lp-surface)" stroke="var(--lp-line-strong)" strokeWidth="1.5" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="var(--lp-text)" fontWeight="600">
            {["A", "M", "K", "T"][i]}
          </text>
        </g>
      ))}
    </svg>
  )
}

/** 3 · Real screenshot: settle up. */
function SettleVisual() {
  return (
    <div className="absolute inset-x-0 top-6 flex justify-center">
      <div className={`w-[62%] max-w-[240px] translate-y-6 transition-transform duration-700 ${EASE} group-hover:translate-y-0 group-hover:-rotate-2`}>
        <Phone src="/landing/settle.jpg" alt="The settle-up screen with a payment waiting for approval" className="w-full" />
      </div>
    </div>
  )
}

/** 6 · Installable, works offline. */
function OfflineVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className={`relative flex size-24 items-center justify-center rounded-[28px] bg-[var(--lp-accent)] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] transition-transform duration-700 ${EASE} group-hover:scale-110 group-hover:-rotate-3`}>
        <svg viewBox="0 0 32 32" className="size-14" aria-hidden>
          <path d="M8 16.5h16" stroke="#F7F4EE" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12.5" cy="16.5" r="4.2" fill="none" stroke="#F7F4EE" strokeWidth="1.8" />
          <circle cx="19.5" cy="16.5" r="4.2" fill="none" stroke="#F7F4EE" strokeWidth="1.8" />
        </svg>
        <span className="lp-mono absolute -right-9 -bottom-2 rounded-full bg-[var(--lp-surface-2)] px-2.5 py-1 text-[0.55rem] text-[var(--lp-accent)] shadow-[inset_0_0_0_1px_var(--lp-line-strong)]">Offline ok</span>
      </div>
    </div>
  )
}

export function Bento() {
  return (
    <section id="features" className="relative px-5 py-28 sm:px-8 sm:py-36" aria-labelledby="bento-title">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="max-w-2xl">
          <p className="lp-mono lp-eyebrow">{BENTO.eyebrow}</p>
          <h2 id="bento-title" className="lp-display mt-4 text-[clamp(2.1rem,5vw,4rem)]">
            Everything a shared home needs, and <span className="lp-serif text-[var(--lp-accent)]">nothing</span> it doesn&apos;t.
          </h2>
          <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-[var(--lp-muted)]">{BENTO.sub}</p>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(380px,auto)] gap-4 md:grid-cols-6">
          <Card index={0} className="md:col-span-3" title="Split it any way" body="Equal, exact amounts, or only the people who were there. Every share tracked to the paisa.">
            <Peek shots={[{ src: "/landing/add.jpg", alt: "Add expense sheet with a category and equal split", chip: "÷ 4 equally" }]} />
          </Card>
          <Card index={1} className="md:col-span-3" title="The fewest payments" body="Hissa nets everyone out, so a handful of transfers clears the whole group instead of everyone paying everyone.">
            <SimplifyVisual />
          </Card>
          <Card index={2} className="md:col-span-2 md:row-span-2" title="Settle up, with a nod" body="Pay over UPI, mark it paid, and the other person approves once it lands. No more 'did you get it?'">
            <SettleVisual />
          </Card>
          <Card index={3} className="md:col-span-4" title="A monthly summary that explains itself" body="Where the month went, by category, with your share and what you paid on top.">
            <Peek shots={[{ src: "/landing/summary.jpg", alt: "Monthly summary with spend by category" }, { src: "/landing/groups.jpg", alt: "Groups list with balances" }]} />
          </Card>
          <Card index={4} className="md:col-span-2" title="Private by design" body="Invite only. Nobody joins your group without a link from you.">
            <Peek shots={[{ src: "/landing/members.jpg", alt: "Group settings with members and admin controls", chip: "Invite only" }]} />
          </Card>
          <Card index={5} className="md:col-span-2" title="Lives on your home screen" body="Install it like an app. It opens fast and keeps working when the signal drops.">
            <OfflineVisual />
          </Card>
          <Card index={6} className="md:col-span-3" title="Everyone sees what changed" body="A live activity feed for new expenses, payments and disputes, so nothing happens silently.">
            <Peek shots={[{ src: "/landing/activity.jpg", alt: "Activity feed of expenses and payments" }]} />
          </Card>
          <Card index={7} className="md:col-span-3" title="Paise-exact, always" body="Money is stored as whole paise, so uneven splits never leave a stray rupee behind.">
            <Peek shots={[{ src: "/landing/expense.jpg", alt: "An expense with each person's exact share", chip: "Paise-exact" }]} />
          </Card>
        </div>
      </div>
    </section>
  )
}
