"use client";

import { useEffect, useRef } from "react";
import { Check, FileSpreadsheet, FileText, Mail, MessageCircle, Copy, Keyboard } from "lucide-react";
import { oneSystem } from "@/content/company";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { BrandMark, Label, cx } from "@/components/site/ui";

const ICONS = [FileSpreadsheet, FileText, Mail, MessageCircle, Copy, Keyboard];

/** Where each scattered item starts, in % of the stage, with its tilt. */
const SCATTER = [
  { left: 6, top: 18, rot: -9 },
  { left: 70, top: 10, rot: 7 },
  { left: 2, top: 62, rot: 6 },
  { left: 74, top: 58, rot: -7 },
  { left: 20, top: 84, rot: -4 },
  { left: 62, top: 86, rot: 5 },
];

/**
 * From scattered work to one system. On desktop the section pins: the messy
 * files, threads and chores are pulled into the mark, which spins up, and
 * the outcomes come out the other side as a tidy list. Elsewhere it is two
 * plain lists, before and after.
 */
export default function Funnel() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "+=160%", pin: true, scrub: 1, anticipatePin: 1 },
      });
      tl.fromTo(q("[data-mess]"), { autoAlpha: 1 }, {
        left: "50%",
        top: "50%",
        xPercent: -50,
        yPercent: -50,
        rotate: 0,
        scale: 0.2,
        autoAlpha: 0,
        stagger: 0.05,
        ease: "power2.in",
        duration: 1,
      })
        .fromTo(q("[data-core]"), { scale: 0.7, rotate: 0 }, { scale: 1.25, rotate: 360, ease: "power1.inOut", duration: 1.2 }, 0)
        .fromTo(q("[data-glow]"), { scale: 0.4, autoAlpha: 0 }, { scale: 1.6, autoAlpha: 1, duration: 1 }, 0.4)
        .to(q("[data-before-label]"), { autoAlpha: 0, y: -20, duration: 0.3 }, 0.6)
        .fromTo(q("[data-after-label]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.8)
        .to(q("[data-core]"), { scale: 0.8, y: -120, duration: 0.8 }, 1.2)
        .to(q("[data-glow]"), { autoAlpha: 0.4, y: -120, duration: 0.8 }, 1.2)
        .fromTo(q("[data-out]"), { y: 60, autoAlpha: 0, scale: 0.8 }, { y: 0, autoAlpha: 1, scale: 1, stagger: 0.1, ease: "back.out(1.6)", duration: 0.6 }, 1.4);
    });
    return () => mm.revert();
  }, []);

  // GSAP wraps the pinned section in a spacer. The outer div is the node React
  // owns and removes on navigation, so the spacer never confuses it.
  return (
    <div>
    <section ref={root} className="relative overflow-hidden bg-mist lg:h-screen">
      {/* Desktop stage */}
      <div className="relative hidden h-full lg:block">
        <div className="absolute inset-x-0 top-14 z-10 text-center">
          <div className="relative mx-auto h-8 w-fit">
            <span data-before-label className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">
              <Label>Today</Label>
            </span>
            <span data-after-label className="invisible absolute left-1/2 -translate-x-1/2 whitespace-nowrap">
              <Label>With Nexarrow</Label>
            </span>
          </div>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.035em] text-ink">
            From scattered work
            <span className="block text-ink/35 dark:text-ink/45">to one system.</span>
          </h2>
        </div>

        <div className="absolute inset-x-[8%] bottom-[6%] top-[30%]">
          {oneSystem.before.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            const s = SCATTER[i];
            return (
              <span
                key={item}
                data-mess
                className="absolute inline-flex items-center gap-2.5 whitespace-nowrap rounded-[16px] bg-paper px-4 py-3 text-[15.5px] text-ink shadow-[0_18px_40px_-22px_rgba(13,13,13,.4)] ring-1 ring-line"
                style={{ left: `${s.left}%`, top: `${s.top}%`, transform: `rotate(${s.rot}deg)` }}
              >
                <Icon size={16} strokeWidth={1.7} className="text-ink-soft" />
                {item}
              </span>
            );
          })}

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span data-glow className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/60 blur-3xl" />
            <span data-core className="relative block">
              <BrandMark className="size-32" />
            </span>
          </div>

          <ul className="absolute inset-x-0 bottom-[4%] flex flex-wrap justify-center gap-3">
            {oneSystem.after.map((item) => (
              <li
                key={item}
                data-out
                className="invisible inline-flex items-center gap-2.5 rounded-full bg-ink py-2 pl-2 pr-5 text-[15.5px] text-paper"
              >
                <span className="grid size-7 place-items-center rounded-full bg-lime text-lime-ink">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Phones and tablets: before and after as two lists. */}
      <div className="gutter py-16 lg:hidden">
        <h2 className="font-display text-[clamp(2.1rem,7vw,3rem)] leading-[1.04] tracking-[-0.035em] text-ink">
          From scattered work
          <span className="block text-ink/35">to one system.</span>
        </h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {[
            ["Today", oneSystem.before, false],
            ["With Nexarrow", oneSystem.after, true],
          ].map(([title, items, after]) => (
            <div key={title} className={cx("rounded-[var(--radius-card)] p-6", after ? "bg-ink text-paper" : "bg-paper")}>
              <p className={cx("text-[14px]", after ? "text-lime" : "text-muted")}>{title}</p>
              <ul className="mt-4 space-y-2.5 text-[16px]">
                {items.map((it) => (
                  <li key={it} className={cx("flex items-center gap-2.5", !after && "text-ink-soft line-through decoration-ink/30")}>
                    <span className={cx("size-1.5 rounded-full", after ? "bg-lime" : "bg-ink/30")} />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}
