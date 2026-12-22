"use client";

import { useRef } from "react";
import { Check, Play } from "lucide-react";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect, whenNear } from "@/lib/motion";

/** An online store, week by week. An example, and labelled as one. */
const WEEKS = [
  "Home and product pages open",
  "Search and filters work",
  "Basket and card payments",
  "Order emails and tracking",
  "Three languages, ready to launch",
];

/**
 * The white card over the picture. Its weeks fill in with the scroll: each
 * line gets its tick, the bar grows and the week number turns. The finished
 * state is what the server renders, so without motion it simply reads "done".
 */
export default function DemoCard() {
  const root = useRef(null);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const build = () => {
      const rows = gsap.utils.toArray("[data-row]");
      const week = root.current.querySelector("[data-week]");
      const state = { n: 1 };
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: root.current, start: "top 82%", end: "top 22%", scrub: 0.8 },
      });
      tl.fromTo("[data-bar]", { scaleX: 0.04 }, { scaleX: 1, duration: rows.length, ease: "none" }, 0);
      tl.fromTo(state, { n: 1 }, { n: rows.length, duration: rows.length - 0.6, ease: "none", onUpdate: () => (week.textContent = Math.round(state.n)) }, 0);
      rows.forEach((row, i) => {
        tl.fromTo(row, { opacity: 0.32 }, { opacity: 1, duration: 0.6 }, i)
          .fromTo(row.querySelector("[data-tick]"), { scale: 0 }, { scale: 1, duration: 0.6, ease: "back.out(1.8)" }, i + 0.15);
      });
      tl.fromTo("[data-open]", { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7 }, rows.length - 0.7);
    };
    return whenNear(root.current, () => {
      const ctx = gsap.context(build, root);
      return () => ctx.revert();
    });
  }, []);

  return (
    <div
      ref={root}
      className="absolute inset-x-3 bottom-3 rounded-3xl bg-white p-5 text-[#0b0c10] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[22rem] sm:p-6 lg:bottom-8 lg:left-8"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="font-display text-[1.45rem] leading-none">Weekly demo</p>
        <span className="rounded-full bg-[#f1f3f9] px-2.5 py-1.5 text-[11.5px] leading-none text-[#646978]">Example</span>
      </div>
      <p className="mt-5 flex items-end justify-between text-[13.5px] text-[#646978]">
        <span>
          Week{" "}
          <span data-week className="text-[#0b0c10]">
            {WEEKS.length}
          </span>{" "}
          of {WEEKS.length}
        </span>
        <span>Online store</span>
      </p>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#e6eaf3]">
        <div data-bar className="h-full origin-left rounded-full bg-accent" />
      </div>
      <ol className="mt-5 space-y-3">
        {WEEKS.map((w) => (
          <li key={w} data-row className="flex items-center gap-3 text-[14.5px] leading-tight">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#f1f3f9]">
              <span data-tick className="grid size-6 place-items-center rounded-full bg-[#0b0c10] text-white">
                <Check size={12} strokeWidth={2.2} aria-hidden="true" />
              </span>
            </span>
            {w}
          </li>
        ))}
      </ol>
      <p data-open className="mt-5 flex items-center justify-between rounded-full bg-[#f1f3f9] py-2 pl-4 pr-2 text-[13.5px]">
        demo.yourproject.eu
        <span className="grid size-8 place-items-center rounded-full bg-accent text-[#0b0c10]">
          <Play size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" />
        </span>
      </p>
    </div>
  );
}
