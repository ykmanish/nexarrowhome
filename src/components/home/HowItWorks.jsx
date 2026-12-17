"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { company, nextSteps } from "@/content/company";
import { caseStudies } from "@/content/work";
import { paths } from "@/lib/routes";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { Button, Label } from "@/components/site/ui";
import { Phone } from "./Phones";

const CHAT = [
  ["us", "Morning! Milestone 3 is live on staging. Approvals now route by budget."],
  ["them", "Looks great. Can anything over €5k go straight to finance?"],
  ["us", "Done. It will be in Friday’s demo, with the change in the log."],
];

/**
 * "Before you commit": what working with us looks like, in the layout of a
 * photo, a phone with a real-feeling project thread, and the steps. The
 * messages pop in one by one as the phone scrolls into view.
 */
export default function HowItWorks() {
  const root = useRef(null);
  const playbook = caseStudies.find((c) => c.slug === "saas-mvp" && c.photo) || caseStudies.find((c) => c.photo);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-msg]"),
        { y: 30, scale: 0.85, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          stagger: 0.45,
          duration: 0.7,
          ease: "back.out(1.8)",
          scrollTrigger: { trigger: el.querySelector("[data-chat]"), start: "top 70%", once: true },
        },
      );
      gsap.fromTo(
        el.querySelector("[data-chat-phone]"),
        { yPercent: 25 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: el.querySelector("[data-chat]"), start: "top bottom", end: "bottom 60%", scrub: 1 } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="gutter py-20 lg:py-28">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)]">
        <div data-anim="fade">
          <Label>Before you commit</Label>
        </div>
        <h2
          data-anim="rise"
          className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.035em] text-ink"
        >
          Know exactly what happens, <span className="text-ink/40 dark:text-ink/50">from the first call to your first working demo.</span>
        </h2>
      </div>

      <div className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-[1fr_1fr_1.05fr] lg:items-stretch">
        <Link
          href={paths.work}
          data-anim="card"
          className="group relative min-h-[420px] overflow-hidden rounded-[var(--radius-card)] text-white"
        >
          <Image src={playbook.photo.src} alt={playbook.photo.alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
            <span className="font-display text-[24px] leading-[1.1] tracking-[-0.02em]">
              See how we would
              <br />
              build yours.
            </span>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#0d0d0d] transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </span>
          </span>
        </Link>

        <div data-chat data-anim="card" className="relative min-h-[420px] overflow-hidden rounded-[var(--radius-card)] bg-mist">
          <div data-chat-phone className="absolute left-1/2 top-10 w-[78%] max-w-[300px] -translate-x-1/2">
            <Phone className="h-[520px]">
              <div className="h-full bg-gradient-to-b from-[#e9f8c4] via-[#fafaf7] to-[#fafaf7] px-3 pt-6">
                <p className="text-center text-[11px] text-black/45">#project-approvals · Friday</p>
                <div className="mt-4 space-y-3">
                  {CHAT.map(([who, text], i) => (
                    <p
                      key={i}
                      data-msg
                      className={
                        who === "us"
                          ? "w-[88%] rounded-[16px] rounded-bl-[4px] bg-[#0d0d0d] px-3 py-2.5 text-[12px] leading-snug text-white"
                          : "ml-auto w-[80%] rounded-[16px] rounded-br-[4px] bg-white px-3 py-2.5 text-[12px] leading-snug text-[#0d0d0d] shadow-sm"
                      }
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            </Phone>
          </div>
        </div>

        <div data-anim="rise" className="flex flex-col justify-center p-2 lg:p-6">
          <p className="text-[18.5px] leading-relaxed text-ink">
            No black box. One founder-led team, one thread, and working software on a staging link every week.
          </p>
          <ul className="mt-7 space-y-4">
            {nextSteps.map(([t, c]) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lime text-lime-ink">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                <span className="text-[16.5px] leading-snug text-ink-soft">
                  <span className="text-ink">{t}.</span> {c}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex items-center gap-2">
            <Button href={paths.contact} variant="ink">
              Start with a call
            </Button>
            <span className="text-[14px] text-muted">Reply {company.reply}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
