import Link from "next/link";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import StepsTrack from "@/components/sections/StepsTrack";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { ART_SPRITE, Art, Button, Chip, GROUND_TEXT, Ground, Heading, Label, RoundArrow, Section, SectionHead, Statement, cx } from "@/components/site/ui";
import { getService } from "@/content/services";
import { caseStudies, getCaseStudy } from "@/content/work";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { playbook } from "@/lib/schema";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return pageMeta({ ...cs.seo, path: paths.caseStudy(cs.slug), type: "article", section: "Playbooks", tags: cs.seo.keywords });
}

const GOAL_TILE = ["bg-accent text-[#0b0c10]", "bg-paper", "bg-[#0b0c10] text-white dark:bg-stone"];

/**
 * One playbook as a story: who it is for, what is wrong, how we would think
 * about it, what we would build, the weeks and payments, what it aims for,
 * and what happens after launch.
 */
export default async function PlaybookPage({ params }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const service = getService(cs.service);
  const next = caseStudies[(caseStudies.indexOf(cs) + 1) % caseStudies.length];
  const white = GROUND_TEXT[cs.ground] === "text-white";
  const nextWhite = GROUND_TEXT[next.ground] === "text-white";

  return (
    <>
      <JsonLd data={playbook(cs, service)} />
      <PageHero
        ground={cs.ground}
        sprite={ART_SPRITE[cs.art]}
        crumbs={[{ label: "Playbooks", href: paths.work }, { label: cs.sector }]}
        lead={cs.title}
        intro={cs.summary}
        size="long"
      >
        <BookCall variant={white ? "white" : "dark"}>Talk about yours</BookCall>
      </PageHero>

      {/* The facts, and what this page is */}
      <Section tone="card" className="mt-1.5">
        <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [cs.concept ? "Typical client" : "Client", cs.client],
            ["Way of working", cs.offer],
            ["Length", cs.duration],
            ["Team", cs.team],
          ].map(([k, v]) => (
            <div key={k} className="border-t border-line pt-5">
              <dt className="text-[14px] text-muted">{k}</dt>
              <dd className="mt-2.5 font-display text-[clamp(1.15rem,1.4vw,1.6rem)] leading-[1.2] tracking-[-0.02em]">{v}</dd>
            </div>
          ))}
        </dl>
        {cs.concept && (
          <p className="mt-10 max-w-[44rem] text-[15px] leading-relaxed text-muted">
            This is an example plan. The client is typical, not a real company, and the figures are goals we would design for.
          </p>
        )}
      </Section>

      {/* Situation */}
      <Section className="pb-12 md:pb-16 lg:pb-20">
        <Label as="h2">The situation</Label>
        <Statement className="mt-7 !text-[clamp(1.45rem,2.9vw,3.5rem)] !leading-[1.16] lg:mt-9" lead={cs.situation[0]} />
        {cs.situation.slice(1).map((p) => (
          <p key={p} data-anim="rise" className="mt-8 max-w-[44rem] text-[17.5px] leading-relaxed text-ink-soft lg:mt-12">
            {p}
          </p>
        ))}
      </Section>

      {/* Problem */}
      <Section tone="night">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <div data-anim="fade">
              <Label dot="bg-lime">The problem</Label>
            </div>
            <Heading className="mt-6 lg:mt-8" lead={cs.problem.lead} />
          </div>
          <ul data-anim="rise" data-stagger className="lg:pt-14">
            {cs.problem.points.map((p) => (
              <li key={p} className="flex items-start gap-5 border-t border-white/15 py-5 last:border-b md:py-6">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-white/12">
                  <X size={14} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="text-[17px] leading-relaxed lg:text-[18.5px]">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Approach */}
      <Section className="pb-12 md:pb-16 lg:pb-20">
        <SectionHead label="The approach" lead="How we would {arrow} think" tail="before we build." intro="Four decisions that shape everything that comes after them." />
        <ol className="mt-10 lg:mt-16">
          {cs.approach.map((a, i) => (
            <li key={a.title} data-anim="rise" className="grid gap-4 border-t border-line-strong py-8 md:grid-cols-[minmax(0,0.34fr)_minmax(0,1fr)_minmax(0,0.9fr)] md:gap-8 md:py-10">
              <span className="font-display text-[clamp(2.4rem,4.4vw,5rem)] leading-[0.8] tracking-[-0.055em] text-accent">0{i + 1}</span>
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.9rem)] leading-[1.08] tracking-[-0.035em]">{a.title}</h3>
              <p className="text-[16.5px] leading-relaxed text-ink-soft">{a.copy}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Build */}
      <Section tone="card">
        <SectionHead
          label="What we would build"
          lead="The parts {dash}"
          tail="that do the work."
          action={
            service && (
              <Button href={paths.service(service.slug)} variant="outline">
                {service.name}
              </Button>
            )
          }
        />
        <div className="mt-10 grid gap-3 md:gap-4 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div data-anim="clip" className="relative aspect-square overflow-hidden rounded-3xl md:aspect-[1.6] lg:aspect-auto lg:min-h-[560px]">
            <div data-scrub="zoom" className="absolute inset-0">
              <Art name={cs.art} sizes="(min-width: 1024px) 42vw, 100vw" />
            </div>
          </div>
          <ul data-anim="rise" data-stagger className="grid gap-3 sm:grid-cols-2 md:gap-4">
            {cs.build.map((b, i) => (
              <li key={b.title} className={cx("flex min-h-[190px] flex-col justify-between gap-8 rounded-3xl bg-mist p-6", cs.build.length % 2 === 1 && i === cs.build.length - 1 && "sm:col-span-2")}>
                <span className="text-[14px] text-muted">0{i + 1}</span>
                <span>
                  <h3 className="font-display text-[1.45rem] leading-[1.1] tracking-[-0.03em]">{b.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">{b.copy}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <StepsTrack
        label="Week by week"
        lead="The plan,"
        tail="with dates and payments."
        steps={cs.timeline.map((t) => ({ title: t.title, copy: t.copy, when: t.when, tag: t.payment }))}
        action={{ href: paths.approach, label: "How we work" }}
      />

      {/* Goals */}
      <Section className="pb-12 md:pb-16 lg:pb-20">
        <SectionHead
          label={cs.concept ? "What it aims for" : "The result"}
          lead="What good {ball}"
          tail="would look like."
          intro={cs.concept ? "Goals we would agree on before the start and measure after launch." : "Measured after launch."}
        />
        <ul data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:gap-5 lg:mt-16 lg:grid-cols-3">
          {cs.outcomes.map((o, i) => (
            <li key={o.label} className={cx("flex min-h-[260px] flex-col justify-between gap-10 rounded-[1.75rem] p-6 md:rounded-4xl md:p-8 lg:min-h-[380px]", GOAL_TILE[i % 3])}>
              <span className="whitespace-nowrap font-display text-[clamp(3.4rem,6.6vw,8rem)] leading-[0.85] tracking-[-0.055em]">{o.value}</span>
              <span className="max-w-[20rem] text-[16.5px] leading-relaxed">{o.label}</span>
            </li>
          ))}
        </ul>
        <div data-anim="rise" className="mt-12 grid gap-8 text-[17px] leading-relaxed text-ink-soft md:grid-cols-2 lg:mt-16 lg:gap-16">
          {cs.outcome.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      {/* After launch */}
      <Section tone="lime">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <div>
            <Label dot="bg-[#0b0c10]">After launch</Label>
            <Heading as="p" size="sub" className="mt-6 lg:mt-8" lead={cs.after} />
          </div>
          <div>
            <h3 className="font-sans text-[14px]">Built with</h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {cs.stack.map((t) => (
                <li key={t}>
                  <Chip tone="white">{t}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Next */}
      <div className="edge py-1.5 md:py-2.5">
        <Link
          href={paths.caseStudy(next.slug)}
          className={cx("group relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 md:min-h-[520px] md:rounded-4xl md:p-10 lg:p-12", GROUND_TEXT[next.ground])}
        >
          <Ground name={next.ground} tall="phone" veil="corner" imgClassName="transition-transform duration-[1600ms] ease-[var(--ease)] group-hover:scale-[1.04]" />
          <Label className="relative" dot={nextWhite ? "bg-white" : "bg-[#0b0c10]"}>
            Next playbook
          </Label>
          <span className="relative flex items-end justify-between gap-8">
            <span className="max-w-[13em] font-display text-[clamp(2rem,4.9vw,6rem)] leading-[1] tracking-[-0.042em]">{next.title}</span>
            <RoundArrow tone="white" className="size-16 lg:size-28" icon={28} />
          </span>
        </Link>
      </div>
    </>
  );
}
