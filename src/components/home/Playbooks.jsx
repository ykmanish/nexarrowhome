import { caseStudies } from "@/content/work";
import { paths } from "@/lib/routes";
import { Button, Heading, Label, Section } from "@/components/site/ui";
import PlaybookRows from "./PlaybookRows";

/**
 * Six common projects on a black band, each leading to the full plan. They
 * are examples of how we work, and the section says so in plain words.
 */
export default function Playbooks({ limit = 6 }) {
  const items = caseStudies.slice(0, limit).map((p) => ({
    slug: p.slug,
    title: p.title,
    art: p.art,
    href: paths.caseStudy(p.slug),
    tags: [p.sector, p.duration],
  }));
  return (
    <Section tone="night">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-16">
        <div>
          <div data-anim="fade">
            <Label dot="bg-lime">Playbooks</Label>
          </div>
          <Heading className="mt-6 lg:mt-8" lead="How we would {shop} build it," tail="step by step." />
        </div>
        <div data-anim="rise" className="lg:pb-2">
          <p className="text-[16.5px] leading-relaxed text-white/70">
            Open one that looks like your project. Each is a full plan with weeks, steps and goals. They are examples of how we work, not
            client case studies.
          </p>
        </div>
      </div>
      <div className="mt-12 lg:mt-16">
        <PlaybookRows items={items} />
      </div>
      <div className="mt-10 flex justify-start lg:mt-12">
        <Button href={paths.work} variant="white">
          All {caseStudies.length} playbooks
        </Button>
      </div>
    </Section>
  );
}
