import { notFound } from "next/navigation";
import { getInsight, insights } from "@/content/insights";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { isoMonth } from "@/lib/schema";
import { CtaBlock, DocBody, FactPills, HeroPhoto, InsightsSection, PageHero } from "@/components/v2/sections";
import { BookButton, TextLink } from "@/components/v2/ui";

export function generateStaticParams() {
  return insights.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getInsight(slug);
  return a
    ? v2Meta({ title: a.seoTitle, description: a.excerpt, keywords: a.keywords, path: paths.article(a.slug), type: "article", published: isoMonth(a.date), section: a.tag })
    : {};
}

/** One article: a centred heading, the cover, the text beside a sticky table of contents, then three more. */
export default async function V2Article({ params }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();
  const related = insights.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "Insights", href: v2.insights }, { label: article.tag }]}
        badge={article.tag}
        lines={[[article.title]]}
        intro={article.excerpt}
      >
        <FactPills
          facts={[
            ["Published", article.date],
            ["Reading", `${article.read} read`],
            ["Sections", String(article.content.length)],
          ]}
        />
        {article.photo && <HeroPhoto photo={article.photo} />}
      </PageHero>

      <DocBody
        sections={article.content}
        aside={
          <div className="mt-5 hidden flex-col items-start gap-4 lg:flex">
            <BookButton>Talk it through</BookButton>
            <TextLink href={v2.insights}>All insights</TextLink>
          </div>
        }
        footer={
          article.photo && (
            <p className="border-t border-line pt-6 text-[12.5px] text-muted">
              Cover photo: {article.photo.credit} on{" "}
              <a href={article.photo.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {article.photo.source}
              </a>
            </p>
          )
        }
      />

      <InsightsSection items={related} index={2} label="Keep reading" title="Three more" muted="from the archive" />
      <CtaBlock />
    </>
  );
}
