"use client";

import { useRef, useState } from "react";
import { ArrowRight, Quote } from "lucide-react";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/motion";
import { Words } from "@/components/site/ui";

/**
 * The white quote card: one sentence at a time, large, with its source below
 * and one round button to the next. All of them are in the page, stacked, so
 * the card never changes height and every sentence can be found and read.
 */
export default function PromiseSlider({ items, mark = false, label }) {
  const [index, setIndex] = useState(0);
  const root = useRef(null);
  const from = useRef(0);

  const next = () => {
    from.current = index;
    setIndex((index + 1) % items.length);
  };

  useIsomorphicLayoutEffect(() => {
    if (from.current === index) return undefined;
    const slides = root.current.querySelectorAll("[data-promise]");
    const out = slides[from.current];
    const into = slides[index];
    if (prefersReducedMotion()) {
      gsap.set(out, { autoAlpha: 0 });
      gsap.set(into, { autoAlpha: 1 });
      return undefined;
    }
    const tl = gsap.timeline();
    tl.to(out.querySelectorAll("[data-word]"), { yPercent: -125, duration: 0.55, ease: "power2.in", stagger: 0.006 }, 0)
      .to(out.querySelector("[data-source]"), { autoAlpha: 0, duration: 0.35 }, 0)
      .set(out, { autoAlpha: 0 })
      .set(out.querySelectorAll("[data-word]"), { yPercent: 0 })
      .set(out.querySelector("[data-source]"), { autoAlpha: 1 })
      .set(into, { autoAlpha: 1 }, "<")
      .fromTo(into.querySelectorAll("[data-word]"), { yPercent: 125 }, { yPercent: 0, duration: 0.95, ease: "power3.out", stagger: 0.016 }, "<")
      .fromTo(into.querySelector("[data-source]"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }, "<0.25");
    return () => {
      if (tl.isActive()) tl.progress(1);
    };
  }, [index]);

  return (
    <div ref={root} className="flex h-full flex-col rounded-[1.75rem] bg-paper p-6 md:rounded-4xl md:p-9 lg:p-12">
      <div className="flex items-start justify-between gap-6">
        <p className="flex items-center gap-2.5 text-[12.5px] uppercase leading-none tracking-[0.04em]">
          {mark ? <Quote size={18} strokeWidth={1.5} aria-hidden="true" className="text-accent" /> : <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
          {label}
        </p>
        <p aria-live="polite" className="font-display text-[1.6rem] leading-none tracking-[-0.03em]">
          <span>{index + 1}</span>
          <span className="text-[0.62em] text-muted">/{items.length}</span>
        </p>
      </div>
      <div className="mt-12 grid flex-1 lg:mt-20">
        {items.map((p, i) => (
          <figure
            key={p.quote}
            data-promise
            inert={i !== index}
            className="col-start-1 row-start-1 flex flex-col justify-between gap-12"
            style={{ visibility: i === 0 ? "visible" : "hidden", opacity: i === 0 ? 1 : 0 }}
          >
            <blockquote className="max-w-[24em] font-display text-[clamp(1.55rem,2.75vw,3.35rem)] leading-[1.14] tracking-[-0.035em]">
              <Words text={p.quote} />
            </blockquote>
            <figcaption data-source className="pr-24">
              <span className="block text-[17px]">{p.title}</span>
              <span className="mt-1 block text-[14.5px] text-muted">{p.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="-mt-16 flex justify-end">
        <button type="button" onClick={next} aria-label="Next" data-magnetic className="round-arrow round-accent relative size-16 lg:size-20">
          <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
