import ArrowStory from "@/components/about/ArrowStory";
import PageHero from "@/components/sections/PageHero";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { ArrowSwap, Button, Chip, GROUND_TEXT, Ground, Heading, Label, RoundArrow, Section, SectionHead, Sprite, Statement, cx } from "@/components/site/ui";
import { arrowMeaning, bookingHref, capabilities, company, companyFacts, founder, manifesto, principles } from "@/content/company";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.about, path: paths.about });

/**
 * Who we are, without a wall of stock faces: what we are for, what the arrow
 * means, what we hold ourselves to, what we can do, who you deal with, and
 * where anyone can check that the company is real.
 */
export default function AboutPage() {
  const external = company.booking ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <>
      <JsonLd data={webPage({ type: "AboutPage", path: paths.about, name: pageSeo.about.title, description: pageSeo.about.description })} />
      <PageHero
        ground="sky"
        sprite="pin"
        crumbs={[{ label: "About" }]}
        lead="A small tech company"
        tail="with a clear direction."
        intro="Nexarrow designs, builds and looks after websites, apps and software. We are registered in Tallinn, Estonia, and work with companies all over Europe and beyond."
      >
        <BookCall variant="dark">Meet us on a call</BookCall>
        <Button href="#company" variant="line">
          Check the company
        </Button>
      </PageHero>

      <Section className="pb-12 md:pb-16 lg:pb-20">
        <Label as="h2">What we are for</Label>
        <Statement
          className="mt-7 lg:mt-9"
          lead="Good companies deserve better than slow websites, {web} apps nobody finishes and projects without an end. Nexarrow is here to build the other kind, {phone} simple to use, quick to open, and still easy {arrow} to change years from now."
        />
        <div data-anim="rise" data-stagger className="mt-14 grid gap-8 text-[17px] leading-relaxed text-ink-soft md:grid-cols-3 md:gap-10 lg:mt-20 lg:gap-16">
          <p>
            We are small on purpose. The person you meet on the first call is the person who plans your project, shows you the work every week
            and answers when something needs fixing.
          </p>
          <p>
            We are European in the way we work. Contracts are written in plain language, personal data is handled with care, and what we build
            should be usable by everyone, on any device.
          </p>
          <p>
            And we would rather be useful than busy. If a smaller job or a ready-made product answers your question, that is what we suggest,
            even when it means there is less for us to build.
          </p>
        </div>
      </Section>

      <ArrowStory items={arrowMeaning} />

      {/* Principles */}
      <Section className="pb-12 md:pb-16 lg:pb-20">
        <SectionHead
          label="What we value"
          lead="Five words {ball} we"
          tail="measure our work by."
          intro="They are easy to say. That is why we wrote down what each of them means in practice."
        />
        <ul className="mt-10 lg:mt-16">
          {principles.map(([word, copy]) => (
            <li key={word} className="group grid items-end gap-4 border-t border-line-strong py-7 last:border-b md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-12 md:py-9">
              <Heading
                as="h3"
                size="page"
                lead={word}
                className="transition-[transform,color] duration-700 ease-[var(--ease)] md:group-hover:translate-x-5 md:group-hover:text-accent"
              />
              <p data-anim="rise" className="max-w-[34rem] text-[17px] leading-relaxed text-ink-soft lg:pb-2">
                {copy}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Manifesto */}
      <Section tone="accent">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,1.5fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Label dot="bg-[#0b0c10]">What we believe</Label>
            <Sprite name="ball" className="mt-10 hidden w-[80%] max-w-[260px] lg:block" />
          </div>
          <ol data-scrub="lines" className="space-y-6 lg:space-y-9">
            {manifesto.map((line) => (
              <li key={line} className="font-display text-[clamp(1.75rem,4.25vw,5.25rem)] leading-[1.04] tracking-[-0.042em]">
                {line}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Capabilities */}
      <Section className="pb-12 md:pb-16 lg:pb-20">
        <SectionHead
          label="What we can do"
          lead="One team {dash} for"
          tail="the whole product."
          intro="Design, code and operations sit together, so you do not have to manage three suppliers to launch one thing."
          action={
            <Button href={paths.services} variant="outline">
              All services
            </Button>
          }
        />
        <ul data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 sm:grid-cols-2 md:-mx-5 md:gap-5 lg:mt-16 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c.area} className="flex min-h-[220px] flex-col justify-between gap-10 rounded-[1.75rem] bg-paper p-6 md:rounded-4xl md:p-8">
              <h3 className="font-display text-[clamp(2.2rem,3.4vw,4rem)] leading-[0.9] tracking-[-0.045em]">{c.area}</h3>
              <span>
                <span className="block text-[16.5px] leading-snug">{c.what}</span>
                <span className="mt-2 block text-[14.5px] text-muted">{c.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Who you deal with, and where to check us */}
      <div id="company" className="edge scroll-mt-24 py-1.5 md:py-2.5">
        <div className="grid gap-3 md:gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          <a
            href={bookingHref}
            {...external}
            className={cx("group relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 md:rounded-4xl md:p-9 lg:min-h-[640px]", GROUND_TEXT.green)}
          >
            <Ground name="green" tall veil="bottom" />
            <Sprite
              name="phone"
              className="absolute left-1/2 top-[36%] w-[70%] max-w-[430px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-1000 ease-[var(--ease)] group-hover:-translate-y-[54%] group-hover:rotate-[-3deg]"
            />
            <Chip tone="white" className="relative w-fit">
              Who you deal with
            </Chip>
            <span className="relative">
              <span className="block font-display text-[clamp(1.8rem,2.9vw,3.4rem)] leading-[1.04] tracking-[-0.04em]">
                {founder.name ? `${founder.name} runs every project.` : "The founder runs every project."}
              </span>
              <span className="mt-4 flex items-end justify-between gap-6">
                <span className="max-w-[24rem] text-[16px] leading-relaxed">
                  The same person from the first call to handover, with no account manager in between. Meet before you decide anything.
                </span>
                <RoundArrow tone="white" className="size-16 lg:size-20" icon={24} />
              </span>
            </span>
          </a>
          <div className="flex flex-col justify-between gap-10 rounded-[1.75rem] bg-paper p-6 md:rounded-4xl md:p-9 lg:p-12">
            <div>
              <Label>Check us</Label>
              <Heading className="mt-6 lg:mt-8" lead="You do not have to" tail="take our word for it." />
            </div>
            <dl>
              {companyFacts.map((f) => (
                <div key={f.label} className="grid gap-1 border-t border-line py-4 last:border-b sm:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-6">
                  <dt className="text-[14.5px] text-muted">{f.label}</dt>
                  <dd className="text-[16px]">{f.value}</dd>
                  <dd className="text-[14.5px] leading-relaxed text-ink-soft">{f.detail}</dd>
                </div>
              ))}
            </dl>
            <a href={company.registerUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex w-fit items-center gap-2.5 text-[16px]">
              <span className="link-line">Open our entry in the Estonian e-Business Register</span>
              <ArrowSwap up size={16} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
