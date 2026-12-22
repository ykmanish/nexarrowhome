"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { ArrowSwap, Art, cx } from "@/components/site/ui";

/**
 * The list on the black band. One row is always the active one: it turns
 * orange and shows its tags. With a mouse, a tilted picture of that project
 * follows the pointer; on touch each row carries its own small picture.
 */
export default function PlaybookRows({ items }) {
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const card = useRef(null);
  const pointer = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) return undefined;
    const el = root.current;
    const still = prefersReducedMotion();
    const x = gsap.quickTo(card.current, "x", { duration: still ? 0 : 0.9, ease: "power3" });
    const y = gsap.quickTo(card.current, "y", { duration: still ? 0 : 0.9, ease: "power3" });
    const r = gsap.quickTo(card.current, "rotation", { duration: still ? 0 : 1.1, ease: "power3" });
    let last = 0;
    const place = (e) => {
      const box = el.getBoundingClientRect();
      const w = card.current.offsetWidth;
      const h = card.current.offsetHeight;
      const px = e.clientX - box.left;
      // Stay beside the pointer and inside the band, clear of the row titles.
      x(Math.min(box.width - w - 8, Math.max(box.width * 0.42, px + 24)));
      y(Math.min(box.height - h * 0.6, Math.max(-h * 0.35, e.clientY - box.top - h / 2)));
      r(gsap.utils.clamp(-9, 9, 5 + (e.clientX - last) * 0.35));
      last = e.clientX;
    };
    const enter = (e) => {
      last = e.clientX;
      place(e);
      gsap.to(card.current, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power3.out" });
    };
    const leave = () => gsap.to(card.current, { autoAlpha: 0, scale: 0.86, duration: 0.45, ease: "power2.out" });
    gsap.set(card.current, { autoAlpha: 0, scale: 0.86, rotation: 5 });
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", place);
    el.addEventListener("pointerleave", leave);
    pointer.current = true;
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", place);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <ul>
        {items.map((p, i) => {
          const on = i === active;
          return (
            <li key={p.slug} className="border-t border-white/15 last:border-b">
              <Link
                href={p.href}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cx(
                  "group relative isolate flex items-center justify-between gap-5 py-6 transition-[padding,color] duration-500 ease-[var(--ease)] md:gap-8 md:py-8",
                  on ? "lg:px-7 lg:text-[#0b0c10]" : "lg:px-0",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    "absolute inset-0 -z-10 hidden origin-bottom bg-accent transition-transform duration-500 ease-[var(--ease)] lg:block",
                    on ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl lg:hidden">
                  <Art name={p.art} sizes="64px" />
                </span>
                <span className="min-w-0 flex-1 font-display text-[clamp(1.3rem,3vw,3.4rem)] leading-[1.08] tracking-[-0.035em]">{p.title}</span>
                <span className={cx("hidden shrink-0 gap-1.5 transition-opacity duration-500 lg:flex", on ? "opacity-100" : "opacity-0")}>
                  {p.tags.map((t) => (
                    <span key={t} className="whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-[13px] leading-none text-[#0b0c10]">
                      {t}
                    </span>
                  ))}
                </span>
                <ArrowSwap up size={24} className="shrink-0" />
              </Link>
            </li>
          );
        })}
      </ul>

      <div ref={card} aria-hidden="true" className="pointer-events-none invisible absolute left-0 top-0 z-10 hidden aspect-[4/5] w-[min(21vw,320px)] overflow-hidden rounded-3xl lg:block">
        {items.map((p, i) => (
          <div
            key={p.slug}
            className="absolute inset-0 transition-[clip-path] duration-700 ease-[var(--ease)]"
            style={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", zIndex: i }}
          >
            <Art name={p.art} sizes="320px" />
          </div>
        ))}
      </div>
    </div>
  );
}
