"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { wordPhotos } from "@/content/visuals";
import { gsap, prefersReducedMotion } from "@/lib/motion";

const PILL = "relative grid h-[110px] place-items-center overflow-hidden rounded-full sm:h-[140px] lg:h-[168px]";
const WORD = "font-display text-[clamp(2.4rem,4.6vw,4.4rem)] leading-none tracking-[-0.04em]";

/**
 * Four pills in a row, read as one sentence: "We build → systems". As the row
 * scrolls in, the pills start gathered in the middle and spread to their
 * places, the arrow swings level, and the photographs inside the image
 * pills slide the other way.
 */
export default function WordRow() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return undefined;
    const q = gsap.utils.selector(el);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 95%", end: "center 52%", scrub: 0.9 },
        });
        const offsets = [150, 50, -50, -150];
        q("[data-pill]").forEach((pill, i) => {
          tl.fromTo(
            pill,
            { xPercent: offsets[i], scale: 0.72, rotate: (i - 1.5) * 6 },
            { xPercent: 0, scale: 1, rotate: 0, ease: "power2.out" },
            0,
          );
        });
        tl.fromTo(q("[data-pill-arrow]"), { rotate: -135, scale: 0.4 }, { rotate: 0, scale: 1, ease: "back.out(1.6)" }, 0);
        tl.fromTo(q("[data-pill-img]"), { xPercent: -12 }, { xPercent: 12, ease: "none" }, 0);
      });
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          q("[data-pill]"),
          { y: 60, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="We build systems" className="overflow-hidden px-2 py-6 sm:px-3">
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
        <div data-pill className={`${PILL} bg-mist`}>
          <span className={`${WORD} text-ink`}>We</span>
        </div>
        <div data-pill className={PILL}>
          <span data-pill-img className="absolute -inset-x-[15%] inset-y-0 bg-cover bg-center" style={{ backgroundImage: `url(${wordPhotos.build})` }} />
          <span className="absolute inset-0 bg-black/25" />
          <span className={`${WORD} relative text-white`}>Build</span>
        </div>
        <div data-pill className={`${PILL} bg-lime text-lime-ink`}>
          <span data-pill-arrow className="grid place-items-center">
            <ArrowRight className="size-14 lg:size-20" strokeWidth={1.4} />
          </span>
        </div>
        <div data-pill className={PILL}>
          <span data-pill-img className="absolute -inset-x-[15%] inset-y-0 bg-cover bg-center" style={{ backgroundImage: `url(${wordPhotos.systems})` }} />
          <span className="absolute inset-0 bg-black/30" />
          <span className={`${WORD} relative text-white`}>Systems</span>
        </div>
      </div>
    </section>
  );
}
