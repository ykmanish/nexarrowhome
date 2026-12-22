import { notFound } from "next/navigation";
import FAQ from "@/components/sections/FAQ";
import PageHero from "@/components/sections/PageHero";
import StepsTrack from "@/components/sections/StepsTrack";
import { Deliverables, Included, MoreServices, Overview, RelatedPlaybooks } from "@/components/services/ServiceParts";
import BookCall from "@/components/site/BookCall";
import JsonLd from "@/components/site/JsonLd";
import { Button } from "@/components/site/ui";
import { getService, services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { service } from "@/lib/schema";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ ...s.seo, path: paths.service(s.slug) });
}

/** One service: the promise, what is in it, what exists at the end, the steps and the questions. */
export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const at = services.indexOf(s);
  const more = [1, 2, 3].map((n) => services[(at + n) % services.length]);
  const white = ["blue", "orange", "green", "ink"].includes(s.ground);

  return (
    <>
      <JsonLd data={service(s)} />
      <PageHero
        ground={s.ground}
        sprite={s.sprite}
        crumbs={[{ label: "Services", href: paths.services }, { label: s.name }]}
        lead={s.titleLines[0]}
        tail={s.titleLines[1]}
        intro={s.subtitle}
        size="long"
      >
        <BookCall variant={white ? "white" : "dark"}>Book a free call</BookCall>
        <Button href={paths.contact} variant={white ? "ghost" : "line"}>
          Ask for a price
        </Button>
      </PageHero>
      <Overview service={s} />
      <Included service={s} />
      <Deliverables service={s} />
      <StepsTrack
        lead="From first call"
        tail="to live, in six steps."
        steps={s.process.map((step) => ({ title: step.t, copy: step.c }))}
        action={{ href: paths.approach, label: "How we work" }}
      />
      <RelatedPlaybooks items={caseStudies.filter((c) => c.service === s.slug)} />
      <FAQ items={s.faqs} lead="Good questions {dash} to" tail="ask before you begin." ground="sky" sprite="search" />
      <MoreServices items={more} />
    </>
  );
}
