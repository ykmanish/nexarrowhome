import CrossBorder from "@/components/sections/CrossBorder";
import FAQ from "@/components/sections/FAQ";
import PageHero from "@/components/sections/PageHero";
import Payments from "@/components/sections/Payments";
import Problems from "@/components/sections/Problems";
import ProcessStack from "@/components/sections/ProcessStack";
import Safeguards from "@/components/sections/Safeguards";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { Button, Label, Section, Statement } from "@/components/site/ui";
import { faqs } from "@/content/company";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.approach, path: paths.approach });

/** How a project runs: the reasons for the process, the steps, the money and the safety net. */
export default function ApproachPage() {
  return (
    <>
      <JsonLd data={webPage({ path: paths.approach, name: pageSeo.approach.title, description: pageSeo.approach.description })} />
      <PageHero
        ground="blue"
        sprite="clock"
        crumbs={[{ label: "Process" }]}
        lead="One price, six steps,"
        tail="a demo every week."
        intro="Good projects are a little boring: clear steps, no surprises, and something new to look at every week. This is how we keep them that way."
      >
        <BookCall variant="white">Book a free call</BookCall>
        <Button href="#payments" variant="ghost">
          See how payments work
        </Button>
      </PageHero>
      <Section className="pb-10 md:pb-14 lg:pb-16">
        <Label as="h2">The idea</Label>
        <Statement
          className="mt-7 lg:mt-9"
          lead="Most projects do not fail because of code. {dash} They fail because nobody said what was being built, what it would cost, or when it would be done. {arrow} So we say all three before we begin."
        />
      </Section>
      <Problems />
      <ProcessStack action={false} />
      <Safeguards />
      <Payments />
      <CrossBorder />
      <FAQ items={faqs.slice(8)} lead="The practical {dash}" tail="questions, answered." ground="orange" sprite="lock" />
    </>
  );
}
