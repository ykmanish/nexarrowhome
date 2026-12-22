import Link from "next/link";
import { paths } from "@/lib/routes";
import { ArrowSwap, Chip, GROUND_TEXT, Ground, SectionHead, Section, Sprite, cx } from "@/components/site/ui";
import OfficeHours from "@/components/sections/OfficeHours";

const PLACES = [
  { href: paths.tallinn, title: "Tallinn and Estonia", copy: "Local payments, languages and sign-in, with an Estonian contract.", ground: "sky", sprite: "pin" },
  { href: paths.europe, title: "All of Europe", copy: "Many languages, one set of rules, one team that knows them.", ground: "green", sprite: "globe" },
];

/** Where we are, whose hours we keep, and the two pages for local visitors. */
export default function Europe() {
  return (
    <Section className="pb-10 md:pb-14 lg:pb-16">
      <SectionHead
        label="Where we work"
        lead="At home in Tallinn, {cloud}"
        tail="at work all over Europe."
        intro="We are an EU company that works online. Calls and demos happen in your business hours, not ours."
      />
      <div className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:grid-cols-2 md:gap-5 lg:mt-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div data-anim="rise" className="flex flex-col justify-center rounded-[1.75rem] bg-paper p-5 md:col-span-2 md:rounded-4xl md:p-8 lg:col-span-1 lg:p-10">
          <OfficeHours />
        </div>
        {PLACES.map((p, i) => (
          <Link
            key={p.href}
            href={p.href}
            data-anim="rise"
            data-anim-delay={0.08 * (i + 1)}
            className={cx(
              "group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 md:min-h-[480px] md:rounded-4xl md:p-7",
              GROUND_TEXT[p.ground],
            )}
          >
            <Ground name={p.ground} tall veil="bottom" />
            <Sprite
              name={p.sprite}
              className="absolute left-1/2 top-[40%] w-[68%] max-w-[300px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-1000 ease-[var(--ease)] group-hover:-translate-y-[56%] group-hover:rotate-[4deg]"
            />
            <Chip tone="white" className="relative w-fit">
              {p.sprite === "pin" ? "Our home" : "Our market"}
            </Chip>
            <span className="relative">
              <span className="flex items-end justify-between gap-4">
                <span className="font-display text-[clamp(1.5rem,1.9vw,2.2rem)] leading-[1.06] tracking-[-0.03em]">{p.title}</span>
                <ArrowSwap up size={22} />
              </span>
              <span className="mt-3 block text-[15px] leading-relaxed">{p.copy}</span>
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
