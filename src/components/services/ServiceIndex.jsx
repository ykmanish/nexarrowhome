"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ScrollTrigger, gsap, useIsomorphicLayoutEffect } from "@/lib/motion";
import { ArrowSwap, Art, Chip, cx } from "@/components/site/ui";

/**
 * Every service, one after the other, with its picture held in place beside
 * the text. As the next service arrives its picture wipes up over the last.
 * On phones each service simply carries its own picture.
 */
export default function ServiceIndex({ items }) {
  const [active, setActive] = useState(0);
  const root = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(min-width: 1024px)", () => {
      gsap.utils.toArray("[data-item]").forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (self) => self.isActive && setActive(i) });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="edge grid gap-3 md:gap-5 lg:grid-cols-2">
      {/* Held picture, large screens only */}
      <div className="hidden lg:block">
        <div className="sticky top-[84px] h-[calc(100svh-104px)] overflow-hidden rounded-4xl bg-stone">
          {items.map((s, i) => (
            <div
              key={s.slug}
              aria-hidden={i !== active || undefined}
              className="absolute inset-0 transition-[clip-path] duration-1000 ease-[var(--ease)]"
              style={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", zIndex: i }}
            >
              <Art
                name={s.art}
                alt={`${s.name}, example`}
                sizes="50vw"
                eager={i === 0}
                className={cx("transition-transform duration-[1400ms] ease-[var(--ease)]", i <= active ? "scale-100" : "scale-[1.18]")}
              />
            </div>
          ))}
          <span className="absolute bottom-6 left-6 rounded-full bg-white px-4 py-2.5 text-[14px] leading-none text-[#0b0c10]" style={{ zIndex: items.length }}>
            {`${items[active].code} of ${items.length}`}
          </span>
        </div>
      </div>

      <ol className="space-y-3 md:space-y-5">
        {items.map((s) => (
          <li key={s.slug} data-item>
            <article className="group relative flex flex-col justify-between gap-10 rounded-[1.75rem] bg-paper p-3 md:rounded-4xl lg:min-h-[min(74vh,640px)] lg:p-10">
              <div className="relative aspect-[1.25] overflow-hidden rounded-[1.25rem] md:aspect-[2] md:rounded-3xl lg:hidden">
                <Art name={s.art} shape="card" alt={`${s.name}, example`} sizes="100vw" />
              </div>
              <p className="hidden items-center justify-between text-[14px] text-muted lg:flex">
                <span>{s.code}</span>
                <span>{s.short}</span>
              </p>
              <div className="px-3 pb-3 lg:p-0">
                <h2 className="font-display text-[clamp(1.9rem,3.5vw,4.25rem)] leading-[1.02] tracking-[-0.04em]">
                  <Link href={s.href} className="after:absolute after:inset-0 after:rounded-4xl">
                    {s.name}
                  </Link>
                </h2>
                <p className="mt-4 max-w-[33rem] text-[16.5px] leading-relaxed text-ink-soft lg:text-[17.5px]">{s.copy}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <Chip key={t} tone="mist">
                      {t}
                    </Chip>
                  ))}
                </div>
                <p className="mt-8 flex items-center gap-2.5 text-[15.5px]">
                  <span className="link-line">What is included</span>
                  <ArrowSwap up size={16} />
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
