import Engagements from "@/components/home/Engagements";
import FAQ from "@/components/sections/FAQ";
import PageHero from "@/components/sections/PageHero";
import Finder from "@/components/services/Finder";
import ServiceIndex from "@/components/services/ServiceIndex";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { Button, Label, Section, Statement } from "@/components/site/ui";
import { pageSeo } from "@/content/seo";
import { services, servicesFaqs } from "@/content/services";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { itemList, webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.services, path: paths.services });

/** All ten services, a finder for people who only know their goal, and how to begin. */
export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPage({ type: "CollectionPage", path: paths.services, name: pageSeo.services.title, description: pageSeo.services.description }),
          itemList({ name: "Nexarrow services", items: services.map((s) => ({ name: s.name, path: paths.service(s.slug) })) }),
        ]}
      />
      <PageHero
        ground="orange"
        sprite="shapes"
        crumbs={[{ label: "Services" }]}
        lead="Web, app and"
        tail="software services."
        intro="Ten services that cover everything from the first sketch to the thousandth visitor. Take one, or let one team look after all of it."
      >
        <BookCall variant="white">Book a free call</BookCall>
        <Button href={paths.contact} variant="ghost">
          Ask for a price
        </Button>
      </PageHero>

      <Section className="pb-12 md:pb-16 lg:pb-20">
        <Label as="h2">What we do</Label>
        <Statement
          className="mt-7 lg:mt-9"
          lead="Design, {web} code and launch belong together. {arrow} When one team does all three, nothing gets lost on the way, and one person answers for the result."
        />
      </Section>

      <ServiceIndex
        items={services.map(({ slug, code, name, short, copy, art, tags }) => ({ slug, code, name, short, copy, art, tags, href: paths.service(slug) }))}
      />
      <div className="h-3 md:h-5" />
      <Finder />
      <Engagements />
      <FAQ items={servicesFaqs} lead="Before you {dash} choose," tail="a few answers." ground="sky" sprite="search" />
    </>
  );
}
