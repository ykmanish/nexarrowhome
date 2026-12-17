"use client";

import { useEffect, useRef } from "react";
import { Check, Clock } from "lucide-react";
import { bookingHref, company } from "@/content/company";
import { paths } from "@/lib/routes";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { ArrowChip, cx } from "@/components/site/ui";

const GETS = [
  "A straight read on whether custom software is the right fix",
  "A practical direction: what to build first, and what to skip",
  "A rough price range, in writing, within 24 hours",
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const SLOTS = ["09:30", "11:00", "14:00", "16:30"];

/**
 * The offer that closes the page: a free 30-minute call, framed by what you
 * walk away with and a small illustrative calendar with a slot picked. The
 * card opens as a circle growing out of its centre as it scrolls in.
 */
export default function OfferCTA() {
  const root = useRef(null);
  const booking = company.booking || bookingHref;

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector("[data-offer]"),
        { clipPath: "circle(12% at 50% 60%)" },
        { clipPath: "circle(120% at 50% 60%)", ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 25%", scrub: 1 } },
      );
      gsap.fromTo(
        el.querySelectorAll("[data-slot]"),
        { scale: 0.6, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          stagger: { each: 0.02, from: "random" },
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: { trigger: el, start: "top 40%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="start" className="scroll-mt-24">
      <div data-offer className="relative overflow-hidden bg-lime text-lime-ink">
        <div className="gutter grid gap-12 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-lime-ink/20 px-3 py-1 text-[14px]">
              <Clock size={14} /> Free, 30 minutes, no obligation
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1] tracking-[-0.045em]">
              Get a straight answer
              <span className="block text-lime-ink/50">on your build.</span>
            </h2>
            <ul className="mt-8 space-y-3.5">
              {GETS.map((g) => (
                <li key={g} className="flex items-start gap-3 text-[17.5px] leading-snug">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lime-ink text-lime">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  {g}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={booking}
                {...(company.booking ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group inline-flex items-center gap-3 rounded-full bg-lime-ink py-1.5 pl-6 pr-1.5 text-[16px] text-lime"
              >
                Pick a time
                <ArrowChip className="bg-lime text-lime-ink" size="size-10" />
              </a>
              <a
                href={paths.contact}
                className="inline-flex h-[52px] items-center rounded-full border border-lime-ink/25 px-6 text-[16px] transition-colors hover:bg-lime-ink/5"
              >
                Or send a short brief
              </a>
            </div>
            <p className="mt-6 text-[14.5px] text-lime-ink/65">
              No sales deck. If we are not the right fit, we will say so and point you elsewhere.
            </p>
          </div>

          <div className="rounded-[28px] bg-white p-5 text-[#0d0d0d] shadow-[0_40px_80px_-40px_rgba(13,13,13,.45)] sm:p-7">
            <div className="flex items-center justify-between">
              <p className="text-[16px]">Intro call · 30 min</p>
              <span className="flex items-center gap-1.5 text-[13px] text-black/50">
                <span className="pulse-dot size-2 rounded-full bg-ok" /> Pick any free slot
              </span>
            </div>
            <div className="mt-5 grid grid-cols-5 gap-2 text-center">
              {DAYS.map((d) => (
                <div key={d}>
                  <p className="text-[13px] text-black/50">{d}</p>
                  <div className="mt-2 space-y-2">
                    {SLOTS.map((s, i) => {
                      const mine = d === "Thu" && i === 1;
                      const taken = (d === "Mon" && i < 2) || (d === "Wed" && i === 2) || (d === "Fri" && i === 0);
                      return (
                        <span
                          key={s}
                          data-slot
                          className={cx(
                            "block rounded-[10px] py-2 text-[12.5px]",
                            mine
                              ? "bg-[#0d0d0d] text-[#cff27f] ring-2 ring-[#b8e35a]"
                              : taken
                                ? "bg-black/[.04] text-black/30 line-through"
                                : "bg-black/[.05] text-[#0d0d0d]",
                          )}
                        >
                          {s}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between rounded-[16px] bg-black/[.05] px-4 py-3 text-[14.5px]">
              <span>
                <span className="text-black/50">Your call</span> · Thu 11:00, your time zone
              </span>
              <Check size={16} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
