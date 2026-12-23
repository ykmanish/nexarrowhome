"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/motion";
import { ArrowSwap, Art, Chip, Words, cx } from "@/components/site/ui";

const pad = (n) => String(n).padStart(2, "0");

/** Pictures with a phone in the lower left corner; their tags keep to the right of it. */
const PHONE_LEFT = ["design"];

/**
 * All service lines, one at a time: the number and controls, what it is in
 * plain words, and its picture. The new picture slides over the old one in
 * the direction of travel. Works with the buttons, the names below, the arrow
 * keys and a swipe. Every slide is in the page from the start, so each
 * service has a real link.
 */
export default function ServicesSlider({ items }) {
  const [index, setIndex] = useState(0);
  const root = useRef(null);
  const move = useRef({ from: 0, dir: 1 });
  const touch = useRef(null);
  const count = items.length;

  const go = (to, dir) => {
    const next = (to + count) % count;
    if (next === index) return;
    move.current = { from: index, dir: dir || (next > index ? 1 : -1) };
    setIndex(next);
  };

  useIsomorphicLayoutEffect(() => {
    const { from, dir } = move.current;
    if (from === index) return undefined;
    const q = (name, i) => root.current.querySelector(`[data-${name}="${i}"]`);
    const inPic = q("slide", index);
    const outPic = q("slide", from);
    const inText = q("text", index);
    const outText = q("text", from);

    const settle = () => {
      gsap.set([outPic, outText], { visibility: "hidden" });
      gsap.set([inPic, inText, outPic, outText], { clearProps: "clipPath,transform,opacity,zIndex" });
    };
    if (prefersReducedMotion()) {
      gsap.set([inPic, inText], { visibility: "visible" });
      settle();
      return undefined;
    }

    gsap.set([inPic, inText], { visibility: "visible" });
    gsap.set(outPic, { zIndex: 1 });
    gsap.set(inPic, { zIndex: 2 });
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut", duration: 1.05 }, onComplete: settle });
    tl.fromTo(inPic, { clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
      .fromTo(inPic.querySelector("[data-face]"), { xPercent: dir * 24, scale: 1.12 }, { xPercent: 0, scale: 1 }, 0)
      .to(outPic.querySelector("[data-face]"), { xPercent: dir * -14 }, 0)
      .fromTo(inPic.querySelectorAll("[data-chip]"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.05, ease: "power3.out" }, 0.55)
      .to(outText, { opacity: 0, duration: 0.35, ease: "power1.out" }, 0)
      .fromTo(inText.querySelectorAll("[data-word]"), { yPercent: 125 }, { yPercent: 0, duration: 0.9, stagger: 0.016, ease: "power3.out" }, 0.3)
      .fromTo(inText.querySelectorAll("[data-chip]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: "none" }, 0.7)
      .fromTo(root.current.querySelectorAll("[data-digit]"), { yPercent: dir * 105 }, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, 0.15);

    // A quick second click finishes the first move at once.
    return () => {
      if (tl.isActive()) tl.progress(1);
      gsap.set(outPic.querySelector("[data-face]"), { clearProps: "transform" });
    };
  }, [index]);

  const current = items[index];

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label="Our services"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1, 1);
        if (e.key === "ArrowLeft") go(index - 1, -1);
      }}
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      }}
    >
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-4">
        {/* Number and controls */}
        <div className="flex items-end justify-between gap-6 md:col-span-2 lg:col-span-1 lg:flex-col lg:items-start">
          <div aria-live="polite">
            <p className="flex items-start font-display text-[clamp(4rem,6.4vw,8rem)] leading-[0.8] tracking-[-0.055em]">
              <span className="sr-only">{`Service ${index + 1} of ${count}`}</span>
              <span aria-hidden="true" className="roll-mask flex">
                {pad(index + 1)
                  .split("")
                  .map((d, i) => (
                    <span key={i} data-digit className="inline-block">
                      {d}
                    </span>
                  ))}
              </span>
              <span aria-hidden="true" className="ml-2 text-[0.3em] leading-none tracking-[-0.02em] text-muted">
                /{count}
              </span>
            </p>
            <p className="mt-5 max-w-[11rem] text-[16px] leading-snug lg:mt-7">{current.name}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(index - 1, -1)} aria-label="Previous service" className="round-arrow round-outline size-14 lg:size-16">
              <ArrowLeft size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(index + 1, 1)} aria-label="Next service" className="round-arrow round-accent size-14 lg:size-16">
              <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* In plain words */}
        <div className="relative order-3 min-h-[340px] overflow-hidden rounded-3xl bg-[#0b0c10] text-white md:order-none md:min-h-[460px] lg:min-h-[540px]">
          {items.map((s, i) => (
            <div key={s.slug} data-text={i} inert={i !== index} className="absolute inset-0 flex flex-col justify-between p-6 lg:p-8" style={{ visibility: i === 0 ? "visible" : "hidden" }}>
              <p className="font-display text-[clamp(1.5rem,2.15vw,2.7rem)] leading-[1.14] tracking-[-0.035em]">
                <Words text={s.copy} />
              </p>
              <div data-chip className="flex items-end justify-between gap-4">
                <span className="max-w-[12rem] text-[14px] leading-snug text-white/65">{s.short}</span>
                <Link href={s.href} className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/35 px-4 py-2.5 text-[14px] leading-none transition-colors duration-300 hover:border-white">
                  Details
                  <span className="sr-only"> about {s.name}</span>
                  <ArrowSwap up size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Picture */}
        <div className="relative order-2 min-h-[380px] overflow-hidden rounded-3xl bg-stone md:order-none md:min-h-[460px] lg:min-h-[540px]">
          {items.map((s, i) => (
            <div key={s.slug} data-slide={i} inert={i !== index} className="absolute inset-0 overflow-hidden" style={{ visibility: i === 0 ? "visible" : "hidden" }}>
              <div data-face className="absolute inset-0">
                <Art name={s.art} alt={`${s.name}, example`} sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
              <span data-chip className="absolute left-4 top-4">
                <Chip tone="white">{s.tags[0]}</Chip>
              </span>
              <span data-chip className={cx("absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5", PHONE_LEFT.includes(s.art) && "justify-end")}>
                {s.tags.slice(1, 4).map((t) => (
                  <Chip key={t} tone="white">
                    {t}
                  </Chip>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Every service by name */}
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {items.map((s, i) => (
          <li key={s.slug}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={i === index || undefined}
              className={cx(
                "rounded-full px-4 py-2.5 text-[14px] leading-none transition-colors duration-300",
                i === index ? "bg-ink text-paper" : "bg-mist text-ink-soft hover:bg-stone hover:text-ink",
              )}
            >
              {s.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
