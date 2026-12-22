"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect, whenNear } from "@/lib/motion";

/**
 * Four things come in on the left and are finished on the right. The scroll
 * carries each one across: its line is drawn, the step lights up, and the
 * result gets its tick. The server renders the finished state.
 */
export default function FlowDemo({ rows, note }) {
  const root = useRef(null);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const build = () => {
      gsap.utils.toArray("[data-flow]").forEach((row) => {
        const $ = gsap.utils.selector(row);
        gsap
          .timeline({ defaults: { ease: "power1.inOut" }, scrollTrigger: { trigger: row, start: "top 84%", end: "top 38%", scrub: 0.7 } })
          .fromTo($("[data-from]"), { opacity: 0.4 }, { opacity: 1, duration: 0.4 }, 0)
          .fromTo($("[data-path]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0.2)
          .fromTo($("[data-step]"), { scale: 0.8, opacity: 0.35 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.5)
          .fromTo($("[data-to]"), { opacity: 0.25 }, { opacity: 1, duration: 0.5 }, 1)
          .fromTo($("[data-tick]"), { scale: 0 }, { scale: 1, duration: 0.45, ease: "back.out(1.8)" }, 1.1);
      });
    };
    return whenNear(root.current, () => {
      const ctx = gsap.context(build, root);
      return () => ctx.revert();
    });
  }, []);

  return (
    <div ref={root}>
      <ul className="space-y-3 md:space-y-4">
        {rows.map((r) => (
          <li key={r.from} data-flow className="grid items-center gap-3 rounded-3xl bg-mist p-3 md:grid-cols-[minmax(0,1fr)_minmax(7rem,0.55fr)_minmax(0,1fr)] md:gap-0">
            <span data-from className="flex items-center gap-4 rounded-2xl bg-paper p-4 md:p-5">
              <span className="grid h-11 w-14 shrink-0 place-items-center rounded-xl bg-mist text-[13px]">{r.kind}</span>
              <span className="text-[16px] leading-snug md:text-[17.5px]">{r.from}</span>
            </span>
            <span className="relative flex h-9 items-center justify-center md:h-full">
              <span data-path aria-hidden="true" className="absolute inset-y-0 left-1/2 w-0.5 bg-accent md:inset-x-0 md:inset-y-auto md:left-0 md:top-1/2 md:h-0.5 md:w-full" />
              <span data-step className="relative rounded-full bg-accent px-4 py-2.5 text-[13.5px] leading-none text-accent-ink">{r.step}</span>
            </span>
            <span data-to className="flex items-center justify-between gap-4 rounded-2xl bg-[#0b0c10] p-4 text-white md:p-5 dark:bg-stone">
              <span className="text-[16px] leading-snug md:text-[17.5px]">{r.to}</span>
              <span data-tick aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-[#0b0c10]">
                <Check size={15} strokeWidth={2} />
              </span>
            </span>
          </li>
        ))}
      </ul>
      {note && <p className="mt-6 text-[14.5px] text-muted">{note}</p>}
    </div>
  );
}
