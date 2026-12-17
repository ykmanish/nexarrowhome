import AboutBento from "@/components/home/AboutBento";
import BigStatement from "@/components/home/BigStatement";
import FeatureMarquee from "@/components/home/FeatureMarquee";
import Funnel from "@/components/home/Funnel";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import OfferCTA from "@/components/home/OfferCTA";
import PainStack from "@/components/home/PainStack";
import PlaybookTable from "@/components/home/PlaybookTable";
import ProofGrid from "@/components/home/ProofGrid";
import ServiceCarousel from "@/components/home/ServiceCarousel";
import DeliveryTrail from "@/components/sections/DeliveryTrail";
import FAQ from "@/components/sections/FAQ";
import JsonLd from "@/components/site/JsonLd";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.home, path: paths.home, absolute: true });

/**
 * Ordered as a visitor decides: the promise and what we build, the pain they
 * recognise, the change we make, the help on offer, what working with us
 * looks like, proof in the form of playbooks and commitments, the process,
 * then one clear offer, and the questions left over.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={webPage({ path: paths.home, name: pageSeo.home.title, description: pageSeo.home.description })} />
      <Hero />
      <FeatureMarquee />
      <AboutBento />
      <PainStack />
      <Funnel />
      <BigStatement />
      <ServiceCarousel />
      <HowItWorks />
      <PlaybookTable />
      <ProofGrid />
      <DeliveryTrail />
      <OfferCTA />
      <FAQ />
    </>
  );
}
