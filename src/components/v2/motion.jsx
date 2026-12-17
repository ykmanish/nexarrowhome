"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/motion";
import { cx } from "@/components/site/ui";

/**
 * The scripted parts of v2, each a GSAP timeline scoped to its own element:
 * the hero intro, the reel of tall cards, the project list whose preview
 * follows the cursor, a timeline whose line fills as you read, and the FAQ.
 * With reduced motion every piece renders in its final state.
 */

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ───────────────────────── hero intro ───────────────────────── */

/**
 * Plays the opening: the badge drops in, the headline's words rise out of
 * their masks one after another, the icon tiles pop in with a spin, then the
 * line, the actions and the proof follow.
 *
 * Children mark their parts with data-intro="badge|word|tile|fade".
 */
export function HeroIntro({ children, className = "" }) {
  const ref = useRef(null);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion()) {
      gsap.set(el.querySelectorAll("[data-intro]"), { autoAlpha: 1 });
      return undefined;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo('[data-intro="badge"]', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 })
        .fromTo('[data-intro="word"]', { yPercent: 115, autoAlpha: 1 }, { yPercent: 0, duration: 0.95, stagger: 0.045 }, 0.1)
        .fromTo(
          '[data-intro="tile"]',
          { scale: 0, rotation: (i) => (i % 2 ? 50 : -50), autoAlpha: 0 },
          { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.85, ease: "back.out(2.4)", stagger: 0.09 },
          0.5,
        )
        .fromTo('[data-intro="fade"]', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.09 }, 0.6);
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ───────────────────────── reel ───────────────────────── */

/**
 * A row of tall cards, as in the reference's "Highlighted edits". The cards
 * deal in from below with a slight fan as the row arrives; arrows under the
 * row step a card at a time, and a sideways swipe scrolls the row, not the page.
 */
export function Reel({ children }) {
  const section = useRef(null);
  const viewport = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useIsoLayoutEffect(() => {
    if (!section.current || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-reel-card]",
        { y: 110, rotation: (i) => (i - 2) * 4, autoAlpha: 0 },
        { y: 0, rotation: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: section.current, start: "top 96%", once: true } },
      );
    }, section);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation();
    };
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    onScroll();
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const step = (dir) => {
    const el = viewport.current;
    const card = el?.querySelector("[data-reel-card]");
    if (el && card) el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
  };

  return (
    <div ref={section}>
      <div ref={viewport} className="-mx-5 snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8 lg:-mx-12 lg:scroll-px-12 lg:px-12 xl:-mx-16 xl:scroll-px-16 xl:px-16">
        <div className="flex w-max gap-3 md:gap-4">{children}</div>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous"
          disabled={edges.start}
          className="grid size-10 place-items-center rounded-full text-ink transition-all hover:bg-card hover:ring-1 hover:ring-line disabled:opacity-30"
        >
          <ArrowLeft size={18} strokeWidth={1.6} />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next"
          disabled={edges.end}
          className="grid size-10 place-items-center rounded-full text-ink transition-all hover:bg-card hover:ring-1 hover:ring-line disabled:opacity-30"
        >
          <ArrowRight size={18} strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}

/* ───────────────────────── hover list ───────────────────────── */

/**
 * Rows of projects. On a desktop pointer, a preview of the row's photo
 * follows the cursor and swaps as you move between rows; on touch screens
 * each row shows its own thumbnail instead.
 *
 * `items` are { href, title, meta: [string], photo }.
 */
export function HoverList({ items }) {
  const wrap = useRef(null);
  const preview = useRef(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = wrap.current;
    const card = preview.current;
    if (!el || !card || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    gsap.set(card, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(card, "x", { duration: 0.55, ease: "power3" });
    const yTo = gsap.quickTo(card, "y", { duration: 0.55, ease: "power3" });
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={wrap} className="relative" onPointerLeave={() => setActive(-1)}>
      <div
        ref={preview}
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute left-0 top-0 z-20 hidden aspect-[4/5] w-[240px] overflow-hidden xl:w-[320px] rounded-[16px] shadow-[0_30px_60px_-25px_rgba(0,0,0,.55)] transition-[opacity,scale] duration-300 lg:block",
          active >= 0 ? "scale-100 opacity-100" : "scale-75 opacity-0",
        )}
      >
        {items.map((it, i) => (
          <Image key={it.href} src={it.photo.src} alt="" fill sizes="320px" className={cx("object-cover transition-opacity duration-300", active === i ? "opacity-100" : "opacity-0")} />
        ))}
      </div>
      <ul className="border-t border-line">
        {items.map((it, i) => (
          <li key={it.href}>
            <Link
              href={it.href}
              onPointerEnter={() => setActive(i)}
              className="group grid grid-cols-[72px_1fr] items-center gap-4 border-b border-line py-5 md:grid-cols-[48px_1fr_auto] md:gap-6 md:py-7 xl:grid-cols-[72px_1fr_auto] xl:py-9"
            >
              <span className="relative aspect-square overflow-hidden rounded-[12px] md:hidden">
                <Image src={it.photo.src} alt="" fill sizes="72px" className="object-cover" />
              </span>
              <span className="hidden text-[12.5px] tabular-nums text-muted md:block">({String(i + 1).padStart(2, "0")})</span>
              <span>
                <span className="block font-display text-[clamp(1.35rem,3vw,3.4rem)] leading-[1.06] tracking-[-0.035em] text-ink transition-transform duration-500 group-hover:translate-x-2">
                  {it.title}
                </span>
                <span className="mt-2 flex flex-wrap gap-1.5 md:hidden">
                  {it.meta.map((m) => (
                    <span key={m} className="text-[12px] text-muted">
                      {m}
                    </span>
                  ))}
                </span>
              </span>
              <span className="hidden items-center gap-2 md:flex">
                {it.meta.map((m) => (
                  <span key={m} className="rounded-full bg-card px-3 py-1 text-[12px] text-ink-soft ring-1 ring-line">
                    {m}
                  </span>
                ))}
                <span className="ml-2 grid size-10 place-items-center rounded-full bg-card text-ink ring-1 ring-line transition-colors duration-300 group-hover:bg-signal group-hover:text-white group-hover:ring-signal">
                  <ArrowUpRight size={16} strokeWidth={1.9} className="transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────────────────── timeline ───────────────────────── */

/**
 * A vertical list of steps. A red line fills down the left as you scroll,
 * and each number turns red once the line reaches it.
 * `items` are { kicker, title, copy, badge }.
 */
export function Timeline({ items, dark = false }) {
  const ref = useRef(null);
  useIsoLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined;
    const steps = Array.from(ref.current.querySelectorAll("[data-step]"));
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 65%", scrub: 0.5 } });
      steps.forEach((step) => {
        step.removeAttribute("data-on");
        ScrollTrigger.create({
          trigger: step,
          start: "top 68%",
          onEnter: () => step.setAttribute("data-on", ""),
          onLeaveBack: () => step.removeAttribute("data-on"),
        });
      });
    }, ref);
    return () => {
      ctx.revert();
      steps.forEach((step) => step.setAttribute("data-on", ""));
    };
  }, []);
  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className={cx("absolute bottom-6 left-[19px] top-6 w-px", dark ? "bg-white/15" : "bg-line-strong")} />
      <span aria-hidden="true" data-fill className="absolute bottom-6 left-[19px] top-6 w-px origin-top bg-signal" />
      {items.map((it, i) => (
        <li key={it.title} data-step data-on className="group relative grid grid-cols-[40px_1fr] gap-5 pb-4 last:pb-0 md:gap-7">
          <span
            className={cx(
              "relative z-10 mt-5 grid size-10 place-items-center rounded-full text-[12px] tabular-nums transition-colors duration-500",
              dark ? "bg-coal text-white ring-1 ring-white/20" : "bg-card text-ink ring-1 ring-line",
              "group-data-[on]:bg-signal group-data-[on]:text-white group-data-[on]:ring-signal",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className={cx("rounded-[16px] p-6 md:p-7", dark ? "bg-white/[.05] ring-1 ring-white/10" : "bg-card ring-1 ring-line")}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              {it.kicker && <span className={cx("text-[12px]", dark ? "text-white/55" : "text-muted")}>{it.kicker}</span>}
              {it.badge && <span className="rounded-full bg-signal px-3 py-1 text-[11.5px] text-white">{it.badge}</span>}
            </div>
            <h3 className={cx("mt-2 font-display text-[22px] leading-tight tracking-[-0.02em] xl:text-[27px]", dark ? "text-white" : "text-ink")}>{it.title}</h3>
            {it.copy && <p className={cx("mt-2 text-[14.5px] leading-relaxed", dark ? "text-white/60" : "text-ink-soft")}>{it.copy}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

/** Questions as white cards; the open one's plus turns red and rotates. */
export function Faq({ items }) {
  const [open, setOpen] = useState(0);
  const toggle = (i) => {
    setOpen((cur) => (cur === i ? -1 : i));
    window.setTimeout(() => ScrollTrigger.refresh(), 480);
  };
  return (
    <div className="space-y-2.5">
      {items.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div key={q} data-open={isOpen} className="rounded-[14px] bg-card ring-1 ring-line">
            <h3>
              <button type="button" onClick={() => toggle(i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left md:px-6 md:py-5">
                <span className="font-display text-[16.5px] leading-snug tracking-[-0.01em] text-ink md:text-[18px] xl:text-[21px]">{q}</span>
                <span className={cx("grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300", isOpen ? "rotate-45 bg-signal text-white" : "bg-canvas text-ink")}>
                  <Plus size={15} strokeWidth={2} />
                </span>
              </button>
            </h3>
            <div className="disclosure">
              <div>
                <p className="px-5 pb-6 text-[14.5px] leading-relaxed text-ink-soft md:px-6">{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
