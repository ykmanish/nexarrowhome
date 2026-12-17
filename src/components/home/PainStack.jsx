"use client";

import { useEffect, useRef } from "react";
import { FileSpreadsheet, Inbox, Puzzle, Repeat, TrendingDown } from "lucide-react";
import { paths } from "@/lib/routes";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { Button, Heading, Label } from "@/components/site/ui";

const PAINS = [
  {
    Icon: FileSpreadsheet,
    title: "The spreadsheet nobody dares to touch",
    note: "Half the business runs on one file, and only one person knows how it works.",
    artifact: "orders_final_v7.xlsx",
  },
  {
    Icon: Inbox,
    title: "Approvals lost in inboxes",
    note: "Urgent requests get chased by phone, and nobody can say who signed off on what.",
    artifact: "Re: Fwd: who approved this?",
  },
  {
    Icon: Repeat,
    title: "The same data, typed twice",
    note: "From email to CRM to ERP, by hand, every single day. Mistakes included.",
    artifact: "Re-typing into the CRM",
  },
  {
    Icon: Puzzle,
    title: "Tools bent around your work",
    note: "Off-the-shelf software forces the workflow to fit it, instead of the other way round.",
    artifact: "7 tabs, 4 logins",
  },
  {
    Icon: TrendingDown,
    title: "It breaks as you grow",
    note: "What held together at ten records a day stops holding at a thousand.",
    artifact: "Monday: 214 unread",
  },
];

/**
 * "Sound familiar?": the pains, as cards that stack on top of each other as
 * the page scrolls. Each card that gets covered sinks back and dims, so the
 * pile grows heavier, which is the point. The heading stays put beside it.
 */
export default function PainStack() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray("[data-pain]", el);
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.fromTo(
          card.firstElementChild,
          { scale: 1, rotate: 0, filter: "brightness(1)" },
          {
            scale: 0.9 + i * 0.015,
            filter: "brightness(0.94)",
            rotate: i % 2 ? 1.5 : -1.5,
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 30%", scrub: true },
          },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="gutter py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div data-anim="fade">
            <Label>Sound familiar?</Label>
          </div>
          <Heading lead="If this is your Monday," tail="we should talk." className="mt-6" />
          <p data-anim="rise" className="mt-6 max-w-md text-[17.5px] leading-relaxed text-ink-soft">
            Most teams that call us are not failing. Their tools simply stopped fitting how the business works. If two
            of these ring true, half an hour with us will save you weeks.
          </p>
          <div data-anim="rise" className="mt-8">
            <Button href={paths.contact}>Tell us what is broken</Button>
          </div>
        </div>

        <ol className="relative">
          {PAINS.map(({ Icon, title, note, artifact }, i) => (
            <li key={title} data-pain className="sticky pb-6" style={{ top: `${128 + i * 22}px` }}>
              <article className="flex min-h-[260px] flex-col justify-between rounded-[var(--radius-card)] bg-mist p-7 ring-1 ring-line will-change-transform sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-paper text-ink ring-1 ring-line">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-[15px] text-muted">{String(i + 1).padStart(2, "0")} / 05</span>
                </div>
                <div className="mt-10">
                  <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.08] tracking-[-0.03em] text-ink">{title}</h3>
                  <p className="mt-3 max-w-[46ch] text-[16.5px] leading-relaxed text-ink-soft">{note}</p>
                  <span className="mt-5 inline-flex rounded-full bg-paper px-3.5 py-1.5 font-mono text-[13px] text-ink-soft ring-1 ring-line">
                    {artifact}
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
