import { Check } from "lucide-react";
import { engagements } from "@/content/company";
import { paths } from "@/lib/routes";
import { Button, SectionHead, Section, cx } from "@/components/site/ui";

const LOOK = [
  { card: "bg-mist text-ink", soft: "text-ink-soft", tick: "bg-paper", button: "ink", tag: "bg-paper text-ink" },
  { card: "bg-accent text-[#0b0c10]", soft: "text-[#0b0c10]", tick: "bg-[#0b0c10] text-white", button: "white", tag: "bg-[#0b0c10] text-white" },
  { card: "bg-[#0b0c10] text-white dark:bg-stone", soft: "text-white/75", tick: "bg-white/15", button: "white", tag: "bg-white/15 text-white" },
];

/** Three ways to begin, smallest first, with the terms written out. */
export default function Engagements() {
  return (
    <Section tone="card" id="ways-to-start">
      <SectionHead
        label="Ways to start"
        lead="Begin small {ball} or"
        tail="go all the way."
        intro="Every option comes with a written scope, a fixed price and a contract. You decide how much to trust us with first."
      />
      <ul data-anim="rise" data-stagger className="mt-10 grid gap-3 md:gap-4 lg:mt-16 lg:grid-cols-3">
        {engagements.map((e, i) => {
          const look = LOOK[i];
          return (
            <li key={e.name} className={cx("flex min-h-[480px] flex-col rounded-3xl p-6 md:p-8", look.card)}>
              <div className="flex items-center justify-between gap-4">
                <span className={cx("rounded-full px-3.5 py-2 text-[13.5px] leading-none", look.tag)}>{e.tag}</span>
                <span className={cx("font-display text-[1.05rem]", look.soft)}>0{i + 1}</span>
              </div>
              <h3 className="mt-14 font-display text-[clamp(1.8rem,2.6vw,3.1rem)] leading-[1.04] tracking-[-0.035em] lg:mt-24">{e.name}</h3>
              <p className={cx("mt-4 text-[16px] leading-relaxed", look.soft)}>{e.copy}</p>
              <ul className="mt-7 space-y-3">
                {e.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px] leading-snug">
                    <span className={cx("-mt-0.5 grid size-6 shrink-0 place-items-center rounded-full", look.tick)}>
                      <Check size={12} strokeWidth={2} aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <Button href={paths.contact} variant={look.button} wide>
                  {e.cta}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
