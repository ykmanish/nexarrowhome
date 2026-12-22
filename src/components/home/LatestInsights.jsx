import { insights } from "@/content/insights";
import { paths } from "@/lib/routes";
import InsightCard from "@/components/sections/InsightCard";
import { Button, SectionHead, Section } from "@/components/site/ui";

/** The three newest articles. */
export default function LatestInsights() {
  return (
    <Section className="pb-10 md:pb-14 lg:pb-16">
      <SectionHead
        label="Insights"
        lead="Good advice, {spark}"
        tail="free to take."
        intro="Short guides on planning, building and ranking a website or an app, written for the person who has to decide."
        action={
          <Button href={paths.insights} variant="outline">
            All articles
          </Button>
        }
      />
      <ul data-anim="rise" data-stagger className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:grid-cols-2 md:gap-5 lg:mt-16 lg:grid-cols-3">
        {insights.slice(0, 3).map((a, i) => (
          <li key={a.slug} className={i === 2 ? "md:col-span-2 lg:col-span-1" : undefined}>
            <InsightCard article={a} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
