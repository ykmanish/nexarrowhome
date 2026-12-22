import FAQ from "@/components/sections/FAQ";
import OfficeHours from "@/components/sections/OfficeHours";
import PageHero from "@/components/sections/PageHero";
import { MoreServices } from "@/components/services/ServiceParts";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { Button, GROUND_TEXT, Heading, Label, Section, SectionHead, Statement, cx } from "@/components/site/ui";
import { getService } from "@/content/services";
import { paths } from "@/lib/routes";
import { locationService, webPage } from "@/lib/schema";

const TILE = ["bg-paper", "bg-paper", "bg-accent text-[#0b0c10]", "bg-[#0b0c10] text-white dark:bg-stone", "bg-paper", "bg-paper"];

/** A page for one market: what is particular about it, and why we fit. */
export default function LocationPage({ location: l }) {
  const white = GROUND_TEXT[l.ground] === "text-white";
  const services = l.services.map(getService).filter(Boolean);
  return (
    <>
      <JsonLd data={[webPage({ path: `/${l.slug}`, name: l.seo.title, description: l.seo.description }), locationService(l)]} />
      <PageHero ground={l.ground} sprite={l.sprite} crumbs={[{ label: l.crumb }]} lead={l.lead} tail={l.tail} intro={l.intro} size="long">
        <BookCall variant={white ? "white" : "dark"}>Book a free call</BookCall>
        <Button href={paths.contact} variant={white ? "ghost" : "line"}>
          Ask for a price
        </Button>
      </PageHero>

      <Section className="pb-12 md:pb-16 lg:pb-20">
        <Label as="h2">{l.label}</Label>
        <Statement className="mt-7 lg:mt-9" lead={l.statement.lead} tail={l.statement.tail} />
      </Section>

      <Section className="!pt-0 pb-12 md:pb-16 lg:pb-20">
        <SectionHead label={l.needs.label} lead={l.needs.lead} tail={l.needs.tail} intro={l.needs.intro} />
        <ul data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 sm:grid-cols-2 md:-mx-5 md:gap-5 lg:mt-16 lg:grid-cols-3">
          {l.needs.items.map((n, i) => (
            <li key={n.title} className={cx("flex min-h-[260px] flex-col justify-between gap-10 rounded-[1.75rem] p-6 md:rounded-4xl md:p-8 lg:min-h-[330px]", TILE[i % TILE.length])}>
              <span className="font-display text-[1.05rem] opacity-80">0{i + 1}</span>
              <span>
                <h3 className="font-display text-[clamp(1.45rem,1.9vw,2.3rem)] leading-[1.06] tracking-[-0.035em]">{n.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed opacity-80">{n.copy}</p>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Label>{l.why.label}</Label>
            <Heading className="mb-10 mt-6 lg:mb-16 lg:mt-8" lead={l.why.lead} tail={l.why.tail} />
            <OfficeHours />
          </div>
          <ul data-anim="rise" data-stagger>
            {l.why.points.map(([t, c]) => (
              <li key={t} className="border-t border-line py-7 last:border-b md:py-9">
                <h3 className="font-display text-[clamp(1.4rem,2vw,2.4rem)] leading-[1.08] tracking-[-0.035em]">{t}</h3>
                <p className="mt-3 max-w-[36rem] text-[16.5px] leading-relaxed text-ink-soft">{c}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <MoreServices label="Services" lead="What we build {web}" tail={`for ${l.crumb === "Europe" ? "European" : "Estonian"} companies.`} items={services} />
      <FAQ items={l.faqs} lead="Local questions, {cloud}" tail="straight answers." ground="lime" sprite="mail" />
    </>
  );
}
