import Link from "next/link";
import InsightCard from "@/components/sections/InsightCard";
import PageHero from "@/components/sections/PageHero";
import JsonLd from "@/components/site/JsonLd";
import { ArrowSwap, Art, Chip, Section, SectionHead } from "@/components/site/ui";
import { insights } from "@/content/insights";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { itemList, webPage } from "@/lib/schema";

const meta = pageMeta({ ...pageSeo.insights, path: paths.insights });

export const metadata = {
  ...meta,
  alternates: { ...meta.alternates, types: { "application/rss+xml": [{ url: "/feed.xml", title: "Nexarrow insights" }] } },
};

/** The newest article large, then the rest. */
export default function InsightsPage() {
  const [lead, ...rest] = insights;
  return (
    <>
      <JsonLd
        data={[
          webPage({ type: "CollectionPage", path: paths.insights, name: pageSeo.insights.title, description: pageSeo.insights.description }),
          itemList({ name: "Insights", items: insights.map((a) => ({ name: a.seoTitle || a.title, path: paths.article(a.slug) })) }),
        ]}
      />
      <PageHero
        ground="green"
        sprite="search"
        crumbs={[{ label: "Insights" }]}
        lead="Plain answers"
        tail="about websites, apps and AI."
        intro="Short, practical guides for people who run a business and have to make decisions about technology. No jargon, and no form to fill in first."
      />

      <div className="edge py-1.5 md:py-2.5">
        <Link href={paths.article(lead.slug)} className="group grid gap-3 rounded-[1.75rem] bg-paper p-3 md:rounded-4xl lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <span className="relative block aspect-[1.25] overflow-hidden rounded-[1.25rem] md:rounded-3xl lg:aspect-auto lg:min-h-[600px]">
            <Art name={lead.art} shape="card" eager sizes="(min-width: 1024px) 54vw, 100vw" className="transition-transform duration-1000 ease-[var(--ease)] group-hover:scale-[1.04]" />
          </span>
          <span className="flex flex-col justify-between gap-12 p-3 md:p-6 lg:p-10">
            <span className="flex flex-wrap gap-1.5">
              <Chip tone="accent">Newest</Chip>
              <Chip tone="mist">{lead.tag}</Chip>
              <Chip tone="mist">{lead.read} read</Chip>
            </span>
            <span>
              <h2 className="font-display text-[clamp(1.9rem,3.6vw,4.4rem)] leading-[1.02] tracking-[-0.042em]">{lead.title}</h2>
              <span className="mt-5 block max-w-[34rem] text-[17px] leading-relaxed text-ink-soft">{lead.excerpt}</span>
              <span className="mt-8 inline-flex items-center gap-2.5 text-[16px]">
                <span className="link-line">Read the guide</span>
                <ArrowSwap up size={17} />
              </span>
            </span>
          </span>
        </Link>
      </div>

      <Section className="pb-10 md:pb-14 lg:pb-16">
        <SectionHead label="All articles" lead="More to read, {spark}" tail="whenever you need it." />
        <ul data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:grid-cols-2 md:gap-5 lg:mt-16 lg:grid-cols-3">
          {rest.map((a) => (
            <li key={a.slug}>
              <InsightCard article={a} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
