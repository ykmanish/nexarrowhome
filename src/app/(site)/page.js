import Difference from "@/components/home/Difference";
import Engagements from "@/components/home/Engagements";
import Europe from "@/components/home/Europe";
import HomeHero from "@/components/home/HomeHero";
import Intro from "@/components/home/Intro";
import LatestInsights from "@/components/home/LatestInsights";
import Playbooks from "@/components/home/Playbooks";
import Promises from "@/components/home/Promises";
import Services from "@/components/home/Services";
import WeeklyDemo from "@/components/home/WeeklyDemo";
import Audiences from "@/components/sections/Audiences";
import FAQ from "@/components/sections/FAQ";
import ProcessStack from "@/components/sections/ProcessStack";
import JsonLd from "@/components/site/JsonLd";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.home, path: paths.home, absolute: true });

/**
 * Ordered as a buyer decides: what we are, facts they can check, what makes
 * working with us different, what we build, how it feels week by week, how we
 * would solve a problem like theirs, the steps, what they can hold us to, who
 * it is for, how to begin, where we are, and the questions left over.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={webPage({ path: paths.home, name: pageSeo.home.title, description: pageSeo.home.description })} />
      <HomeHero />
      <Intro />
      <Difference />
      <Services />
      <WeeklyDemo />
      <Playbooks />
      <ProcessStack />
      <Promises />
      <Audiences />
      <Engagements />
      <Europe />
      <LatestInsights />
      <FAQ />
    </>
  );
}
