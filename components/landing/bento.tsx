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
      className={`group lp-card flex flex-col transition-[box-shadow,transform] duration-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_0_0_1px_rgba(116,214,166,0.28),0_30px_70px_-30px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="relative min-h-[170px] flex-1 overflow-hidden">{children}</div>
      <div className="p-6 pt-2">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--lp-muted)]">{body}</p>
      </div>
    </article>
  )
}

/** 1 · A bill breaks into equal or exact shares. */
function SplitVisual() {
  const bars = ["group-hover:grow-[62]", "group-hover:grow-[38]", "group-hover:grow-[80]", "group-hover:grow-[52]"]
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-5 px-8">
      <div className="flex items-baseline justify-between">
        <span className="money text-4xl">₹9,200</span>
        <span className="lp-mono text-[var(--lp-faint)] transition-opacity duration-500 group-hover:opacity-0">Equal</span>
        <span className="lp-mono absolute right-8 text-[var(--lp-accent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100">Exact</span>
      </div>
      <div className="flex h-11 w-full gap-1.5">
        {bars.map((grow, i) => (
          <div
            key={i}
            className={`grow rounded-xl bg-[var(--lp-accent-deep)] transition-[flex-grow,background-color] duration-700 ${EASE} group-hover:bg-[var(--lp-accent)] ${grow}`}
          />
        ))}
      </div>
      <div className="flex gap-1.5">
        {["Aarav", "Meera", "Kabir", "Tara"].map((n, i) => (
          <span key={n} className="lp-mono flex-1 text-center text-[0.6rem] text-[var(--lp-faint)]">
            {n}
            <span className="block text-[var(--lp-text)] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              ₹{[2400, 1400, 3200, 2200][i].toLocaleString("en-IN")}
            </span>
          </span>
        ))}
      </div>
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

/** 4 · Monthly summary bars. */
function SummaryVisual() {
  const heights = [34, 52, 40, 70, 48, 88]
  return (
    <div className="absolute inset-0 flex items-end gap-3 px-8 pb-4">
      {heights.map((h, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2 pt-6">
          <div
            className={`w-full min-h-0 origin-bottom rounded-t-lg ${i === 5 ? "bg-[var(--lp-accent)]" : "bg-[var(--lp-accent-deep)]"} transition-transform duration-700 ${EASE} scale-y-[0.55] group-hover:scale-y-100`}
            style={{ height: `${h}%`, transitionDelay: `${i * 60}ms` }}
          />
          <span className="lp-mono text-[0.55rem] text-[var(--lp-faint)]">{["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}</span>
        </div>
      ))}
    </div>
  )
}

/** 5 · Invite only. */
function InviteVisual() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
      <div className="flex -space-x-3">
        {["AM", "MS", "KR", "TS"].map((n, i) => (
          <span
            key={n}
            className={`flex size-11 items-center justify-center rounded-full text-xs font-semibold ring-2 ring-[var(--lp-surface)] transition-transform duration-500 ${EASE} group-hover:translate-y-[-4px]`}
            style={{ background: ["#1f6b4a", "#2b4a6b", "#6b4a2b", "#5b2b6b"][i], transitionDelay: `${i * 50}ms` }}
          >
            {n}
          </span>
        ))}
      </div>
      <div className="lp-mono flex items-center gap-2 rounded-full px-4 py-2 text-[var(--lp-muted)] shadow-[inset_0_0_0_1px_var(--lp-line-strong)]">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" className={`origin-[16px_11px] transition-transform duration-500 ${EASE} group-hover:-translate-y-[3px] group-hover:-rotate-[18deg]`} />
        </svg>
        <span>hissa · invite only</span>
      </div>
    </div>
  )
}

/** 6 · Installable, works offline. */
function OfflineVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className={`relative flex size-24 items-center justify-center rounded-[28px] bg-[var(--lp-accent-deep)] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] transition-transform duration-700 ${EASE} group-hover:scale-110 group-hover:-rotate-3`}>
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

/** 7 · Activity, with disputes and approvals. */
function ActivityVisual() {
  const rows = [
    ["Meera added Groceries", "₹9,200"],
    ["Kabir paid you", "₹10,100"],
    ["Tara disputed Dinner", "Review"],
  ]
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 px-6">
      {rows.map(([a, b], i) => (
        <div
          key={a}
          className={`flex items-center justify-between rounded-2xl bg-white/[0.04] px-4 py-3 text-sm shadow-[inset_0_0_0_1px_var(--lp-line)] transition-transform duration-500 ${EASE} group-hover:translate-x-2`}
          style={{ transitionDelay: `${i * 70}ms` }}
        >
          <span className="flex items-center gap-2.5">
            <span className={`size-2 rounded-full ${i === 2 ? "bg-amber-400" : "bg-[var(--lp-accent)]"}`} />
            {a}
          </span>
          <span className="money text-[var(--lp-muted)]">{b}</span>
        </div>
      ))}
    </div>
  )
}

/** 8 · Paise-exact. */
function ExactVisual() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
      <p className="money text-[clamp(2.4rem,5vw,3.6rem)] leading-none">
        ₹1,000<span className="text-[var(--lp-faint)] transition-colors duration-500 group-hover:text-[var(--lp-accent)]">.00</span>
      </p>
      <p className="lp-mono text-[var(--lp-faint)]">÷ 3 = ₹333.34 · ₹333.33 · ₹333.33</p>
      <p className="lp-mono text-[var(--lp-accent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100">Adds up. Always.</p>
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

        <div className="mt-14 grid auto-rows-[minmax(270px,auto)] gap-4 md:grid-cols-6">
          <Card index={0} className="md:col-span-3" title="Split it any way" body="Equal, exact amounts, or only the people who were there. Every share tracked to the paisa.">
            <SplitVisual />
          </Card>
          <Card index={1} className="md:col-span-3" title="The fewest payments" body="Hissa nets everyone out, so a handful of transfers clears the whole group instead of everyone paying everyone.">
            <SimplifyVisual />
          </Card>
          <Card index={2} className="md:col-span-2 md:row-span-2" title="Settle up, with a nod" body="Pay over UPI, mark it paid, and the other person approves once it lands. No more 'did you get it?'">
            <SettleVisual />
          </Card>
          <Card index={3} className="md:col-span-4" title="A monthly summary that explains itself" body="Where the month went, by category, with your share and what you paid on top.">
            <SummaryVisual />
          </Card>
          <Card index={4} className="md:col-span-2" title="Private by design" body="Invite only. Nobody joins your group without a link from you.">
            <InviteVisual />
          </Card>
          <Card index={5} className="md:col-span-2" title="Lives on your home screen" body="Install it like an app. It opens fast and keeps working when the signal drops.">
            <OfflineVisual />
          </Card>
          <Card index={6} className="md:col-span-3" title="Everyone sees what changed" body="A live activity feed for new expenses, payments and disputes, so nothing happens silently.">
            <ActivityVisual />
          </Card>
          <Card index={7} className="md:col-span-3" title="Paise-exact, always" body="Money is stored as whole paise, so uneven splits never leave a stray rupee behind.">
            <ExactVisual />
          </Card>
        </div>
      </div>
    </section>
  )
}
