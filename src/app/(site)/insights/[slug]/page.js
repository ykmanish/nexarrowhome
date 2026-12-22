import { notFound } from "next/navigation";
import InsightCard from "@/components/sections/InsightCard";
import PageHero from "@/components/sections/PageHero";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { ART_SPRITE, Button, Chip, GROUND_TEXT, SectionHead, Section } from "@/components/site/ui";
import { company } from "@/content/company";
import { getInsight, insights } from "@/content/insights";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { blogPosting, isoMonth } from "@/lib/schema";

export function generateStaticParams() {
  return insights.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return {};
  return pageMeta({
    title: a.seoTitle,
    description: a.excerpt,
    keywords: a.keywords,
    path: paths.article(a.slug),
    type: "article",
    published: isoMonth(a.date),
    section: a.tag,
    tags: a.keywords,
  });
}

/** One article, set for reading: contents held on the left, a comfortable column in the middle. */
export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();

  const at = insights.indexOf(article);
  const related = [1, 2, 3].map((n) => insights[(at + n) % insights.length]);
  const chip = GROUND_TEXT[article.ground] === "text-white" ? "glass" : "white";

  return (
    <>
      <JsonLd data={blogPosting(article)} />
      <PageHero
        ground={article.ground}
        sprite={ART_SPRITE[article.art]}
        crumbs={[{ label: "Insights", href: paths.insights }, { label: article.tag }]}
        lead={article.title}
        intro={article.excerpt}
        size="long"
      >
        <Chip tone={chip}>{article.date}</Chip>
        <Chip tone={chip}>{article.read} read</Chip>
        <Chip tone={chip}>By {company.short}</Chip>
      </PageHero>

      <Section className="pb-12 md:pb-16 lg:pb-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <nav aria-label="In this article" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[14px] text-muted">In this article</p>
            <ol className="mt-5 space-y-3.5">
              {article.content.map((sec, i) => (
                <li key={sec.h}>
                  <a href={`#part-${i + 1}`} className="flex gap-4 text-[15px] leading-snug text-ink-soft transition-colors duration-300 hover:text-ink">
                    <span className="w-4 shrink-0 text-muted">{i + 1}</span>
                    <span>{sec.h}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="max-w-[46rem] space-y-14 lg:space-y-20">
            {article.content.map((sec, i) => (
              <section key={sec.h} id={`part-${i + 1}`} className="scroll-mt-28">
                <h2 className="font-display text-[clamp(1.7rem,2.7vw,3.2rem)] leading-[1.06] tracking-[-0.038em]">{sec.h}</h2>
                <div className="prose-body mt-6 text-[18px] leading-[1.7] text-ink-soft lg:text-[19px]">
                  {sec.p.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>
            ))}
            <aside className="rounded-[1.75rem] bg-accent p-6 text-[#0b0c10] md:rounded-4xl md:p-9">
              <p className="font-display text-[clamp(1.6rem,2.4vw,2.8rem)] leading-[1.06] tracking-[-0.038em]">Is this about your project too</p>
              <p className="mt-4 max-w-[34rem] text-[17px] leading-relaxed">
                Tell us where you are with it. You get an honest first opinion on a free call, whether or not you hire us.
              </p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <BookCall variant="dark">Book a free call</BookCall>
                <Button href={paths.contact} variant="line">
                  Write to us
                </Button>
              </div>
            </aside>
          </article>
        </div>
      </Section>

      <Section className="pb-10 md:pb-14 lg:pb-16 !pt-4">
        <SectionHead label="Keep reading" lead="More on {spark} the" tail="same kind of question." />
        <ul data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:grid-cols-3 md:gap-5 lg:mt-16">
          {related.map((a) => (
            <li key={a.slug}>
              <InsightCard article={a} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
