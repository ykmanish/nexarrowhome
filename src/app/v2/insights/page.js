import Image from "next/image";
import Link from "next/link";
import { insights } from "@/content/insights";
import { pageSeo } from "@/content/seo";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { CtaBlock, InsightCard, PageHero } from "@/components/v2/sections";
import { ArrowDot, Rail, Section, SectionHead, TextLink } from "@/components/v2/ui";

export const metadata = v2Meta({ ...pageSeo.insights, path: paths.insights });

/** v2 insights: the newest article large beside two more, then the archive. */
export default function V2Insights() {
  const [featured, ...rest] = insights;
  const side = rest.slice(0, 2);
  const more = rest.slice(2);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "Insights" }]}
        badge={`${insights.length} articles · new ones every month`}
        lines={[
          [
            "Writing around",
            {
              tiles: [
                ["spark", "gradient"],
                ["code", "ink"],
                ["cloud", "blue"],
              ],
            },
          ],
          [{ muted: "the work" }],
        ]}
        intro="Notes on product, engineering, AI and infrastructure decisions, written from delivery experience rather than theory."
        proof={<TextLink href={v2.article(featured.slug)}>Read the latest</TextLink>}
      />

      <Section id="latest" className="pt-4 lg:pt-6">
        <Rail label="Latest" index={1} />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div data-anim="rise">
            <InsightCard article={featured} big />
          </div>
          <div className="grid content-start gap-3">
            {side.map((a) => (
              <Link key={a.slug} href={v2.article(a.slug)} data-anim="rise" className="group grid grid-cols-[120px_1fr] gap-4 rounded-[14px] bg-card p-3 ring-1 ring-line sm:grid-cols-[160px_1fr]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-stone">
                  {a.photo && <Image src={a.photo.src} alt={a.photo.alt} fill sizes="160px" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
                </div>
                <div className="flex flex-col py-1 pr-2">
                  <span className="w-fit rounded-full bg-canvas px-2.5 py-1 text-[11px] text-ink">{a.tag}</span>
                  <h3 className="mt-3 font-display text-[18px] leading-[1.18] tracking-[-0.015em] text-ink transition-colors group-hover:text-signal">{a.title}</h3>
                  <span className="mt-auto flex items-center justify-between pt-4 text-[12px] text-muted">
                    {a.date} · {a.read} read
                    <ArrowDot tone="signal" size="sm" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {more.length > 0 && (
        <Section id="archive">
          <SectionHead label="From the archive" index={2} title="More to" muted="read" />
          <div data-stagger data-anim="rise" className="mt-12 grid gap-x-4 gap-y-10 md:grid-cols-3">
            {more.map((a) => (
              <InsightCard key={a.slug} article={a} />
            ))}
          </div>
        </Section>
      )}

      <CtaBlock title="Rather talk it through?" muted="Book a call." />
    </>
  );
}
