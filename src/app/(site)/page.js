import Commitments from "@/components/home/Commitments";
import HomeHero from "@/components/home/HomeHero";
import OfferCTA from "@/components/home/OfferCTA";
import Problems from "@/components/home/Problems";
import ServicesGrid from "@/components/home/ServicesGrid";
import TrustBand from "@/components/home/TrustBand";
import Audiences from "@/components/sections/Audiences";
import CaseStudies from "@/components/sections/CaseStudies";
import DeliveryTrail from "@/components/sections/DeliveryTrail";
import FAQ from "@/components/sections/FAQ";
import JsonLd from "@/components/site/JsonLd";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.home, path: paths.home, absolute: true });

/**
 * Ordered as a client decides: the promise and the registered company, the
 * facts they can check, the problems they recognise, what we build, how we
 * deliver, how we would solve it, what they can hold us to, who we work
 * with, then one clear offer and the questions left over.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={webPage({ path: paths.home, name: pageSeo.home.title, description: pageSeo.home.description })} />
      <HomeHero />
      <TrustBand />
      <Problems />
      <ServicesGrid />
      <DeliveryTrail />
      <CaseStudies tone="mist" />
      <Commitments />
      <Audiences />
      <OfferCTA />
      <FAQ tone="mist" />
    </>
  );
}
