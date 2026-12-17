import { deliveryPath, faqs, manifesto, problems, safeguards } from "@/content/company";
import { pageSeo } from "@/content/seo";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { Timeline } from "@/components/v2/motion";
import { CardGrid, CtaBlock, FaqSection, PageHero, Pricing, Proof, WhyBento } from "@/components/v2/sections";
import { BookButton, Rail, Section, SectionHead, Title, Words, pad } from "@/components/v2/ui";

export const metadata = v2Meta({ ...pageSeo.approach, path: paths.approach });

const PROBLEM_ICONS = ["boxes", "data", "flow"];
const SAFEGUARD_ICONS = ["file", "lock", "wallet", "branch", "demo", "chat"];

/** v2 approach: the problems worth solving, ten beliefs that light up as you read, the reasons, the path, the safeguards and the payments. */
export default function V2Approach() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "Approach" }]}
        badge="Ten principles · six stages · six safeguards"
        lines={[
          [
            "How we work",
            {
              tiles: [
                ["file", "ink"],
                ["demo", "signal"],
                ["shield", "gradient"],
              ],
            },
          ],
          [{ muted: "and why it works" }],
        ]}
        intro="The working beliefs and delivery habits that shape scoping, architecture and delivery decisions on every engagement."
        actions={<BookButton />}
        proof={<Proof />}
      />

      <Section id="problems">
        <SectionHead label="Why teams come to us" index={1} title="The problems" muted="worth solving" />
        <CardGrid className="mt-12" dark={1} items={problems.map((p, i) => ({ icon: PROBLEM_ICONS[i % PROBLEM_ICONS.length], title: p.title, copy: p.note }))} />
      </Section>

      <Section id="principles">
        <Rail label="Ten principles" index={2} />
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Title muted="about building software">What we believe</Title>
            <p data-anim="rise" className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-ink-soft">
              The lines we come back to when a decision is hard. Each one lights up as you read it.
            </p>
          </div>
          <ol className="border-t border-line">
            {manifesto.map((line, i) => (
              <li key={line} className="grid grid-cols-[52px_1fr] items-baseline gap-4 border-b border-line py-6">
                <span className="text-[12.5px] tabular-nums text-signal">({pad(i + 1)})</span>
                <Words text={line} className="font-display text-[clamp(1.4rem,2.8vw,3rem)] leading-[1.1] tracking-[-0.025em] text-ink" />
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <WhyBento index={3} />

      <Section id="path">
        <Rail label="Delivery path" index={4} />
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Title muted="something to review after each">Six stages,</Title>
            <p data-anim="rise" className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-ink-soft">
              The same path on every engagement, scaled to the size of the project.
            </p>
          </div>
          <Timeline items={deliveryPath.map((d) => ({ kicker: `You get: ${d.artifact}`, title: d.title, copy: d.copy }))} />
        </div>
      </Section>

      <Section id="safeguards">
        <SectionHead label="How we keep you safe" index={5} title="Six safeguards," muted="before you have to ask" />
        <CardGrid className="mt-12" dark={2} items={safeguards.map((s, i) => ({ icon: SAFEGUARD_ICONS[i % SAFEGUARD_ICONS.length], title: s.title, copy: s.copy }))} />
      </Section>

      <Pricing index={6} />
      <FaqSection index={7} items={faqs} />
      <CtaBlock />
    </>
  );
}
