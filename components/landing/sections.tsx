"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  CarIcon,
  HomeIcon,
  PlaneIcon,
  PlusIcon,
  ShoppingCartIcon,
  UtensilsIcon,
  ZapIcon,
} from "lucide-react";

import { CLOSING, FAQ, FOR } from "@/components/landing/content";
import { Phone } from "@/components/landing/phone";
import { Mark } from "@/components/mark";

const TICKER_ITEMS = [
  { icon: HomeIcon, label: "Rent", amount: "₹24,000" },
  { icon: ShoppingCartIcon, label: "Groceries", amount: "₹9,200" },
  { icon: ZapIcon, label: "Electricity", amount: "₹2,480" },
  { icon: UtensilsIcon, label: "Dinner at O Pedro", amount: "₹3,600" },
  { icon: CarIcon, label: "Cab from the airport", amount: "₹640" },
  { icon: PlaneIcon, label: "Goa, five friends", amount: "₹48,600" },
];

export function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      aria-hidden
      className="relative overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
    >
      <div className="lp-ticker gap-3">
        {items.map(({ icon: Icon, label, amount }, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-3 rounded-full bg-white py-2.5 pr-5 pl-2.5 shadow-[inset_0_0_0_1px_var(--lp-line),0_10px_26px_-16px_rgba(20,50,35,0.35)]"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-[var(--lp-accent)]/10 text-[var(--lp-accent)]">
              <Icon className="size-4" />
            </span>
            <span className="text-[0.95rem] font-medium">{label}</span>
            <span className="money text-[0.95rem] text-[var(--lp-muted)]">
              {amount}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---- Use cases: small interface sketches, each with something moving ---- */

const SKETCH_SHADOW =
  "shadow-[inset_0_0_0_1px_var(--lp-line),0_22px_44px_-22px_rgba(20,50,35,0.45)]";

function FlatSketch() {
  const rows = [
    ["Rent", "Every 1st", "₹24,000"],
    ["Wi-Fi", "Every 5th", "₹1,600"],
    ["Groceries", "Weekly", "₹9,200"],
  ];
  return (
    <div className={`w-full rounded-3xl bg-white p-4 sm:p-5 ${SKETCH_SHADOW}`}>
      <div className="mb-2 flex items-center justify-between px-3">
        <span className="lp-mono text-[var(--lp-faint)]">
          December · Flat 4B
        </span>
        <span className="lp-mono rounded-full bg-[var(--lp-accent)]/10 px-2.5 py-1 text-[var(--lp-accent)]">
          3 recurring
        </span>
      </div>
      {rows.map(([n, when, a], i) => (
        <div
          key={n}
          style={{ ["--delay" as string]: `${i * 2.3}s` }}
          className="lp-row-hl flex items-center justify-between rounded-2xl px-3 py-3"
        >
          <span className="flex items-center gap-3 text-[0.95rem] font-medium">
            <span className="size-2 rounded-full bg-[var(--lp-accent)]" />
            {n}
            <span className="lp-mono text-[0.55rem] text-[var(--lp-faint)]">
              {when}
            </span>
          </span>
          <span className="money text-[0.95rem] text-[var(--lp-muted)]">
            {a}
          </span>
        </div>
      ))}
    </div>
  );
}

function TripSketch() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex -space-x-3">
        {["#1f6b4a", "#2b4a6b", "#8a5a2b", "#6b2b4a", "#3b6b2b"].map(
          (bg, i) => (
            <span
              key={i}
              style={{ background: bg, ["--delay" as string]: `${i * 0.4}s` }}
              className="lp-bob flex size-12 items-center justify-center rounded-full text-xs font-semibold text-white ring-[3px] ring-white sm:size-14"
            >
              {"AMKTR"[i]}
            </span>
          ),
        )}
      </div>
      <div
        className={`rounded-3xl bg-white px-8 py-4 text-center ${SKETCH_SHADOW}`}
      >
        <p className="lp-mono text-[0.6rem] text-[var(--lp-faint)]">
          Goa · 5 friends
        </p>
        <p className="money mt-1 text-3xl">₹48,600</p>
        <p className="lp-mono mt-1.5 text-[0.55rem] text-[var(--lp-accent)]">
          ₹9,720 each
        </p>
      </div>
    </div>
  );
}

function CoupleSketch() {
  return (
    <div className="flex w-full flex-col items-center gap-7">
      <div className="relative w-[78%] max-w-[340px] pt-10">
        <div className="lp-swing relative h-[6px] w-full rounded-full bg-[var(--lp-accent)]/70">
          <span className="absolute -top-12 -left-1 flex size-12 items-center justify-center rounded-full bg-[var(--lp-accent)] text-sm font-semibold text-white shadow-lg">
            A
          </span>
          <span className="absolute -top-12 -right-1 flex size-12 items-center justify-center rounded-full bg-[#2b4a6b] text-sm font-semibold text-white shadow-lg">
            M
          </span>
        </div>
      </div>
      <span
        className={`rounded-full bg-white px-5 py-2.5 text-sm font-semibold ${SKETCH_SHADOW}`}
      >
        Almost even · ₹320
      </span>
    </div>
  );
}

function DinnerSketch() {
  const items = [
    ["Paneer tikka", "₹420"],
    ["Biryani", "₹560"],
    ["Mocktails ×2", "₹380"],
  ];
  return (
    <div
      className={`w-full -rotate-2 rounded-2xl bg-white px-6 py-5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 ${SKETCH_SHADOW}`}
    >
      <p className="lp-mono text-[0.55rem] text-[var(--lp-faint)]">
        O Pedro · Table 7
      </p>
      {items.map(([n, a], i) => (
        <div
          key={n}
          className="mt-3 flex items-center justify-between border-b border-dashed border-[var(--lp-line-strong)] pb-2 text-[0.95rem]"
        >
          <span>{n}</span>
          <span className="flex items-center gap-2">
            <span
              style={{ ["--delay" as string]: `${i * 1.4}s` }}
              className="lp-loop rounded-full bg-[var(--lp-accent)]/12 px-2 py-0.5 text-[0.6rem] font-semibold text-[var(--lp-accent)]"
            >
              {["Aarav", "Meera", "Both"][i]}
            </span>
            <span className="money text-[var(--lp-muted)]">{a}</span>
          </span>
        </div>
      ))}
      <p className="mt-3 flex justify-between text-sm font-semibold">
        <span>Total</span>
        <span className="money">₹1,360</span>
      </p>
    </div>
  );
}

const SCENE_TINTS = [
  "radial-gradient(80% 70% at 80% 0%, #cfeadb, transparent 70%), radial-gradient(50% 50% at 0% 100%, #f3e6c6, transparent 70%), linear-gradient(180deg,#eef7f1,#f8fbf9)",
  "radial-gradient(80% 70% at 20% 0%, #f3e3bd, transparent 70%), radial-gradient(50% 50% at 100% 100%, #cfeadb, transparent 70%), linear-gradient(180deg,#faf3e2,#fdfaf2)",
  "radial-gradient(80% 70% at 50% 0%, #e7d3ea, transparent 70%), radial-gradient(50% 50% at 0% 100%, #cfe0ea, transparent 70%), linear-gradient(180deg,#f4eaf6,#fbf8fc)",
  "radial-gradient(80% 70% at 80% 0%, #f2d9cc, transparent 70%), radial-gradient(50% 50% at 0% 100%, #f3e3bd, transparent 70%), linear-gradient(180deg,#fbeee7,#fdf8f5)",
];

/** An editorial list on the left, one large stage on the right. It advances by itself and stops when you pick a row. */
export function UseCases() {
  const [active, setActive] = useState(0);
  const sketches = [
    <FlatSketch key="f" />,
    <TripSketch key="t" />,
    <CoupleSketch key="c" />,
    <DinnerSketch key="d" />,
  ];

  return (
    <section
      id="for"
      className="px-5 py-28 sm:px-8 sm:py-36"
      aria-labelledby="for-title"
    >
      <div className="mx-auto max-w-6xl">
        <div
          data-reveal
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="lp-mono lp-eyebrow">{FOR.eyebrow}</p>
            <h2
              id="for-title"
              className="lp-display mt-4 text-[clamp(2.1rem,5vw,4rem)]"
            >
              Made for how people actually{" "}
              <span className="lp-serif text-[var(--lp-accent)]">share.</span>
            </h2>
          </div>
          <p className="max-w-xs text-[0.98rem] leading-relaxed text-[var(--lp-muted)]">
            Four ways groups use Hissa. Pick one to open it.
          </p>
        </div>

        <div
          data-reveal
          className="mt-12 flex flex-col gap-3 lg:h-[600px] lg:flex-row"
        >
          {FOR.scenes.map((scene, i) => {
            const on = active === i;
            return (
              <div
                key={scene.tag}
                role="button"
                tabIndex={0}
                aria-expanded={on}
                aria-label={scene.tag}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                onMouseEnter={() =>
                  matchMedia("(hover: hover)").matches && setActive(i)
                }
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") && setActive(i)
                }
                className={`group/card relative cursor-pointer overflow-hidden rounded-[2rem] shadow-[inset_0_0_0_1px_var(--lp-line),0_30px_60px_-40px_rgba(20,50,35,0.5)] transition-[flex-grow,height] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--lp-accent)] ${on ? "h-[560px] lg:h-auto lg:flex-[3.4]" : "h-[76px] lg:h-auto lg:flex-[0.8]"} lg:basis-0`}
                style={{ background: SCENE_TINTS[i] }}
              >
                <div
                  aria-hidden
                  className="lp-dots absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_50%_40%,#000,transparent)]"
                />

                {/* Closed: the label only */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${on ? "pointer-events-none opacity-0" : "opacity-100 delay-300"}`}
                >
                  <div className="flex h-full items-center gap-4 px-6 lg:hidden">
                    <span className="lp-serif text-2xl text-[var(--lp-accent)]">
                      0{i + 1}
                    </span>
                    <span className="text-lg font-semibold tracking-tight">
                      {scene.tag}
                    </span>
                  </div>
                  <div className="hidden h-full flex-col items-center justify-between py-7 lg:flex">
                    <span className="lp-serif text-2xl text-[var(--lp-accent)]">
                      0{i + 1}
                    </span>
                    <span className="text-xl font-semibold tracking-tight [text-orientation:mixed] [writing-mode:vertical-rl] rotate-180">
                      {scene.tag}
                    </span>
                  </div>
                </div>

                {/* Open: copy and the sketch */}
                <div
                  className={`absolute inset-0 flex flex-col p-7 transition-opacity duration-500 sm:p-9 lg:w-[640px] ${on ? "opacity-100 delay-300" : "pointer-events-none opacity-0"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="lp-serif text-3xl text-[var(--lp-accent)]">
                      0{i + 1}
                    </span>
                    <span className="lp-mono rounded-full bg-white/70 px-3 py-1 text-[var(--lp-accent)]">
                      {scene.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 max-w-md text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight font-semibold tracking-tight">
                    {scene.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-[var(--lp-muted)]">
                    {scene.body}
                  </p>
                  <div
                    aria-hidden
                    className="relative mt-4 flex min-h-0 flex-1 items-center justify-center overflow-hidden"
                  >
                    <div className="w-full max-w-[440px] [&>*]:mx-auto">
                      {on ? sketches[i] : null}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section
      id="faq"
      className="px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="faq-title"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <p className="lp-mono lp-eyebrow">Questions</p>
          <h2
            id="faq-title"
            className="lp-display mt-4 text-[clamp(2rem,4.4vw,3.4rem)]"
          >
            Good to{" "}
            <span className="lp-serif text-[var(--lp-accent)]">know.</span>
          </h2>
        </div>
        <div
          data-reveal
          className="lp-faq divide-y divide-[var(--lp-line-strong)] border-y border-[var(--lp-line-strong)]"
        >
          {FAQ.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-left text-lg font-semibold tracking-tight">
                {item.q}
                <span className="lp-faq-plus flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--lp-accent)]/10 text-[var(--lp-accent)] transition-transform duration-300">
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <div className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-[var(--lp-muted)]">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  const cols: [string, [string, string][]][] = [
    [
      "Explore",
      [
        ["How it works", "#how"],
        ["Features", "#features"],
        ["Who it's for", "#for"],
        ["Questions", "#faq"],
      ],
    ],
    [
      "Account",
      [
        ["Create account", "/signup"],
        ["Sign in", "/login"],
        ["Forgot password", "/forgot-password"],
      ],
    ],
  ];
  return (
    <section className="mt-6" aria-labelledby="closing-title">
      <div className="gradient-hero relative overflow-hidden rounded-t-[2.5rem] sm:rounded-t-[4rem]">
        <div aria-hidden className="lp-grid absolute inset-0 opacity-70" />
        <div
          aria-hidden
          className="lp-spot absolute -top-24 -left-20 size-[26rem] rounded-full bg-[#7be0ae]/25 blur-3xl"
        />
        <div
          aria-hidden
          className="lp-spot absolute -right-24 bottom-24 size-[28rem] rounded-full bg-[#f3e3bd]/20 blur-3xl"
          style={{ ["--delay" as string]: "-6s" }}
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-8 overflow-hidden px-6 pt-20 sm:px-8 md:grid-cols-[1fr_1fr] md:pt-0">
          <div className="pb-2 md:py-28">
            <h2
              id="closing-title"
              className="lp-display max-w-xl text-[clamp(2.4rem,5.8vw,4.8rem)] text-white"
            >
              Keep the <span className="lp-serif">peace.</span> Split the rest.
            </h2>
            <p className="mt-5 max-w-md text-white/75">{CLOSING.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
href="/signup"
                className="lp-pill h-14 bg-white px-9 text-[15px] text-[#0a3624] hover:bg-[#eafff3]"
              >
                Create free account
                <ArrowUpRightIcon className="size-4" aria-hidden />
              </Link>
              <Link href="/login" className="lp-pill h-14 px-8 text-[15px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.3)] hover:bg-white/10">
                Sign in
              </Link>
            </div>
          </div>
          <div className="relative mx-auto -mb-24 h-[min(78vw,400px)] w-full max-w-[560px] md:mt-16 md:mb-0 md:h-[470px] md:translate-y-14">
            {[
              {
                src: "/landing/summary.jpg",
                alt: "The monthly summary in Hissa",
                cls: "left-[2%] top-[9%] h-[88%] -rotate-[7deg] opacity-90",
              },
              {
                src: "/landing/activity.jpg",
                alt: "The activity feed in Hissa",
                cls: "right-[2%] top-[9%] h-[88%] rotate-[7deg] opacity-90",
              },
              {
                src: "/landing/balances.jpg",
                alt: "The balances screen in Hissa",
                cls: "left-1/2 top-0 z-10 h-full -translate-x-1/2",
              },
            ].map((shot) => (
              <div
                key={shot.src}
                className={`absolute ${shot.cls}`}
                style={{ aspectRatio: "390 / 895" }}
              >
                <Phone
                  src={shot.src}
                  alt={shot.alt}
                  className="h-full w-full"
                />
              </div>
            ))}
          </div>
        </div>

        <footer className="relative border-t border-white/12">
          <nav
            aria-label="Menu"
            className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-6 pt-10 sm:px-8"
          >
            <span className="lp-mono mr-2 text-white/40">Menu</span>
            {[
              ["How it works", "#how"],
              ["Features", "#features"],
              ["Who it's for", "#for"],
              ["Questions", "#faq"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="rounded-full px-4 py-2 text-sm text-white/85 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] transition-colors hover:bg-white hover:text-[#0a3624]"
              >
                {label}
              </a>
            ))}
            <Link
              href="/signup"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0a3624] transition-colors hover:bg-[#eafff3]"
            >
              Get started
            </Link>
          </nav>
          <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-12 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
            <div className="max-w-xs">
              <div className="flex items-center gap-2.5 text-white">
                <Mark className="size-10" />
                <span className="text-2xl font-semibold tracking-tight">
                  Hissa
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                Split rent, groceries and everything in between. Private groups,
                paise-exact, settled over UPI.
              </p>
            </div>
            {cols.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <p className="lp-mono text-white/40">{title}</p>
                <ul className="mt-4 space-y-3 text-[0.95rem] text-white/75">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      {href.startsWith("/") ? (
                        <Link href={href} className="hover:text-white">
                          {label}
                        </Link>
                      ) : (
                        <a href={href} className="hover:text-white">
                          {label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="mx-auto mt-14 flex max-w-6xl items-center justify-between border-t border-white/12 px-6 py-5 sm:px-8">
            <span className="lp-mono text-white/45">
              © {new Date().getFullYear()} Hissa
            </span>
            <span className="lp-mono text-white/45">Made for shared homes</span>
          </div>
          <p
            aria-hidden
            className="lp-serif pointer-events-none -mt-2 -mb-[0.22em] select-none text-center text-[clamp(8rem,32vw,28rem)] leading-[0.85] text-white/[0.08]"
          >
            Hissa
          </p>
        </footer>
      </div>
    </section>
  );
}
