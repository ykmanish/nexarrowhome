import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/content/services";
import { caseStudies, getCaseStudy } from "@/content/work";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { cx } from "@/components/site/ui";
import { PHOTOS, SERVICE_LOOK, photoOf } from "@/components/v2/data";
import { Timeline } from "@/components/v2/motion";
import { CardGrid, CoalPanel, FactPills, HeroPhoto, NextLink, PageHero, PillRow, Statement, sectorOf } from "@/components/v2/sections";
import { ArrowDot, BookButton, Rail, Section, SectionHead, TextLink, Title, pad } from "@/components/v2/ui";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  return cs ? v2Meta({ ...cs.seo, path: paths.caseStudy(cs.slug), type: "article" }) : {};
}

const APPROACH_ICONS = ["search", "branch", "flow", "rocket", "shield", "data"];
const BUILD_ICONS = ["file", "flow", "shield", "data", "demo", "chat", "cloud"];
const ALT_PHOTOS = [PHOTOS.office, PHOTOS.laptop, PHOTOS.whiteboard, PHOTOS.coding, PHOTOS.servers];

/**
 * One playbook in numbered chapters: situation, approach, what gets built,
 * the week by week timeline with payments, the outcome it is designed for,
 * and what happens after launch. Figures on a playbook are design goals, and say so.
 */
export default async function V2Playbook({ params }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const index = caseStudies.indexOf(cs);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const service = services.find((s) => s.slug === cs.service);
  const icon = SERVICE_LOOK[cs.service]?.icon || "flow";

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "Playbooks", href: v2.work }, { label: sectorOf(cs) }]}
        badge={cs.concept ? `Playbook · ${cs.sector}` : `Client project · ${cs.sector}`}
        lines={[[cs.title, { tiles: [[icon, "signal"]] }]]}
        intro={cs.summary}
        actions={<BookButton>Talk about a project like this</BookButton>}
        proof={<TextLink href={v2.work}>All playbooks</TextLink>}
      >
        <FactPills
          facts={[
            [cs.concept ? "Typical client" : "Client", cs.client],
            ["Engagement", cs.offer],
            ["Duration", cs.duration],
            ["Team", cs.team],
          ]}
        />
        <HeroPhoto photo={photoOf(cs)} />
      </PageHero>

      <Statement label="The situation" index={1} text={cs.problem.lead} muted={cs.situation[0]} photo={ALT_PHOTOS[index % ALT_PHOTOS.length]}>
        {cs.situation.slice(1).map((p) => (
          <p key={p} data-anim="rise" className="mt-8 max-w-2xl text-[14.5px] leading-relaxed text-ink-soft">
            {p}
          </p>
        ))}
        <ul data-stagger data-anim="rise" className="mt-10 grid gap-3 sm:grid-cols-2">
          {cs.problem.points.map((pt, i) => (
            <li key={pt} className="flex items-start gap-3 rounded-[14px] bg-card p-4 text-[14px] leading-relaxed text-ink ring-1 ring-line">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-signal text-[11px] text-white">{i + 1}</span>
              {pt}
            </li>
          ))}
        </ul>
      </Statement>

      <Section id="approach">
        <SectionHead label="The approach" index={2} title="Decisions made" muted="before any code" />
        <CardGrid className="mt-12" cols={cs.approach.length === 4 ? 4 : 3} dark={0} items={cs.approach.map((a, i) => ({ icon: APPROACH_ICONS[i % APPROACH_ICONS.length], title: a.title, copy: a.copy }))} />
      </Section>

      <Section id="build">
        <SectionHead label="What gets built" index={3} title={`${cs.build.length} parts,`} muted="one system" />
        <CardGrid className="mt-12" dark={0} items={cs.build.map((b, i) => ({ icon: BUILD_ICONS[i % BUILD_ICONS.length], kicker: `Part ${pad(i + 1)}`, title: b.title, copy: b.copy }))} />
      </Section>

      <Section id="timeline" className="pt-0 lg:pt-0">
        <CoalPanel>
          <Rail label="How it ships" index={4} light />
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Title light anim={false} muted="and when you pay.">
                Week by week,
              </Title>
              <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-white/60">Payments fall due against working software, never ahead of it.</p>
            </div>
            <Timeline dark items={cs.timeline.map((t) => ({ kicker: t.when, title: t.title, copy: t.copy, badge: t.payment }))} />
          </div>
        </CoalPanel>
      </Section>

      <Section id="outcome">
        <SectionHead label="The outcome it is designed for" index={5} title="What should" muted="change" />
        <div className="mt-12 grid gap-3 lg:grid-cols-[1.1fr_1fr]">
          <div data-anim="rise" className="flex flex-col justify-between rounded-[14px] bg-card p-7 ring-1 ring-line md:p-9">
            <div>
              <p className="text-[12.5px] text-muted">{cs.metric.label}</p>
              <p className="mt-4 font-display text-[clamp(2.8rem,6vw,6.4rem)] leading-[0.95] tracking-[-0.045em] text-signal">{cs.metric.value}</p>
            </div>
            <div className="mt-10 space-y-4">
              {cs.outcome.map((p) => (
                <p key={p} className="text-[14.5px] leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div data-stagger data-anim="rise" className="grid gap-3">
            {cs.outcomes.map((o, i) => (
              <div key={o.label} className={cx("flex items-end justify-between gap-6 rounded-[14px] p-6", i === 0 ? "bg-coal text-white dark:ring-1 dark:ring-white/10" : "bg-card text-ink ring-1 ring-line")}>
                <div>
                  <p className="font-display text-[36px] leading-none tracking-[-0.04em]">{o.value}</p>
                  <p className={cx("mt-2 text-[14px]", i === 0 ? "text-white/65" : "text-ink-soft")}>{o.label}</p>
                </div>
                {cs.concept && <span className={cx("shrink-0 rounded-full px-2.5 py-1 text-[11px]", i === 0 ? "bg-signal text-white" : "bg-canvas text-ink-soft")}>Design goal</span>}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Statement label="After launch" index={6} text={cs.after}>
        <p className="mt-10 text-[12px] text-muted">Built with</p>
        <PillRow items={cs.stack} className="mt-3" />
        {service && (
          <Link href={v2.service(service.slug)} className="group mt-8 flex max-w-md items-center justify-between gap-4 rounded-[14px] bg-card p-4 ring-1 ring-line">
            <span>
              <span className="block text-[12px] text-muted">Service</span>
              <span className="block text-[15px] text-ink">{service.name}</span>
            </span>
            <ArrowDot tone="signal" />
          </Link>
        )}
        {cs.concept && (
          <p className="mt-12 border-t border-line pt-6 text-[13px] text-muted">
            A playbook for a common problem, with a typical client and design-goal figures. Not a past client project.
          </p>
        )}
      </Statement>

      <NextLink href={v2.caseStudy(next.slug)} label="Next playbook" title={next.title} photo={photoOf(next)} />
    </>
  );
}
