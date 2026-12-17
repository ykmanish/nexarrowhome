"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { paths } from "@/lib/routes";
import { gsap } from "@/lib/motion";
import { SectionHead, cx } from "@/components/site/ui";

const serviceName = (slug) => services.find((s) => s.slug === slug)?.name;

/**
 * The playbooks as a table: title, tags, how long it runs. On a fine pointer,
 * a tilted photograph of the hovered playbook follows the cursor over the
 * rows, swinging with the pointer's speed, with a lime card behind it.
 */
export default function PlaybookTable() {
  const root = useRef(null);
  const float = useRef(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = root.current;
    const card = float.current;
    if (!el || !card || !window.matchMedia("(pointer: fine)").matches) return undefined;

    const xTo = gsap.quickTo(card, "x", { duration: 0.7, ease: "power3.out" });
    const yTo = gsap.quickTo(card, "y", { duration: 0.7, ease: "power3.out" });
    const rTo = gsap.quickTo(card, "rotate", { duration: 0.9, ease: "power3.out" });
    let lastX = 0;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      xTo(x);
      yTo(e.clientY - r.top);
      rTo(gsap.utils.clamp(-14, 14, (x - lastX) * 0.6) - 4);
      lastX = x;
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const card = float.current;
    if (!card) return;
    gsap.to(card, {
      scale: active >= 0 ? 1 : 0.4,
      autoAlpha: active >= 0 ? 1 : 0,
      duration: 0.5,
      ease: active >= 0 ? "back.out(1.7)" : "power2.in",
    });
  }, [active]);

  return (
    <section className="gutter py-20 lg:py-28">
      <SectionHead
        label="Playbooks"
        lead="How we would build it,"
        tail="problem by problem."
        intro="Find out how a typical engagement runs for the problems we see most, from the first call to launch."
      />

      <div ref={root} className="relative mt-12 lg:mt-16" onPointerLeave={() => setActive(-1)}>
        <div className="hidden grid-cols-[1.3fr_1.2fr_0.6fr_auto] gap-6 pb-4 text-[13.5px] text-muted md:grid">
          <span>Title</span>
          <span>Tags</span>
          <span>Runs for</span>
          <span className="w-11" />
        </div>
        <span data-scrub="line" aria-hidden="true" className="block h-px bg-line-strong" />

        <ul data-anim="rise" data-stagger>
          {caseStudies.map((c, i) => (
            <li key={c.slug} className="border-b border-line-strong">
              <Link
                href={paths.caseStudy(c.slug)}
                onPointerEnter={() => setActive(i)}
                className="group grid items-center gap-3 py-6 md:grid-cols-[1.3fr_1.2fr_0.6fr_auto] md:gap-6 md:py-7"
              >
                <span className="font-display text-[clamp(1.35rem,2vw,1.75rem)] leading-tight tracking-[-0.02em] text-ink transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-3">
                  {c.title}
                </span>
                <span className="flex flex-wrap gap-1.5">
                  <span
                    className={cx(
                      "rounded-full px-3 py-1 text-[13px] transition-colors duration-300",
                      active === i ? "bg-lime text-lime-ink" : "border border-line-strong text-ink-soft",
                    )}
                  >
                    {c.sector}
                  </span>
                  {serviceName(c.service) && (
                    <span className="rounded-full border border-line-strong px-3 py-1 text-[13px] text-ink-soft">
                      {serviceName(c.service)}
                    </span>
                  )}
                </span>
                <span className="text-[16.5px] text-ink-soft">{c.duration}</span>
                <span
                  className={cx(
                    "hidden size-11 place-items-center rounded-full border text-ink transition-all duration-500 md:grid",
                    active === i ? "rotate-[-45deg] border-dashed border-ink" : "border-line-strong",
                  )}
                >
                  {active === i ? <ArrowUpRight size={17} strokeWidth={1.6} className="rotate-45" /> : <ArrowRight size={17} strokeWidth={1.6} />}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* The cursor card: every photo stacked, the active one shown. */}
        <div
          ref={float}
          aria-hidden="true"
          className="pointer-events-none invisible absolute left-0 top-0 z-20 hidden h-[170px] w-[250px] -translate-x-1/2 -translate-y-1/2 opacity-0 md:block"
        >
          <span className="absolute -left-3 -top-3 h-full w-full rounded-[18px] bg-lime" />
          <span className="absolute inset-0 overflow-hidden rounded-[18px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.45)]">
            {caseStudies.map((c, i) =>
              c.photo ? (
                <Image
                  key={c.slug}
                  src={c.photo.src}
                  alt=""
                  fill
                  sizes="250px"
                  loading="eager"
                  className={cx(
                    "object-cover transition-[opacity,transform] duration-500",
                    active === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
                  )}
                />
              ) : null,
            )}
          </span>
        </div>
      </div>
    </section>
  );
}
