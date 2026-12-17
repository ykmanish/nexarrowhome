import Image from "next/image";
import { audiences, capabilities, company, companyFacts, crossBorder, principles } from "@/content/company";
import { pageSeo } from "@/content/seo";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { cx } from "@/components/site/ui";
import { PHOTOS } from "@/components/v2/data";
import { CardGrid, CoalPanel, CtaBlock, HeroPhoto, PageHero, Proof, Statement } from "@/components/v2/sections";
import { BookButton, Button, Rail, Section, SectionHead, TextLink, Title } from "@/components/v2/ui";

export const metadata = v2Meta({ ...pageSeo.about, path: paths.about });

const PRINCIPLE_ICONS = ["search", "layers", "shield", "code", "zap"];
const CAPABILITY_ICONS = ["boxes", "layers", "spark", "cloud", "demo", "data"];
const BORDER_ICONS = ["lock", "globe", "calendar", "chat", "wallet"];

/** v2 about: who we are, the company anyone can check, what guides the work, and who it is for. */
export default function V2About() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "About" }]}
        badge="Tallinn, EU · remote-first · founder-led"
        lines={[
          [
            "A software company",
            {
              tiles: [
                ["globe", "blue"],
                ["code", "ink"],
                ["hand", "signal"],
              ],
            },
          ],
          [{ muted: "built for real execution" }],
        ]}
        intro={`${company.name} is registered in ${company.city} (EU) and works remotely with clients in the UK, Europe, the US and India.`}
        actions={<BookButton />}
        proof={<Proof />}
      >
        <HeroPhoto photo={PHOTOS.devs} />
      </PageHero>

      <Statement
        label="Who we are"
        index={1}
        photo={PHOTOS.office}
        text="Every engagement starts with the business problem, not the technology."
        muted="So the system we build reflects how work actually happens inside your organisation, and stays useful long after launch day."
      >
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <Button href={v2.approach} tone="dark">
            How we work
          </Button>
          <TextLink href={v2.services}>What we build</TextLink>
        </div>
      </Statement>

      <Section id="company" className="pt-0 lg:pt-0">
        <CoalPanel>
          <Rail label="The company" index={2} light />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <Title light anim={false} muted="working worldwide.">
                An Estonian company,
              </Title>
              <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-white/60">
                Registration in Estonia gives you an EU contract, EU invoicing and a company anyone can look up. The work is delivered remotely, for clients anywhere.
              </p>
              <div className="mt-8">
                <Button href={company.registerUrl} external target="_blank" rel="noopener noreferrer">
                  Verify in the e-Business Register
                </Button>
              </div>
            </div>
            <dl data-stagger data-anim="rise" className="grid gap-2.5 self-end sm:grid-cols-2">
              {companyFacts.map((f, i) => (
                <div key={f.label} className={cx("rounded-[14px] p-5", i === 0 ? "bg-signal sm:col-span-2" : "bg-white/[.06] ring-1 ring-white/10")}>
                  <dt className={cx("text-[12px]", i === 0 ? "text-white/80" : "text-white/50")}>{f.label}</dt>
                  <dd className="mt-2">
                    <span className="block font-display text-[20px] tracking-[-0.01em]">{f.value}</span>
                    <span className={cx("mt-1 block text-[13px]", i === 0 ? "text-white/80" : "text-white/55")}>{f.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </CoalPanel>
      </Section>

      <Section id="principles">
        <SectionHead label="Principles" index={3} title="What guides the work" muted="behind every project" />
        <CardGrid className="mt-12" cols={5} dark={2} items={principles.map(([title, copy], i) => ({ icon: PRINCIPLE_ICONS[i % PRINCIPLE_ICONS.length], title, copy }))} />
      </Section>

      <Section id="capabilities">
        <SectionHead label="Capabilities" index={4} title="Six strengths," muted="one team" action={<TextLink href={v2.services}>Explore services</TextLink>} />
        <CardGrid className="mt-12" dark={0} items={capabilities.map((c, i) => ({ icon: CAPABILITY_ICONS[i % CAPABILITY_ICONS.length], kicker: c.note, title: c.area, copy: c.what }))} />
      </Section>

      <Section id="borders">
        <SectionHead label="UK, Europe, US and India" index={5} title="Across borders," muted="without the friction" />
        <CardGrid className="mt-12" dark={4} items={crossBorder.map((c, i) => ({ icon: BORDER_ICONS[i % BORDER_ICONS.length], title: c.title, copy: c.copy }))} />
      </Section>

      <Section id="who">
        <SectionHead label="Who we work with" index={6} title="Three kinds of team," muted="in their own words" />
        <div data-stagger data-anim="rise" className="mt-12 grid gap-3 md:grid-cols-3">
          {audiences.map((a, i) => (
            <article key={a.label} className={cx("overflow-hidden rounded-[14px]", i === 1 ? "bg-coal text-white dark:ring-1 dark:ring-white/10" : "bg-card text-ink ring-1 ring-line")}>
              <div className="relative m-3 aspect-[4/3] overflow-hidden rounded-[10px]">
                <Image src={a.photo.src} alt={a.photo.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] text-[#111] backdrop-blur-md">{a.label}</span>
              </div>
              <div className="px-6 pb-7 pt-3">
                <p className="font-display text-[19px] leading-snug tracking-[-0.015em]">&ldquo;{a.situation}&rdquo;</p>
                <p className={cx("mt-4 text-[13.5px] leading-relaxed", i === 1 ? "text-white/65" : "text-ink-soft")}>{a.help}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CtaBlock />
    </>
  );
}
