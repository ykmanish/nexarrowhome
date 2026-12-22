import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { ArrowSwap, Art, Chip, Section, SectionHead, cx } from "@/components/site/ui";
import { pageSeo } from "@/content/seo";
import { caseStudies } from "@/content/work";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { itemList, webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.work, path: paths.work });

/** The eight playbooks as large pictures, in two columns that sit a step apart. */
export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={[
          webPage({ type: "CollectionPage", path: paths.work, name: pageSeo.work.title, description: pageSeo.work.description }),
          itemList({ name: "Project playbooks", items: caseStudies.map((c) => ({ name: c.title, path: paths.caseStudy(c.slug) })) }),
        ]}
      />
      <PageHero
        ground="lime"
        sprite="doc"
        crumbs={[{ label: "Playbooks" }]}
        lead="Eight projects,"
        tail="planned in full."
        intro="How we would run eight common projects, week by week, with scope, payments and goals. Find the one closest to yours."
      >
        <BookCall variant="dark">Talk about yours</BookCall>
      </PageHero>

      <Section className="pb-10 md:pb-14">
        <SectionHead
          label="Playbooks"
          lead="Look over {spark} our"
          tail="shoulder before you hire us."
          intro="These are example plans that show how we think and work. They are not client case studies, and the figures are goals. Real projects appear here once clients agree to be named."
        />
      </Section>

      <ul className="edge grid gap-3 pb-6 md:grid-cols-2 md:gap-5 md:pb-10">
        {caseStudies.map((c, i) => (
          <li key={c.slug} className={cx(i === 1 && "md:mt-24 lg:mt-36", i % 2 === 0 && i > 0 && "md:-mt-24 lg:-mt-36")}>
            <Link href={paths.caseStudy(c.slug)} className="group block rounded-[1.75rem] bg-paper p-3 md:rounded-4xl">
              <span data-anim="clip" className="relative block aspect-square overflow-hidden rounded-[1.25rem] md:rounded-3xl">
                <Art name={c.art} eager={i < 2} sizes="(min-width: 768px) 48vw, 100vw" className="transition-transform duration-1000 ease-[var(--ease)] group-hover:scale-[1.045]" />
                <span className="absolute left-3 top-3 flex flex-wrap gap-1.5 md:left-4 md:top-4">
                  <Chip tone="white">{c.concept ? c.sector : "Client project"}</Chip>
                  <Chip tone="white">{c.duration}</Chip>
                </span>
              </span>
              <span className="block px-3 pb-4 pt-6 md:px-5 md:pb-6 md:pt-8">
                <span className="flex items-start justify-between gap-6">
                  <h3 className="font-display text-[clamp(1.55rem,2.5vw,3rem)] leading-[1.06] tracking-[-0.035em]">{c.title}</h3>
                  <ArrowSwap up size={24} className="mt-1.5" />
                </span>
                <span className="mt-3.5 block max-w-[34rem] text-[16px] leading-relaxed text-ink-soft">{c.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
