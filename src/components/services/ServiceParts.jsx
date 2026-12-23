import Link from "next/link";
import { Check } from "lucide-react";
import { paths } from "@/lib/routes";
import { ArrowSwap, Art, Button, Chip, Heading, Label, Section, SectionHead, Statement, cx } from "@/components/site/ui";

/** What the service is for: the result it aims at, then the explanation and the tools. */
export function Overview({ service: s }) {
  return (
    <Section className="pb-12 md:pb-16 lg:pb-20">
      <Label as="h2">The goal</Label>
      <Statement className="mt-7 lg:mt-9" lead={s.outcome} />
      <div className="-mx-2.5 mt-14 grid gap-8 md:-mx-5 lg:mt-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
        <div data-anim="clip" className="relative aspect-square overflow-hidden rounded-[1.75rem] md:aspect-[1.35] md:rounded-4xl lg:aspect-auto lg:min-h-[640px]">
          <div data-scrub="zoom" className="absolute inset-0">
            <Art name={s.art} alt={`${s.name}, example`} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-12 px-2.5 md:px-5 lg:py-6 lg:pl-0">
          <div data-anim="rise" data-stagger className="space-y-6 text-[17px] leading-relaxed text-ink-soft lg:text-[18px]">
            {s.body.map((p, i) => (
              <p key={p} className={i === 0 ? "text-ink" : undefined}>
                {p}
              </p>
            ))}
          </div>
          <div data-anim="rise">
            <h3 className="font-sans text-[14px] text-muted">Built with</h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {s.stack.flatMap((line) => line.split(" · ")).map((t) => (
                <li key={t}>
                  <Chip>{t}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Everything in the price, as one long readable list on a white card. */
export function Included({ service: s }) {
  return (
    <Section tone="card">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-anim="fade">
            <Label>Included</Label>
          </div>
          <Heading className="mt-6 lg:mt-8" lead="All of this," tail="in one price." />
          <p data-anim="rise" className="mt-6 max-w-[24rem] text-[16.5px] leading-relaxed text-ink-soft">
            Your quote lists every item by name. If you do not need one of them, we take it out.
          </p>
          <div data-anim="rise" className="mt-7">
            <Button href={paths.contact}>Ask for a price</Button>
          </div>
        </div>
        <ul data-anim="rise" data-stagger>
          {s.includes.map((item) => (
            <li key={item} className="flex items-center gap-5 border-t border-line py-5 last:border-b md:py-6">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-accent-ink">
                <Check size={14} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="font-display text-[clamp(1.2rem,1.9vw,2.3rem)] leading-[1.12] tracking-[-0.03em]">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

const TILE = ["bg-paper", "bg-accent text-[#0b0c10]", "bg-paper", "bg-paper", "bg-paper", "bg-[#0b0c10] text-white dark:bg-stone"];

/** The six things that exist at the end. */
export function Deliverables({ service: s }) {
  return (
    <Section className="pb-12 md:pb-16 lg:pb-20">
      <SectionHead
        label="What you get"
        lead="Six things {ball} you"
        tail="can hold us to."
        intro="Each one is finished, handed over and yours to keep. They are listed in the contract, not only on this page."
      />
      <ol data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 sm:grid-cols-2 md:-mx-5 md:gap-5 lg:mt-16 lg:grid-cols-3">
        {s.deliverables.map((d, i) => (
          <li key={d.title} className={cx("flex min-h-[250px] flex-col justify-between gap-10 rounded-[1.75rem] p-6 md:rounded-4xl md:p-8 lg:min-h-[320px]", TILE[i % TILE.length])}>
            <span className="font-display text-[1.05rem] opacity-60">0{i + 1}</span>
            <span>
              <h3 className="font-display text-[clamp(1.5rem,2vw,2.4rem)] leading-[1.06] tracking-[-0.035em]">{d.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed opacity-80">{d.copy}</p>
            </span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** A plan for a typical project with this service. */
export function RelatedPlaybooks({ items }) {
  if (items.length === 0) return null;
  return (
    <Section className="pb-10 md:pb-14 lg:pb-16">
      <SectionHead
        label="Playbook"
        lead="What such a {dash} project"
        tail="looks like from inside."
        intro="A complete example plan with weeks, steps and goals. It shows how we work and is not a client case study."
      />
      <ul className="-mx-2.5 mt-10 space-y-3 md:-mx-5 md:space-y-5 lg:mt-16">
        {items.map((p) => (
          <li key={p.slug} data-anim="rise">
            <Link href={paths.caseStudy(p.slug)} className="group grid gap-3 rounded-[1.75rem] bg-paper p-3 md:rounded-4xl lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              <span className="relative block aspect-[1.3] overflow-hidden rounded-[1.25rem] md:rounded-3xl lg:aspect-auto lg:min-h-[460px]">
                <Art name={p.art} shape="card" sizes="(min-width: 1024px) 50vw, 100vw" className="transition-transform duration-1000 ease-[var(--ease)] group-hover:scale-[1.04]" />
              </span>
              <span className="flex flex-col justify-between gap-12 p-3 md:p-5 lg:p-8">
                <span className="flex flex-wrap gap-1.5">
                  <Chip tone="mist">{p.sector}</Chip>
                  <Chip tone="mist">{p.duration}</Chip>
                </span>
                <span>
                  <h3 className="font-display text-[clamp(1.7rem,2.9vw,3.5rem)] leading-[1.04] tracking-[-0.04em]">{p.title}</h3>
                  <span className="mt-4 block max-w-[32rem] text-[16.5px] leading-relaxed text-ink-soft">{p.summary}</span>
                  <span className="mt-7 inline-flex items-center gap-2.5 text-[15.5px]">
                    <span className="link-line">Read the plan</span>
                    <ArrowSwap up size={16} />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** The next services in the list, so no page is a dead end. */
export function MoreServices({ items, label = "More services", lead = "Often built {web}", tail = "together with it." }) {
  return (
    <Section className="pb-10 md:pb-14 lg:pb-16">
      <SectionHead
        label={label}
        lead={lead}
        tail={tail}
        action={
          <Button href={paths.services} variant="outline">
            All services
          </Button>
        }
      />
      <ul data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:grid-cols-3 md:gap-5 lg:mt-16">
        {items.map((s) => (
          <li key={s.slug}>
            <Link href={paths.service(s.slug)} className="group flex h-full flex-col rounded-[1.75rem] bg-paper p-3 md:rounded-4xl">
              <span className="relative block aspect-[1.25] overflow-hidden rounded-[1.25rem] md:rounded-3xl">
                <Art name={s.art} shape="card" sizes="(min-width: 768px) 32vw, 100vw" className="transition-transform duration-1000 ease-[var(--ease)] group-hover:scale-[1.05]" />
              </span>
              <span className="flex flex-1 flex-col justify-between gap-6 px-3 pb-3 pt-6 md:px-4 md:pb-4">
                <span>
                  <h3 className="font-display text-[clamp(1.35rem,1.75vw,2.1rem)] leading-[1.1] tracking-[-0.03em]">{s.name}</h3>
                  <span className="mt-2.5 block text-[15px] leading-relaxed text-ink-soft">{s.copy}</span>
                </span>
                <ArrowSwap up size={20} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
