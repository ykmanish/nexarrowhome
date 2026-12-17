import Image from "next/image";
import { Check } from "lucide-react";
import { deliveryPath } from "@/content/company";
import { pageSeo } from "@/content/seo";
import { builds, services } from "@/content/services";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { cx } from "@/components/site/ui";
import { SERVICE_LOOK } from "@/components/v2/data";
import { Timeline } from "@/components/v2/motion";
import { CardGrid, CtaBlock, FaqSection, PageHero, PillRow, Pricing, Proof, ServiceCards } from "@/components/v2/sections";
import { BookButton, Button, Rail, Section, SectionHead, Title } from "@/components/v2/ui";

export const metadata = v2Meta({ ...pageSeo.services, path: paths.services });

const BUILD_ICONS = ["flow", "layers", "spark", "cloud"];

/** v2 services: the four cards, each line in detail, what they add up to, the delivery path and how you pay. */
export default function V2Services() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "Services" }]}
        badge="Four service lines, one team"
        lines={[
          [
            "What we build",
            {
              tiles: [
                ["code", "ink"],
                ["layers", "blue"],
                ["spark", "gradient"],
              ],
            },
          ],
          [{ muted: "and how we run it" }],
        ]}
        intro="Four focused service lines covering the full path from product discovery to production operations, all run by the same team."
        actions={<BookButton />}
        proof={<Proof />}
      />

      <ServiceCards index={1} label="Service lines" title="Four lines, run end to end" />

      <Section id="detail">
        <SectionHead label="In detail" index={2} title="Inside each line" intro="What each one covers, what you hold at the end, and the stack we usually reach for." />
        <div className="mt-12 space-y-3">
          {services.map((s, i) => {
            const look = SERVICE_LOOK[s.slug];
            return (
              <article key={s.slug} data-anim="rise" className="grid gap-6 rounded-[16px] bg-card p-4 ring-1 ring-line md:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-10">
                <div data-parallax-scope className={cx("relative min-h-[260px] overflow-hidden rounded-[12px] bg-stone", i % 2 && "lg:order-2")}>
                  <div data-parallax="-0.08" className="absolute inset-x-0 -top-[8%] h-[116%]">
                    <Image src={look.photo.src} alt={look.photo.alt || ""} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] text-[#111] backdrop-blur-md">{s.code}</span>
                </div>
                <div className="flex flex-col p-2 md:p-4">
                  <p className="text-[12.5px] text-muted">{s.short}</p>
                  <Title as="h3" size="lg" className="mt-3" anim={false}>
                    {s.name}
                  </Title>
                  <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-ink-soft">{s.subtitle}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {s.deliverables.slice(0, 4).map((d) => (
                      <li key={d.title} className="flex items-center gap-2.5 text-[13.5px] text-ink">
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-canvas">
                          <Check size={11} strokeWidth={3} />
                        </span>
                        {d.title}
                      </li>
                    ))}
                  </ul>
                  <PillRow items={s.stack.slice(0, 3)} className="mt-6" />
                  <div className="mt-auto pt-8">
                    <Button href={v2.service(s.slug)} tone="dark">
                      Explore {s.name}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="systems">
        <SectionHead label="What it adds up to" index={3} title="Four kinds of system" muted="we build again and again" />
        <CardGrid className="mt-12" cols={4} dark={0} items={builds.map((b, i) => ({ icon: BUILD_ICONS[i % BUILD_ICONS.length], kicker: b.sector, title: b.title, copy: b.summary }))} />
      </Section>

      <Section id="path">
        <Rail label="Every project" index={4} />
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Title muted="one way of working">Six stages,</Title>
            <p data-anim="rise" className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-ink-soft">
              Each stage ends in something you can review, so you always know where the project stands.
            </p>
          </div>
          <Timeline items={deliveryPath.map((d) => ({ kicker: `You get: ${d.artifact}`, title: d.title, copy: d.copy }))} />
        </div>
      </Section>

      <Pricing index={5} />
      <FaqSection index={6} />
      <CtaBlock />
    </>
  );
}
