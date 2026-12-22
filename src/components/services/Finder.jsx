import Link from "next/link";
import { ArrowSwap, Section, SectionHead } from "@/components/site/ui";
import { paths } from "@/lib/routes";
import { finder } from "@/content/services";

/** "I want to…": plain goals on the left, the service that answers them on the right. */
export default function Finder() {
  return (
    <Section tone="night" className="mt-1.5">
      <SectionHead
        label="Not sure which one"
        dot="bg-lime"
        lead="Start with what"
        tail="you want to happen."
        intro="You do not have to know the technical name. Pick the sentence that sounds like you."
      />
      <ul data-anim="rise" className="mt-10 lg:mt-16">
        {finder.map((f) => (
          <li key={f.goal} className="border-t border-white/15 last:border-b">
            <Link href={paths.service(f.slug)} className="group grid items-center gap-2 py-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_auto] md:gap-8 md:py-7">
              <span className="font-display text-[clamp(1.35rem,2.4vw,2.9rem)] leading-[1.1] tracking-[-0.035em] transition-transform duration-700 ease-[var(--ease)] md:group-hover:translate-x-4">
                {f.goal}
              </span>
              <span className="text-[15.5px] text-white/70 transition-colors duration-500 group-hover:text-white">{f.answer}</span>
              <ArrowSwap up size={22} className="hidden md:block" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
