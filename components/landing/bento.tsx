import type { ReactNode } from "react"
import { BellIcon, CheckIcon, LockIcon, WifiOffIcon } from "lucide-react"

import { BENTO } from "@/components/landing/content"
import { Phone } from "@/components/landing/phone"

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]"

function Card({
  title,
  body,
  tint,
  className = "",
  index,
  children,
}: {
  title: string
  body: string
  tint: string
  className?: string
  index: number
  children: ReactNode
}) {
  return (
    <article
      data-reveal
      style={{ ["--i" as string]: index % 3 }}
      className={`group lp-card flex flex-col transition-[box-shadow] duration-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(31,107,74,0.35),0_30px_70px_-30px_rgba(20,50,35,0.4)] ${className}`}
    >
      <div className="relative min-h-[300px] flex-1 overflow-hidden">
        <div aria-hidden className="absolute inset-0" style={{ background: tint }} />
        <div aria-hidden className="lp-dots absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,#000,transparent_80%)]" />
        {children}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--lp-surface)] to-transparent" />
      </div>
      <div className="relative p-6 pt-3">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--lp-muted)]">{body}</p>
      </div>
    </article>
  )
}

/** A floating label. `live` makes it appear and leave on a loop, offset by `delay`. */
function Chip({ children, className = "", live = false, delay = 0, tone = "white" }: { children: ReactNode; className?: string; live?: boolean; delay?: number; tone?: "white" | "green" }) {
  return (
    <span
      style={live ? { ["--delay" as string]: `${delay}s` } : undefined}
      className={`absolute z-10 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold shadow-[0_14px_30px_-12px_rgba(20,50,35,0.45)] ${tone === "green" ? "bg-[var(--lp-accent)] text-white" : "bg-white text-[var(--lp-text)] shadow-[inset_0_0_0_1px_var(--lp-line),0_14px_30px_-12px_rgba(20,50,35,0.4)]"} ${live ? "lp-loop" : "lp-bob"} ${className}`}
    >
      {children}
    </span>
  )
}

function PhoneStage({ shots, align = "center" }: { shots: { src: string; alt: string }[]; align?: "center" | "right" | "left" }) {
  const two = shots.length > 1
  return (
    <div className={`absolute inset-x-0 top-9 flex gap-3 px-6 ${two ? "justify-center" : align === "right" ? "justify-end pr-10" : align === "left" ? "justify-start pl-10" : "justify-center"}`}>
      {shots.map((shot, i) => (
        <div
          key={shot.src}
          className={`w-[min(60%,250px)] transition-transform duration-700 ${EASE} group-hover:-translate-y-3 ${two ? (i === 0 ? "-rotate-3 group-hover:-rotate-[5deg]" : "mt-8 rotate-3 group-hover:rotate-[5deg]") : ""}`}
        >
          <Phone src={shot.src} alt={shot.alt} className="w-full" />
        </div>
      ))}
    </div>
  )
}

function SplitCard() {
  return (
    <>
      <PhoneStage align="right" shots={[{ src: "/landing/add.jpg", alt: "Add expense sheet with a category and equal split" }]} />
      <Chip className="top-12 left-5" tone="green">₹3,600 ÷ 4</Chip>
      <div className="absolute top-28 left-5 z-10 flex flex-col gap-2">
        {[["Aarav", "₹900"], ["Meera", "₹900"], ["Kabir", "₹900"]].map(([n, a], i) => (
          <span key={n} style={{ ["--delay" as string]: `${i * 0.6}s` }} className="lp-loop flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-1.5 text-xs font-medium shadow-[inset_0_0_0_1px_var(--lp-line),0_10px_24px_-12px_rgba(20,50,35,0.35)]">
            <span className="flex size-6 items-center justify-center rounded-full bg-[var(--lp-accent)] text-[0.55rem] text-white">{n[0]}</span>
            {n} <span className="money">{a}</span>
          </span>
        ))}
      </div>
    </>
  )
}

function SimplifyCard() {
  const nodes: [number, number][] = [[70, 70], [330, 55], [60, 215], [345, 225]]
  const tangle = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]
  const clean = [[0, 3], [2, 1]]
  return (
    <>
      <svg viewBox="0 0 400 290" className="absolute inset-x-0 top-4 h-[88%] w-full" aria-hidden>
        {tangle.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="rgba(20,50,35,0.22)" strokeWidth="2" className="lp-tangle" />
        ))}
        {clean.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} pathLength={1} stroke="var(--lp-accent)" strokeWidth="4" strokeLinecap="round" className="lp-clean" style={{ ["--delay" as string]: `${i * 0.35}s` }} />
        ))}
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="26" fill="#fff" stroke="rgba(20,50,35,0.18)" strokeWidth="2" />
            <text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#14201a">{["A", "M", "K", "T"][i]}</text>
          </g>
        ))}
      </svg>
      <Chip className="top-5 right-5" tone="green">12 payments → 2</Chip>
      <Chip className="bottom-6 left-6" live delay={2}><CheckIcon className="size-3.5 text-[var(--lp-accent)]" /> Fewest possible</Chip>
    </>
  )
}

function SettleCard() {
  return (
    <>
      <PhoneStage shots={[{ src: "/landing/settle.jpg", alt: "The settle-up screen with a payment waiting for approval" }]} />
      <Chip className="top-14 -left-1 sm:left-3" live delay={0.5}><span className="flex size-6 items-center justify-center rounded-full bg-[var(--lp-accent)] text-white"><CheckIcon className="size-3.5" /></span> Approved</Chip>
      <span aria-hidden className="lp-ripple absolute top-[42%] left-[18%] size-10 rounded-full bg-[var(--lp-accent)]/30" />
    </>
  )
}

function SummaryCard() {
  const heights = [34, 52, 40, 70, 48, 88]
  return (
    <>
      <PhoneStage shots={[{ src: "/landing/summary.jpg", alt: "Monthly summary with spend by category" }, { src: "/landing/groups.jpg", alt: "Groups list with balances" }]} />
      <div className="absolute top-6 left-6 z-10 flex h-24 items-end gap-1.5 rounded-2xl bg-white px-4 pt-3 pb-3 shadow-[inset_0_0_0_1px_var(--lp-line),0_16px_34px_-14px_rgba(20,50,35,0.4)]">
        {heights.map((h, i) => (
          <span key={i} style={{ height: `${h}%`, ["--delay" as string]: `${i * 0.25}s` }} className={`lp-grow w-2.5 rounded-t-sm ${i === 5 ? "bg-[var(--lp-accent)]" : "bg-[var(--lp-accent-deep)]"}`} />
        ))}
      </div>
      <Chip className="top-8 right-6" tone="green">₹38,400 this month</Chip>
    </>
  )
}

function PrivateCard() {
  return (
    <>
      <PhoneStage shots={[{ src: "/landing/members.jpg", alt: "Group settings with members and admin controls" }]} />
      <Chip className="top-10 left-4" tone="green"><LockIcon className="size-3.5" /> Invite only</Chip>
      <div className="absolute top-24 left-4 z-10 flex -space-x-2">
        {["AM", "MS", "KR"].map((n, i) => (
          <span key={n} style={{ ["--delay" as string]: `${i * 0.5}s` }} className="lp-loop flex size-9 items-center justify-center rounded-full text-[0.65rem] font-semibold text-white ring-2 ring-white" >
            <span className="flex size-full items-center justify-center rounded-full" style={{ background: ["#1f6b4a", "#2b4a6b", "#8a5a2b"][i] }}>{n}</span>
          </span>
        ))}
      </div>
    </>
  )
}

function OfflineCard() {
  const apps = ["#e8d9b8", "#cfe0ea", "#e6cfd2", "#d7e6cf", "#1f6b4a", "#e2dcf0", "#f1d8bf", "#cfe6e2"]
  return (
    <>
      <div className="absolute inset-x-0 top-8 mx-auto grid w-[min(70%,260px)] grid-cols-4 gap-4">
        {apps.map((bg, i) => (
          <span key={i} className={`relative aspect-square rounded-[22%] ${i === 4 ? "shadow-[0_18px_34px_-10px_rgba(31,107,74,0.6)]" : "opacity-80"}`} style={{ background: bg }}>
            {i === 4 ? (
              <>
                <span className="lp-ripple absolute inset-0 rounded-[22%] bg-[var(--lp-accent)]/40" />
                <svg viewBox="0 0 32 32" className="relative size-full p-[18%]" aria-hidden>
                  <path d="M8 16.5h16" stroke="#F7F4EE" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="12.5" cy="16.5" r="4.2" fill="none" stroke="#F7F4EE" strokeWidth="1.8" />
                  <circle cx="19.5" cy="16.5" r="4.2" fill="none" stroke="#F7F4EE" strokeWidth="1.8" />
                </svg>
              </>
            ) : null}
          </span>
        ))}
      </div>
      <Chip className="bottom-24 left-6" live delay={0}><WifiOffIcon className="size-3.5" /> No signal</Chip>
      <Chip className="top-[58%] right-6" live delay={1.2} tone="green"><CheckIcon className="size-3.5" /> Still works</Chip>
    </>
  )
}

function ActivityCard() {
  const rows = ["Meera added Groceries · ₹9,200", "Kabir paid you ₹10,100", "Tara raised a question"]
  return (
    <>
      <PhoneStage align="left" shots={[{ src: "/landing/activity.jpg", alt: "Activity feed of expenses and payments" }]} />
      <div className="absolute top-10 right-4 z-10 flex w-[48%] flex-col gap-2.5">
        {rows.map((text, i) => (
          <span key={text} style={{ ["--delay" as string]: `${i * 1.1}s` }} className="lp-loop flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-[0.7rem] leading-tight font-medium shadow-[inset_0_0_0_1px_var(--lp-line),0_14px_30px_-14px_rgba(20,50,35,0.4)]">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--lp-accent)]/12 text-[var(--lp-accent)]"><BellIcon className="size-3.5" /></span>
            {text}
          </span>
        ))}
      </div>
    </>
  )
}

function ExactCard() {
  return (
    <>
      <PhoneStage align="right" shots={[{ src: "/landing/expense.jpg", alt: "An expense with each person's exact share" }]} />
      <div className="absolute top-10 left-6 z-10 rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1px_var(--lp-line),0_16px_34px_-14px_rgba(20,50,35,0.4)]">
        <p className="lp-mono text-[0.55rem] text-[var(--lp-faint)]">₹1,000 ÷ 3</p>
        {["333.34", "333.33", "333.33"].map((v, i) => (
          <p key={i} className="money lp-row-hl -mx-2 mt-1 rounded-lg px-2 py-0.5 text-lg" style={{ ["--delay" as string]: `${i * 0.7}s` }}>₹{v}</p>
        ))}
        <p className="lp-mono mt-2 border-t border-[var(--lp-line)] pt-2 text-[0.55rem] text-[var(--lp-accent)]">= ₹1,000.00</p>
      </div>
    </>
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

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <Card index={0} className="md:col-span-3" tint="radial-gradient(90% 80% at 85% 10%, #cfeadb, transparent 70%), linear-gradient(180deg,#eef7f1,#f8fbf9)" title="Split it any way" body="Equal, exact amounts, or only the people who were there. Every share tracked to the paisa.">
            <SplitCard />
          </Card>
          <Card index={1} className="md:col-span-3" tint="radial-gradient(90% 80% at 15% 10%, #f3e3bd, transparent 70%), linear-gradient(180deg,#faf3e2,#fdfaf2)" title="The fewest payments" body="Hissa nets everyone out, so a handful of transfers clears the whole group instead of everyone paying everyone.">
            <SimplifyCard />
          </Card>
          <Card index={2} className="md:col-span-2" tint="radial-gradient(90% 80% at 50% 0%, #d4e6ee, transparent 70%), linear-gradient(180deg,#eaf3f7,#f8fbfc)" title="Settle up, with a nod" body="Pay over UPI, mark it paid, and the other person approves once it lands.">
            <SettleCard />
          </Card>
          <Card index={3} className="md:col-span-4" tint="radial-gradient(80% 90% at 80% 0%, #dcebd0, transparent 70%), radial-gradient(60% 70% at 10% 30%, #f3e6c6, transparent 70%), linear-gradient(180deg,#f2f7ec,#fafcf7)" title="A monthly summary that explains itself" body="Where the month went, by category, with your share and what you paid on top.">
            <SummaryCard />
          </Card>
          <Card index={4} className="md:col-span-2" tint="radial-gradient(90% 80% at 50% 0%, #e7d3ea, transparent 70%), linear-gradient(180deg,#f4eaf6,#fbf8fc)" title="Private by design" body="Invite only. Nobody joins your group without a link from you.">
            <PrivateCard />
          </Card>
          <Card index={5} className="md:col-span-2" tint="radial-gradient(90% 80% at 50% 10%, #cfe6e2, transparent 70%), linear-gradient(180deg,#ebf6f4,#f9fcfb)" title="Lives on your home screen" body="Install it like an app. It opens fast and keeps working when the signal drops.">
            <OfflineCard />
          </Card>
          <Card index={6} className="md:col-span-2" tint="radial-gradient(90% 80% at 50% 0%, #f2d9cc, transparent 70%), linear-gradient(180deg,#fbeee7,#fdf8f5)" title="Everyone sees what changed" body="Live activity for expenses, payments and questions, so nothing happens silently.">
            <ActivityCard />
          </Card>
          <Card index={7} className="md:col-span-2" tint="radial-gradient(90% 80% at 50% 0%, #d9ecd2, transparent 70%), linear-gradient(180deg,#eff7ec,#fafcf9)" title="Paise-exact, always" body="Money is stored as whole paise, so uneven splits never leave a stray rupee.">
            <ExactCard />
          </Card>
        </div>
      </div>
    </section>
  )
}
