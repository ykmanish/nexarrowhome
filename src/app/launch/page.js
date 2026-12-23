import { CreditCard, UserPlus } from "lucide-react";
import CampaignShell from "@/components/landing/CampaignShell";
import FAQ from "@/components/sections/FAQ";
import PageHero from "@/components/sections/PageHero";
import StepsTrack from "@/components/sections/StepsTrack";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { Button, Chip, Ground, Heading, Label, Marquee, Section, SectionHead, Sprite, cx } from "@/components/site/ui";
import { bookingHref } from "@/content/company";
import { launch as c } from "@/content/landing";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...c.seo, path: paths.launch });

const TRUTH = ["bg-[#0b0c10] text-white dark:bg-stone", "bg-lime text-[#0b0c10]", "bg-accent text-[#0b0c10]"];

/** Campaign page for founders: what a first version contains, how the weeks go, what we promise. */
export default function LaunchPage() {
  return (
    <CampaignShell cta={c.cta} action={c.hero.primary} sprite="phone">
      <JsonLd data={webPage({ path: paths.launch, name: c.seo.title, description: c.seo.description })} />
      <PageHero ground="green" sprite="saas" eyebrow={c.hero.eyebrow} lead={c.hero.lead} tail={c.hero.tail} intro={c.hero.intro}>
        <BookCall variant="white">{c.hero.primary}</BookCall>
        <Button href="#plan" variant="ghost" external>
          {c.hero.secondary}
        </Button>
      </PageHero>

      <Marquee
        items={[...c.proof, ...c.proof]}
        duration={46}
        gap="gap-8 pr-8 md:gap-12 md:pr-12"
        className="py-8 md:py-10"
        renderItem={(p) => (
          <span className="flex items-center gap-8 whitespace-nowrap font-display text-[clamp(1.3rem,2.1vw,2.3rem)] tracking-[-0.03em] md:gap-12">
            {p}
            <span aria-hidden="true" className="size-2.5 rounded-full bg-accent" />
          </span>
        )}
      />

      <div className="edge py-1.5 md:py-2.5">
        <Label as="h2" className="gutter mb-7 !px-3 md:!px-4">
          {c.truths.label}
        </Label>
        <ul data-anim="rise" data-stagger className="grid gap-3 md:grid-cols-3 md:gap-5">
          {c.truths.items.map((t, i) => (
            <li key={t.big} className={cx("flex min-h-[300px] flex-col justify-between gap-12 rounded-[1.75rem] p-6 md:min-h-[400px] md:rounded-4xl md:p-8", TRUTH[i])}>
              <h3 className="font-display text-[clamp(2rem,3.4vw,4.1rem)] leading-[1] tracking-[-0.042em]">{t.big}</h3>
              <p className="max-w-[20rem] text-[17px] leading-relaxed">{t.small}</p>
            </li>
          ))}
        </ul>
      </div>

      <Section className="pb-10 md:pb-14 lg:pb-16" id="box">
        <SectionHead label={c.inBox.label} lead={c.inBox.lead} tail={c.inBox.tail} intro={c.inBox.intro} />
        <div className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:gap-5 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div data-anim="clip" className="relative min-h-[460px] overflow-hidden rounded-[1.75rem] md:min-h-[620px] md:rounded-4xl lg:sticky lg:top-24 lg:h-[calc(100svh-8rem)] lg:min-h-0">
            <div data-scrub="zoom" className="absolute inset-0">
              <Ground name="green" tall />
              <Sprite
                name="mobile"
                alt="Example of an app and its payment screen on two phones"
                sizes="(min-width: 1024px) 42vw, 64vw"
                className="absolute left-1/2 top-[11%] w-[92%] max-w-[640px] -translate-x-1/2"
              />
            </div>
            <Chip tone="white" className="absolute left-4 top-4 md:left-6 md:top-6">
              Example product
            </Chip>
            <div data-anim="rise" data-stagger className="absolute inset-x-3 bottom-3 grid gap-2 sm:left-auto sm:w-[17rem] md:inset-x-auto md:bottom-6 md:right-6">
              {[
                [UserPlus, "New sign-up", "Trial started"],
                [CreditCard, "Payment received", "Monthly plan"],
              ].map(([Icon, title, note]) => (
                <div key={title} className="flex items-center gap-4 rounded-3xl bg-white p-3.5 text-[#0b0c10]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent">
                    <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[15.5px] leading-tight">{title}</span>
                    <span className="mt-1 block text-[13.5px] leading-tight text-[#646978]">{note}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 md:gap-5">
            {c.inBox.items.map(([t, d], i) => (
              <li key={t} data-anim="rise" className="flex min-h-[210px] flex-col justify-between gap-8 rounded-[1.75rem] bg-paper p-6 md:rounded-4xl md:p-7">
                <span className="text-[14px] text-muted">0{i + 1}</span>
                <span>
                  <h3 className="font-display text-[clamp(1.35rem,1.6vw,1.9rem)] leading-[1.08] tracking-[-0.03em]">{t}</h3>
                  <p className="mt-2.5 text-[15.5px] leading-relaxed text-ink-soft">{d}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <div id="plan" className="scroll-mt-4">
        <StepsTrack label={c.plan.label} lead={c.plan.lead} tail={c.plan.tail} steps={c.plan.steps} />
      </div>

      <Section tone="card">
        <SectionHead label={c.promises.label} lead={c.promises.lead} tail={c.promises.tail} />
        <ul data-anim="rise" data-stagger className="mt-10 grid gap-3 sm:grid-cols-2 md:gap-4 lg:mt-16 lg:grid-cols-4">
          {c.promises.items.map(([t, d], i) => (
            <li key={t} className="flex min-h-[250px] flex-col justify-between gap-10 rounded-3xl bg-mist p-6 md:p-7 lg:min-h-[320px]">
              <span className="font-display text-[clamp(2.6rem,4vw,4.8rem)] leading-[0.8] tracking-[-0.055em] text-accent">{i + 1}</span>
              <span>
                <h3 className="font-display text-[clamp(1.35rem,1.6vw,1.9rem)] leading-[1.08] tracking-[-0.03em]">{t}</h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-ink-soft">{d}</p>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <FAQ items={c.faqs} lead="Fair questions, {dash}" tail="from every founder." ground="orange" sprite="phone" href={bookingHref} />
    </CampaignShell>
  );
}
