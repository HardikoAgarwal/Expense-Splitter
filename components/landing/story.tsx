"use client";

import { useEffect, useRef } from "react";

import { STAGE } from "@/components/landing/content";
import { Phone } from "@/components/landing/phone";
import { drive, scrollToY } from "@/lib/scroll/engine";

const SCREENS = [
  {
    src: "/landing/add.jpg",
    alt: "Hissa add-expense sheet with an amount and a category",
  },
  {
    src: "/landing/group.jpg",
    alt: "A group with the running balance and the expenses list",
  },
  {
    src: "/landing/balances.jpg",
    alt: "The balances tab showing who owes whom",
  },
  {
    src: "/landing/settle.jpg",
    alt: "The settle-up screen with an approval waiting",
  },
];
const LABELS = ["Add", "Split", "Net", "Settle"];
const SLIDE =
  "transition-[transform,opacity] duration-[750ms] ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * A pinned slider. Scroll only decides which slide is current; a small scroll past a threshold switches
 * it, and the move itself is a timed transition, so it always glides and never rests between two slides.
 */
export function Story() {
  const section = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const copy = [...el.querySelectorAll<HTMLElement>("[data-copy]")];
    const notes = [...el.querySelectorAll<HTMLElement>("[data-note]")];
    const shots = [...el.querySelectorAll<HTMLElement>("[data-shot]")];
    const bars = [...el.querySelectorAll<HTMLElement>("[data-bar]")];
    const labels = [...el.querySelectorAll<HTMLElement>("[data-label]")];
    const count = STAGE.steps.length;
    let current = -1;

    const show = (index: number) => {
      copy.forEach((c, i) => {
        c.style.opacity = i === index ? "1" : "0";
        c.style.transform = `translate3d(0, ${i === index ? 0 : i < index ? -28 : 28}px, 0)`;
      });
      notes.forEach((n, i) => {
        n.style.opacity = i === index ? "1" : "0";
        n.style.transform = `translate3d(${i === index ? 0 : 28}px, 0, 0)`;
      });
      shots.forEach((sh, i) => {
        const d = i - index;
        const ad = Math.min(Math.abs(d), 2);
        sh.style.transform = `translate3d(${(-50 + d * 98).toFixed(1)}%, ${ad * 2.5}%, 0) scale(${ad === 0 ? 1.08 : 0.8})`;
        sh.style.opacity = ad === 0 ? "1" : ad === 1 ? "0.6" : "0";
        sh.style.zIndex = String(10 - ad * 3);
      });
      bars.forEach(
        (b, i) => (b.style.transform = `scaleX(${i <= index ? 1 : 0})`),
      );
      labels.forEach((l, i) => (l.style.opacity = i === index ? "1" : "0.55"));
    };

    // Cursor: the phones tilt toward the pointer and drift a little, so the stage feels alive.
    const tilts = [...el.querySelectorAll<HTMLElement>("[data-tilt]")];
    const fine =
      matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny =
        ((e.clientY - Math.max(0, r.top)) / window.innerHeight - 0.5) * 2;
      tilts.forEach((t, i) => {
        const on = i === current;
        t.style.transform = `perspective(1100px) rotateY(${(nx * (on ? 9 : 4)).toFixed(2)}deg) rotateX(${(-ny * (on ? 6 : 3)).toFixed(2)}deg) translate3d(${(nx * (on ? -8 : -14)).toFixed(1)}px, ${(ny * -6).toFixed(1)}px, 0)`;
      });
    };
    const leave = () => tilts.forEach((t) => (t.style.transform = ""));
    if (fine) {
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
    }

    const stopDrive = drive(el, (p) => {
      const index = Math.min(
        count - 1,
        Math.max(0, Math.floor(p * count * 0.9999)),
      );
      if (index === current) return;
      current = index;
      show(index);
    });
    return () => {
      stopDrive();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const goTo = (i: number) => {
    const el = section.current;
    if (!el) return;
    const travel = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + ((i + 0.5) / STAGE.steps.length) * travel, 1);
  };

  return (
    <section
      id="how"
      className="relative px-5 sm:px-8"
      aria-labelledby="story-title"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center px-2 pt-28 pb-10 text-center sm:pt-36 sm:pb-14">
        <p className="lp-mono lp-eyebrow justify-center">{STAGE.eyebrow}</p>
        <h2
          id="story-title"
          className="lp-display mt-5 text-[clamp(2.6rem,7vw,5.8rem)]"
        >
          Twelve debts in.{" "}
          <span className="lp-serif text-[var(--lp-accent)]">Three</span>{" "}
          payments out.
        </h2>
        <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-[var(--lp-muted)]">
          Four steps from a pile of bills to everyone square.
        </p>
      </div>

      <div
        ref={section}
        style={{ height: `${STAGE.steps.length * 38 + 30}svh` }}
      >
        <div className="sticky top-0 h-[100svh]">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 pt-24 pb-6 sm:gap-6">
            <div className="relative mx-auto grid w-full max-w-[1240px] flex-1 grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_620px_minmax(0,1fr)] lg:gap-8">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-[-1.5rem] left-0 z-[8] hidden w-[calc(50%-110px)] lg:block"
                style={{
                  background:
                    "linear-gradient(to right, rgba(247,244,238,0.9), rgba(247,244,238,0.6) 60%, rgba(247,244,238,0.1))",
                  backdropFilter: "blur(7px)",
                  WebkitBackdropFilter: "blur(7px)",
                  maskImage:
                    "linear-gradient(to right, #000 30%, rgba(0,0,0,0.55) 62%, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to right, #000 30%, rgba(0,0,0,0.55) 62%, transparent)",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-[-1.5rem] right-0 z-[8] hidden w-[calc(50%-110px)] lg:block"
                style={{
                  background:
                    "linear-gradient(to left, rgba(247,244,238,0.9), rgba(247,244,238,0.6) 60%, rgba(247,244,238,0.1))",
                  backdropFilter: "blur(7px)",
                  WebkitBackdropFilter: "blur(7px)",
                  maskImage:
                    "linear-gradient(to left, #000 30%, rgba(0,0,0,0.55) 62%, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to left, #000 30%, rgba(0,0,0,0.55) 62%, transparent)",
                }}
              />
              <div className="relative z-30 order-2 h-[9.5rem] lg:order-1 lg:h-72">
                {STAGE.steps.map((step, i) => (
                  <div
                    key={step.n}
                    data-copy
                    className={`absolute inset-0 flex flex-col justify-center text-center lg:items-end lg:pr-10 lg:text-right ${SLIDE}`}
                    style={{ opacity: i === 0 ? 1 : 0 }}
                  >
                    <span className="lp-serif text-[3.2rem] leading-none text-[var(--lp-accent)] lg:text-[5.5rem]">
                      {step.n}
                    </span>
                    <h3 className="mt-2 text-[1.3rem] leading-tight font-bold tracking-tight text-[var(--lp-text)] sm:text-[1.6rem] lg:max-w-[22rem]">
                      {step.title}
                    </h3>
                    <p className="mt-2 hidden text-[1.02rem] leading-relaxed font-medium text-[#3b4d43] sm:block lg:max-w-[21rem]">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="order-1 relative mx-auto h-[min(44svh,470px)] lg:order-2 lg:h-[min(66svh,660px)]"
                style={{ aspectRatio: "390 / 895" }}
              >
                {SCREENS.map((s, i) => (
                  <div
                    key={s.src}
                    data-shot
                    onClick={() => goTo(i)}
                    className={`absolute top-0 left-1/2 h-full w-full ${SLIDE}`}
                    style={{
                      opacity: i === 0 ? 1 : 0.6,
                      transform: `translate3d(${-50 + i * 98}%, 0, 0)`,
                    }}
                  >
                    <div
                      data-tilt
                      className="h-full w-full transition-transform duration-300 ease-out will-change-transform"
                    >
                      <Phone
                        src={s.src}
                        alt={s.alt}
                        priority={i === 0}
                        className="h-full w-full"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative z-30 order-3 hidden h-24 lg:block">
                {STAGE.steps.map((step) => (
                  <div
                    key={step.n}
                    data-note
                    className={`absolute inset-0 flex items-center pl-10 ${SLIDE}`}
                    style={{ opacity: 0 }}
                  >
                    <span className="flex items-center gap-3 rounded-full bg-[var(--lp-accent)] px-6 py-4 text-[0.95rem] font-semibold whitespace-nowrap text-white shadow-[0_20px_44px_-16px_rgba(31,107,74,0.7)]">
                      <span className="size-2.5 shrink-0 rounded-full bg-white" />
                      {step.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <ol className="grid w-full max-w-md grid-cols-4 gap-2.5 sm:max-w-xl">
              {LABELS.map((label, i) => (
                <li key={label}>
                  <button
                    type="button"
                    data-label
                    onClick={() => goTo(i)}
                    aria-label={`Go to step ${i + 1}: ${label}`}
                    className="lp-mono block w-full cursor-pointer text-center text-[0.68rem] font-semibold text-[var(--lp-text)] transition-opacity duration-500"
                    style={{ opacity: i === 0 ? 1 : 0.55 }}
                  >
                    <span className="mb-2.5 block h-1 overflow-hidden rounded-full bg-[rgba(20,50,35,0.14)]">
                      <span
                        data-bar
                        className="block h-full origin-left rounded-full bg-[var(--lp-accent)] transition-transform duration-[750ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{
                          transform: i === 0 ? "scaleX(1)" : "scaleX(0)",
                        }}
                      />
                    </span>
                    {label}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
