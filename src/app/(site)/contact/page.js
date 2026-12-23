import { CalendarDays, Mail } from "lucide-react";
import FAQ from "@/components/sections/FAQ";
import OfficeHours from "@/components/sections/OfficeHours";
import PageHero from "@/components/sections/PageHero";
import BookCall from "@/components/site/BookCall";
import ContactBrief from "@/components/site/ContactBrief";
import EmailLink from "@/components/site/EmailLink";
import JsonLd from "@/components/site/JsonLd";
import { ArrowSwap, Button, Heading, Label, Section, SectionHead } from "@/components/site/ui";
import { company, contactFaqs, nextSteps } from "@/content/company";
import { pageSeo } from "@/content/seo";
import { services } from "@/content/services";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.contact, path: paths.contact });

/** Two ways in: a call for people who like to talk, a short form for people who like to write. */
export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPage({ type: "ContactPage", path: paths.contact, name: pageSeo.contact.title, description: pageSeo.contact.description })} />
      <PageHero
        ground="sky"
        sprite="mail"
        crumbs={[{ label: "Contact" }]}
        lead="Tell us what"
        tail="you want to build."
        intro={`A few sentences are enough. You get an answer ${company.reply}, with questions, a direction and a rough price.`}
      >
        <Button href="#brief" variant="dark" external>
          Write a brief
        </Button>
        <BookCall variant="line">Book a free call</BookCall>
      </PageHero>

      <div className="edge py-1.5 md:py-2.5">
        <div className="grid gap-3 md:gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="grid gap-3 md:gap-5">
            <div id="book" className="flex min-h-[380px] scroll-mt-24 flex-col justify-between gap-12 rounded-[1.75rem] bg-[#0b0c10] p-6 text-white md:rounded-4xl md:p-9 lg:p-10 dark:bg-paper">
              <CalendarDays size={30} strokeWidth={1.2} aria-hidden="true" className="text-accent" />
              <div>
                <h2 className="font-display text-[clamp(1.8rem,2.7vw,3.2rem)] leading-[1.04] tracking-[-0.04em]">Rather talk it through</h2>
                <p className="mt-4 max-w-[27rem] text-[16.5px] leading-relaxed text-white/75">
                  Pick a time that suits you. Thirty minutes, free, with nothing to prepare and nothing to sign.
                </p>
                <BookCall variant="accent" wide className="mt-8">
                  Choose a time
                </BookCall>
              </div>
            </div>
            <EmailLink className="group flex items-center justify-between gap-6 rounded-[1.75rem] bg-lime p-6 text-[#0b0c10] md:rounded-4xl md:p-9 lg:p-10">
              <span className="flex min-w-0 items-center gap-5">
                <Mail size={26} strokeWidth={1.3} aria-hidden="true" className="shrink-0" />
                <span className="font-display text-[clamp(1.2rem,1.7vw,2rem)] leading-tight tracking-[-0.03em]">Or simply write us an email</span>
              </span>
              <ArrowSwap up size={22} />
            </EmailLink>
          </div>

          <div id="brief" className="scroll-mt-20 rounded-[1.75rem] bg-paper p-5 md:rounded-4xl md:p-9 lg:p-12">
            <Label>Project brief</Label>
            <Heading size="sub" className="mb-9 mt-6" lead="What are we making" tail="together." />
            <ContactBrief topics={services.map((s) => s.name)} reply={company.reply} />
          </div>
        </div>
      </div>

      <Section className="pb-12 md:pb-16 lg:pb-20">
        <SectionHead label="What happens next" lead="From hello {arrow} to" tail="a clear plan." intro="No sales script and no pressure. Three small steps, and you can stop after any of them." />
        <ol data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:grid-cols-3 md:gap-5 lg:mt-16">
          {nextSteps.map(([title, copy], i) => (
            <li key={title} className="flex min-h-[260px] flex-col justify-between gap-12 rounded-[1.75rem] bg-paper p-6 md:rounded-4xl md:p-8 lg:min-h-[340px]">
              <span className="font-display text-[clamp(3rem,5vw,5.5rem)] leading-[0.8] tracking-[-0.055em] text-accent">{i + 1}</span>
              <span>
                <h3 className="font-display text-[clamp(1.5rem,2vw,2.4rem)] leading-[1.06] tracking-[-0.035em]">{title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{copy}</p>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <Label>Company details</Label>
              <Heading size="sub" className="mt-6" lead={company.name} />
            </div>
            <dl className="text-[15.5px]">
              {[
                ["Address", company.address],
                ["Registry code", company.registry],
                ["VAT number", company.vat],
                ...(company.phone ? [["Phone", company.phone]] : []),
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-t border-line py-3.5 last:border-b">
                  <dt className="text-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-b border-line py-3.5">
                <dt className="text-muted">Email</dt>
                <dd>
                  <EmailLink className="link-line" />
                </dd>
              </div>
            </dl>
          </div>
          <OfficeHours />
        </div>
      </Section>

      <FAQ items={contactFaqs} lead="Before you {dash}" tail="press send." ground="orange" sprite="mail" href="#brief" />
    </>
  );
}
