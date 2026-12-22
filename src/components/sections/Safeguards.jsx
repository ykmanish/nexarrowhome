import { CalendarCheck, FileSignature, GitBranch, Lock, MessageCircle, Wallet } from "lucide-react";
import { safeguards } from "@/content/company";
import { SectionHead, Section } from "@/components/site/ui";

const ICONS = [FileSignature, Lock, Wallet, GitBranch, CalendarCheck, MessageCircle];

/** Six doubts a careful buyer has, each answered by something we do every time. */
export default function Safeguards() {
  return (
    <Section className="pb-12 md:pb-16 lg:pb-20" id="safeguards">
      <SectionHead
        label="How we keep you safe"
        lead="Nothing left {cloud}"
        tail="to good faith."
        intro="Trust is easier when it is written down. These six things are the same in every project, whatever its size."
      />
      <ul data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 sm:grid-cols-2 md:-mx-5 md:gap-5 lg:mt-16 lg:grid-cols-3">
        {safeguards.map((s, i) => {
          const Icon = ICONS[i];
          return (
            <li key={s.title} className="flex min-h-[230px] flex-col justify-between gap-10 rounded-[1.75rem] bg-paper p-6 md:rounded-4xl md:p-8 lg:min-h-[290px]">
              <Icon size={26} strokeWidth={1.3} aria-hidden="true" className="text-accent" />
              <span>
                <h3 className="font-display text-[clamp(1.4rem,1.8vw,2.1rem)] leading-[1.08] tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">{s.copy}</p>
              </span>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
