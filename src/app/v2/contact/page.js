import { Check } from "lucide-react";
import { CalendlyMark } from "@/components/site/BookCall";
import ContactBrief from "@/components/site/ContactBrief";
import { company, nextSteps } from "@/content/company";
import { pageSeo } from "@/content/seo";
import { services } from "@/content/services";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { CardGrid, FaqSection, PageHero, Proof } from "@/components/v2/sections";
import { BookButton, Rail, Section, SectionHead, TextLink, Title } from "@/components/v2/ui";

export const metadata = v2Meta({ ...pageSeo.contact, path: paths.contact });

const CALL_POINTS = ["No obligation", "An honest answer on fit and cost", `A written summary ${company.reply}`];

/** v2 contact: book a call or send a brief, what happens next, and the questions people ask first. */
export default function V2Contact() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "Contact" }]}
        badge={`Replies ${company.reply}`}
        lines={[
          [
            "Tell us what",
            {
              tiles: [
                ["chat", "signal"],
                ["mail", "ink"],
              ],
            },
          ],
          [{ muted: "needs to work" }],
        ]}
        intro="Book a short call or send a brief. Either way you get a straight answer on fit, approach and cost."
        actions={<BookButton />}
        proof={<Proof />}
      />

      <Section id="book" className="pt-4 lg:pt-6">
        <Rail label="Two ways in" index={1} />
        <div className="mt-8 grid gap-3 lg:grid-cols-[0.85fr_1.15fr]">
          <div data-anim="rise" className="flex flex-col rounded-[16px] bg-coal p-8 text-white md:p-10 dark:ring-1 dark:ring-white/10">
            <div className="flex items-center justify-between gap-4">
              <CalendlyMark size="md" />
              <span className="rounded-full bg-signal px-3 py-1 text-[11.5px] text-white">30 minutes</span>
            </div>
            <Title light as="h2" size="lg" className="mt-10" anim={false}>
              Book an intro call
            </Title>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-white/65">
              A short call to understand the problem, and to tell you honestly whether we are a fit and roughly what it would cost.
            </p>
            <ul className="mt-8 space-y-3">
              {CALL_POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[14px]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/10">
                    <Check size={13} strokeWidth={2.6} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <BookButton>Pick a time</BookButton>
            </div>
          </div>
          <div data-anim="rise" data-anim-delay="0.1" className="rounded-[16px] bg-card p-8 ring-1 ring-line md:p-10">
            <p className="text-[12.5px] text-muted">Or send a brief</p>
            <div className="mt-6">
              <ContactBrief email={company.email} topics={services.map((s) => s.name)} reply={company.reply} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="next">
        <SectionHead
          label="What happens next"
          index={2}
          title="Three steps,"
          muted="all written down"
          action={
            <TextLink href={company.registerUrl} external>
              Verify {company.name}
            </TextLink>
          }
        />
        <CardGrid className="mt-12" dark={1} items={nextSteps.map(([title, copy], i) => ({ icon: ["chat", "file", "rocket"][i], title, copy }))} />
      </Section>

      <FaqSection index={3} />
    </>
  );
}
