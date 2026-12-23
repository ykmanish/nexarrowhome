import { BarChart3, Bot, CheckCheck, FileText, Inbox, Plug } from "lucide-react";
import CampaignShell from "@/components/landing/CampaignShell";
import FlowDemo from "@/components/landing/FlowDemo";
import HoursCalculator from "@/components/landing/HoursCalculator";
import FAQ from "@/components/sections/FAQ";
import PageHero from "@/components/sections/PageHero";
import StepsTrack from "@/components/sections/StepsTrack";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { Button, Heading, Label, Section, SectionHead } from "@/components/site/ui";
import { bookingHref } from "@/content/company";
import { automate as c } from "@/content/landing";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...c.seo, path: paths.automate });

const ICONS = { inbox: Inbox, file: FileText, check: CheckCheck, chart: BarChart3, bot: Bot, plug: Plug };

/** Campaign page for AI automation: one problem, one estimate, one small first step. */
export default function AutomatePage() {
  return (
    <CampaignShell cta={c.cta} action={c.hero.primary} sprite="phone">
      <JsonLd data={webPage({ path: paths.automate, name: c.seo.title, description: c.seo.description })} />
      <PageHero ground="ink" sprite="spark" eyebrow={c.hero.eyebrow} lead={c.hero.lead} tail={c.hero.tail} intro={c.hero.intro}>
        <BookCall variant="accent">{c.hero.primary}</BookCall>
        <Button href="#estimate" variant="ghost" external>
          {c.hero.secondary}
        </Button>
      </PageHero>

      <Section tone="card" className="mt-1.5">
        <SectionHead label={c.flow.label} lead={c.flow.lead} tail={c.flow.tail} intro={c.flow.intro} />
        <div className="mt-10 lg:mt-16">
          <FlowDemo rows={c.flow.rows} note={c.flow.note} />
        </div>
      </Section>

      <Section className="pb-10 md:pb-14 lg:pb-16">
        <SectionHead label={c.jobs.label} lead={c.jobs.lead} tail={c.jobs.tail} intro={c.jobs.intro} />
        <ul data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 sm:grid-cols-2 md:-mx-5 md:gap-5 lg:mt-16 lg:grid-cols-3">
          {c.jobs.items.map((job) => {
            const Icon = ICONS[job.icon];
            return (
              <li key={job.title} className="flex min-h-[230px] flex-col justify-between gap-10 rounded-[1.75rem] bg-paper p-6 md:rounded-4xl md:p-8 lg:min-h-[290px]">
                <Icon size={26} strokeWidth={1.3} aria-hidden="true" className="text-accent" />
                <span>
                  <h3 className="font-display text-[clamp(1.4rem,1.8vw,2.1rem)] leading-[1.08] tracking-[-0.03em]">{job.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">{job.copy}</p>
                </span>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="card" id="estimate">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Label>{c.calculator.label}</Label>
            <Heading className="mt-6 lg:mt-8" lead={c.calculator.lead} tail={c.calculator.tail} />
            <p data-anim="rise" className="mt-7 max-w-[30rem] text-[17px] leading-relaxed text-ink-soft">
              {c.calculator.copy}
            </p>
          </div>
          <HoursCalculator {...c.calculator} />
        </div>
      </Section>

      <StepsTrack label={c.pilot.label} lead={c.pilot.lead} tail={c.pilot.tail} steps={c.pilot.steps} />

      <Section className="pb-12 md:pb-16 lg:pb-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Label>{c.guardrails.label}</Label>
            <Heading className="mt-6 lg:mt-8" lead={c.guardrails.lead} tail={c.guardrails.tail} />
          </div>
          <dl data-anim="rise" data-stagger>
            {c.guardrails.items.map(([t, d]) => (
              <div key={t} className="border-t border-line-strong py-7 last:border-b md:py-9">
                <dt className="font-display text-[clamp(1.4rem,2vw,2.4rem)] leading-[1.08] tracking-[-0.035em]">{t}</dt>
                <dd className="mt-3 max-w-[36rem] text-[16.5px] leading-relaxed text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <FAQ items={c.faqs} lead="Asked on almost {dash}" tail="every first call." ground="sky" sprite="phone" href={bookingHref} />
    </CampaignShell>
  );
}
