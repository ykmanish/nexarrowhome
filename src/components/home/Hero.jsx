"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Check, Cloud, Code2, Layers, Play, Sparkles } from "lucide-react";
import { bookingHref, company } from "@/content/company";
import { paths } from "@/lib/routes";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { ArrowChip, cx } from "@/components/site/ui";
import { ApprovalsScreen, AssistantScreen, DashboardScreen, Phone } from "./Phones";

const PROMISES = ["Fixed price", "You own the code", `Reply ${company.reply}`];

/** One masked line of the headline. */
function Line({ children, className = "" }) {
  return (
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
      <span data-hero-line className={cx("block", className)}>
        {children}
      </span>
    </span>
  );
}

/**
 * The opening: a centred promise with the two actions, then three phones on a
 * lime arc showing the kind of software we build.
 *
 * Load: the headline rises line by line, then the phones lift off the arc one
 * after another. Scroll: the arc swells, the side phones fan out and tilt
 * away while the centre phone climbs, as if the stage opens up.
 */
export default function Hero() {
  const root = useRef(null);
  const booking = company.booking || bookingHref;

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return undefined;
    const q = gsap.utils.selector(el);

    const ctx = gsap.context(() => {
      gsap.set(q("[data-intro]"), { autoAlpha: 1 });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(q("[data-hero-pill]"), { y: 20, autoAlpha: 0, scale: 0.9 }, { y: 0, autoAlpha: 1, scale: 1, duration: 1 })
        .fromTo(q("[data-hero-line]"), { yPercent: 120, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.1 }, 0.1)
        .fromTo(q("[data-hero-rise]"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, 0.45)
        .fromTo(q("[data-hero-arc]"), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.8 }, 0.4)
        .fromTo(q("[data-phone-in='c']"), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.6 }, 0.6)
        .fromTo(
          q("[data-phone-in='l'], [data-phone-in='r']"),
          { yPercent: 70, autoAlpha: 0, rotate: 0 },
          { yPercent: 0, autoAlpha: 1, rotate: (i) => (i === 0 ? -8 : 8), duration: 1.6, stagger: 0.08 },
          0.8,
        );

      // Scroll: the stage opens. Outer wrappers carry the scroll motion, inner
      // ones the load-in, so the two never fight over the same transform.
      const st = { trigger: q("[data-stage]")[0], start: "top 75%", end: "bottom top", scrub: 1 };
      gsap.to(q("[data-phone='l']"), { xPercent: -30, rotate: -10, y: 60, ease: "none", scrollTrigger: st });
      gsap.to(q("[data-phone='r']"), { xPercent: 30, rotate: 10, y: 60, ease: "none", scrollTrigger: st });
      gsap.to(q("[data-phone='c']"), { y: -70, scale: 1.05, ease: "none", scrollTrigger: st });
      gsap.to(q("[data-arc-wrap]"), { scale: 1.35, ease: "none", scrollTrigger: st });
      gsap.to(q("[data-hero-copy]"), {
        y: -80,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "40% top", scrub: 1 },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden pt-10 sm:pt-14 lg:pt-16">
      {/* Faint dotted grid behind the copy, fading out. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(rgba(13,13,13,.09)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_50%_30%,#000_20%,transparent_70%)] dark:bg-[radial-gradient(rgba(255,255,255,.08)_1px,transparent_1px)]"
      />

      <div data-hero-copy className="gutter relative flex flex-col items-center text-center">
        <Link
          href={paths.contact}
          data-hero-pill
          data-intro
          className="group inline-flex items-center gap-3 rounded-full bg-paper py-1.5 pl-1.5 pr-1.5 text-[14px] text-ink shadow-[0_8px_30px_-12px_rgba(13,13,13,.25)] ring-1 ring-line"
        >
          <span className="flex -space-x-1.5">
            {[Code2, Layers, Cloud, Sparkles].map((Icon, i) => (
              <span key={i} className="grid size-7 place-items-center rounded-full border-2 border-paper bg-[#0d0d0d] text-lime">
                <Icon size={12} strokeWidth={2} />
              </span>
            ))}
          </span>
          <span className="hidden sm:inline">Four disciplines, one team</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1 text-[13px] text-lime-ink">
            Start a project
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </span>
        </Link>

        <h1 className="mt-8 font-display text-[clamp(2.6rem,6.6vw,6rem)] leading-[1] tracking-[-0.045em] text-ink">
          <Line>Custom software &amp; AI</Line>
          <Line>automation for teams</Line>
          <Line className="text-ink/35 dark:text-ink/45">that outgrew spreadsheets.</Line>
        </h1>

        <p data-hero-rise className="mt-7 max-w-[54ch] text-[18px] leading-relaxed text-ink-soft md:text-[19px]">
          We build the system your business actually runs on, so your team stops re-typing, chasing and
          copy-pasting. Fixed price, weekly demos, and every line of code is yours.
        </p>

        <div data-hero-rise className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={booking}
            {...(company.booking ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-6 pr-1.5 text-[16px] text-paper transition-colors hover:bg-ink-soft"
          >
            Book a free 30-min call
            <ArrowChip className="bg-lime text-lime-ink" size="size-10" />
          </a>
          <Link
            href={paths.work}
            className="group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-mist px-6 text-[16px] text-ink ring-1 ring-line transition-colors hover:bg-stone"
          >
            <Play size={14} className="fill-current transition-transform duration-300 group-hover:scale-125" />
            See how we build
          </Link>
        </div>

        <ul data-hero-rise className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] text-ink-soft">
          {PROMISES.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded-full bg-lime text-lime-ink">
                <Check size={11} strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* The stage: a lime arc and three phones. */}
      <div data-stage className="relative mx-auto mt-16 h-[480px] max-w-[1100px] sm:h-[560px] lg:mt-20 lg:h-[640px]">
        <div data-arc-wrap aria-hidden="true" className="absolute left-1/2 top-[18%] w-[min(1100px,150%)] -translate-x-1/2">
          <div
            data-hero-arc
            data-intro
            className="aspect-square w-full rounded-full bg-[radial-gradient(circle_at_50%_0%,rgba(207,242,127,.8),rgba(207,242,127,.25)_40%,transparent_68%)] ring-1 ring-lime/70"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-paper via-paper/80 to-transparent" />

        <div data-phone="l" className="absolute left-[4%] top-[22%] z-0 hidden w-[230px] origin-bottom sm:block lg:left-[12%] lg:w-[260px]">
          <div data-phone-in="l" data-intro className="origin-bottom">
            <Phone className="h-[480px] lg:h-[530px]">
              <AssistantScreen />
            </Phone>
          </div>
        </div>
        <div data-phone="r" className="absolute right-[4%] top-[22%] z-0 hidden w-[230px] origin-bottom sm:block lg:right-[12%] lg:w-[260px]">
          <div data-phone-in="r" data-intro className="origin-bottom">
            <Phone className="h-[480px] lg:h-[530px]">
              <DashboardScreen />
            </Phone>
          </div>
        </div>
        <div className="absolute left-1/2 top-[4%] z-10 w-[270px] -translate-x-1/2 lg:w-[300px]">
          <div data-phone="c">
            <div data-phone-in="c" data-intro>
              <Phone className="h-[560px] lg:h-[610px]">
                <ApprovalsScreen />
              </Phone>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
