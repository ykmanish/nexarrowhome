import Image from "next/image";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { PHOTOS, SERVICE_LOOK, photoOf } from "@/components/v2/data";
import { Timeline } from "@/components/v2/motion";
import { CardGrid, CtaBlock, HeroPhoto, PageHero, PillRow, ServiceCard, Statement, sectorOf } from "@/components/v2/sections";
import { BookButton, Button, Rail, Section, SectionHead, TextLink, Title } from "@/components/v2/ui";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  return s ? v2Meta({ ...s.seo, path: paths.service(s.slug) }) : {};
}

const DELIVERABLE_ICONS = ["search", "rocket", "data", "layers", "cloud", "hand"];

/** One service line: overview, what you hold at the end, how it runs, the playbook that shows it, and the other lines. */
export default async function V2Service({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const look = SERVICE_LOOK[s.slug];
  const playbook = caseStudies.find((c) => c.service === s.slug);
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "Services", href: v2.services }, { label: s.name }]}
        badge={`${s.code} · ${s.short}`}
        lines={[[s.titleLines[0], { tiles: [[look.icon, "signal"]] }], [{ muted: s.titleLines[1] }]]}
        intro={s.subtitle}
        actions={<BookButton>Discuss this service</BookButton>}
        proof={<TextLink href={v2.services}>All services</TextLink>}
      >
        <div className="mt-8 flex justify-center">
          <PillRow items={s.tags} className="justify-center" />
        </div>
        <HeroPhoto photo={look.photo} caption={s.name} />
      </PageHero>

      <Statement label="Overview" index={1} text={s.outcome} muted={s.body[0]} photo={playbook ? photoOf(playbook) : PHOTOS.office}>
        <div data-stagger data-anim="rise" className="mt-10 grid gap-6 border-t border-line pt-8 md:grid-cols-2">
          {s.body.slice(1).map((p) => (
            <p key={p} className="text-[14.5px] leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>
      </Statement>

      <Section id="deliverables">
        <SectionHead label="What you get" index={2} title="Six things you hold" muted="at the end of the project" />
        <CardGrid className="mt-12" dark={1} items={s.deliverables.map((d, i) => ({ icon: DELIVERABLE_ICONS[i % DELIVERABLE_ICONS.length], title: d.title, copy: d.copy }))} />
      </Section>

      <Section id="how">
        <Rail label="How it runs" index={3} />
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Title muted="every one reviewable">Six steps,</Title>
            <p className="mt-8 text-[12px] text-muted">Typical stack</p>
            <PillRow items={s.stack} className="mt-3" />
          </div>
          <Timeline items={s.process.map((p) => ({ title: p.t, copy: p.c }))} />
        </div>
      </Section>

      {playbook && (
        <Section id="playbook">
          <SectionHead label="In practice" index={4} title="See it run," muted="week by week" />
          <div data-anim="rise" className="mt-12 grid gap-6 rounded-[16px] bg-card p-4 ring-1 ring-line md:p-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10">
            <div className="relative min-h-[300px] overflow-hidden rounded-[12px] bg-stone">
              <Image src={photoOf(playbook).src} alt={photoOf(playbook).alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] text-[#111] backdrop-blur-md">Playbook · {sectorOf(playbook)}</span>
            </div>
            <div className="flex flex-col p-2 md:p-4">
              <Title as="h3" size="lg" anim={false}>
                {playbook.title}
              </Title>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">{playbook.summary}</p>
              <dl className="mt-6 grid grid-cols-2 gap-2">
                {[
                  ["Duration", playbook.duration],
                  ["Team", playbook.team],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-[12px] bg-canvas p-4">
                    <dt className="text-[12px] text-muted">{k}</dt>
                    <dd className="mt-1 text-[13.5px] text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto pt-8">
                <Button href={v2.caseStudy(playbook.slug)} tone="dark">
                  Read the playbook
                </Button>
              </div>
            </div>
          </div>
        </Section>
      )}

      <Section id="more">
        <SectionHead label="Other services" index={5} title="The same team," muted="three more lines" action={<TextLink href={v2.services}>All services</TextLink>} />
        <div data-stagger data-anim="rise" className="mt-12 grid gap-3 md:grid-cols-3">
          {others.map((o) => (
            <ServiceCard key={o.slug} s={o} i={services.indexOf(o)} />
          ))}
        </div>
      </Section>

      <CtaBlock />
    </>
  );
}
