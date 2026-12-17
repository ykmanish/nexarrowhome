import { insights } from "@/content/insights";
import { pageSeo } from "@/content/seo";
import { v2Meta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import {
  CtaBlock,
  FaqSection,
  InsightsSection,
  PageHero,
  Pricing,
  ProcessSteps,
  ProjectList,
  Proof,
  ReelSection,
  ServiceCards,
  ToolStrip,
  WhyBento,
} from "@/components/v2/sections";
import { BookButton } from "@/components/v2/ui";

export const metadata = v2Meta({ ...pageSeo.home, path: paths.home, absolute: true });

/**
 * v2 home, after the reference: a centred opening with icon tiles in the
 * headline, a reel of playbooks, the tool strip, the service cards, a bento of
 * reasons, then the playbook list, the process, pricing, questions, writing
 * and one closing card. Each section carries its number on the rail.
 */
export default function V2Home() {
  return (
    <>
      <PageHero
        badge="Available for new projects"
        lines={[
          [
            "Custom software",
            {
              tiles: [
                ["code", "ink"],
                ["spark", "gradient"],
                ["cloud", "signal"],
              ],
            },
            "and AI",
          ],
          ["that runs your business"],
        ]}
        intro="We build custom software, SaaS and AI automation for growing teams in the UK, Europe, the US and India. Fixed prices, weekly demos, and you own the code."
        actions={<BookButton>Work with us</BookButton>}
        proof={<Proof />}
      />
      <ReelSection index={1} />
      <ToolStrip />
      <ServiceCards index={2} />
      <WhyBento index={3} />
      <ProjectList index={4} />
      <ProcessSteps index={5} />
      <Pricing index={6} />
      <FaqSection index={7} />
      <InsightsSection index={8} items={insights.slice(0, 3)} />
      <CtaBlock />
    </>
  );
}
