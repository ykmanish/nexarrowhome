import { faqs } from "@/content/company";
import Accordion from "@/components/site/Accordion";
import JsonLd from "@/components/site/JsonLd";
import { GROUND_TEXT, Ground, Heading, Label, RoundArrow, Section, Sprite, cx } from "@/components/site/ui";
import Link from "next/link";
import { faqPage } from "@/lib/schema";
import { paths } from "@/lib/routes";

/**
 * Questions and answers, with the same ones (and only those) marked up for
 * search. `items` are [question, answer] pairs; without them the company-wide
 * list is used. The card beside them leads to the contact page, or to `href`
 * when the reader is already there.
 */
export default function FAQ({
  items,
  limit = 8,
  label = "Questions",
  lead = "Questions, {dash}",
  tail = "answered plainly.",
  ground = "lime",
  sprite = "mail",
  href = paths.contact,
}) {
  const shown = (items || faqs).slice(0, items ? undefined : limit);
  return (
    <Section id="faq" className="pb-10 md:pb-14 lg:pb-16">
      <JsonLd data={faqPage(shown)} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div data-anim="fade">
            <Label>{label}</Label>
          </div>
          <Heading className="mt-6 lg:mt-8" lead={lead} tail={tail} />
          <Link
            data-anim="rise"
            href={href}
            className={cx(
              "group relative -mx-2.5 mt-10 flex min-h-[300px] flex-col justify-between gap-6 overflow-hidden rounded-[1.75rem] p-6 md:-mx-5 md:min-h-[340px] md:rounded-4xl md:p-8 lg:mx-0 lg:mt-14",
              GROUND_TEXT[ground],
            )}
          >
            <Ground name={ground} veil="top" />
            <Sprite
              name={sprite}
              sizes="(min-width: 768px) 240px, 40vw"
              className="absolute right-[7%] top-[9%] w-[45%] max-w-[250px] transition-transform duration-1000 ease-[var(--ease)] group-hover:-translate-y-2.5 md:right-[9%]"
            />
            <span className="relative w-[44%] max-w-[13rem] font-display text-[clamp(1.4rem,1.75vw,2rem)] leading-[1.1] tracking-[-0.03em]">
              Something else on your mind
            </span>
            <RoundArrow tone="ink" className="relative size-14 !bg-[#0b0c10] !text-white" icon={20} />
          </Link>
        </div>
        <div data-anim="fade" className="-mx-2.5 md:-mx-5 lg:mx-0">
          <Accordion items={shown.map(([q, a]) => ({ title: q, body: <p>{a}</p> }))} />
        </div>
      </div>
    </Section>
  );
}
