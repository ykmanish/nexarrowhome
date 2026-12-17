import { pageSeo } from "@/content/seo";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { CardGrid, CtaBlock, PageHero, ProcessSteps, ProjectList, ReelSection } from "@/components/v2/sections";
import { BookButton, Section, SectionHead, TextLink } from "@/components/v2/ui";

export const metadata = v2Meta({ ...pageSeo.work, path: paths.work });

const CHAPTERS = [
  { icon: "search", title: "The situation", copy: "Who the typical client is, how the work runs today, and why it stopped holding." },
  { icon: "branch", title: "The approach", copy: "The decisions made before any code: what to keep, what to replace and what ships first." },
  { icon: "boxes", title: "What gets built", copy: "Every part of the system, in plain words, with what it does for the people using it." },
  { icon: "calendar", title: "Week by week", copy: "The timeline from first call to launch, with when each payment falls due." },
  { icon: "zap", title: "The outcome", copy: "What it is designed to change, as goals you can check, labelled as goals." },
  { icon: "support", title: "After launch", copy: "What support covers once it is live, and how it keeps improving." },
];

/**
 * v2 playbooks: the reel, the list, what each one covers and how a project
 * runs. Playbooks show how a typical engagement runs; they are never
 * presented as past client work.
 */
export default function V2Work() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "Playbooks" }]}
        badge="Five playbooks"
        lines={[
          [
            "How we solve",
            {
              tiles: [
                ["search", "ink"],
                ["flow", "signal"],
                ["rocket", "gradient"],
              ],
            },
          ],
          [{ muted: "common problems" }],
        ]}
        intro="Five common problems, each followed from the first conversation to life after launch: the situation, the approach, what gets built, and how it ships week by week."
        actions={<BookButton />}
        proof={<TextLink href={v2.services}>Explore services</TextLink>}
      />
      <ReelSection index={1} label="All playbooks" />
      <ProjectList index={2} title="Five problems," muted="followed to launch" />
      <Section id="chapters">
        <SectionHead label="Inside every playbook" index={3} title="Six chapters," muted="nothing left vague" />
        <CardGrid className="mt-12" dark={3} items={CHAPTERS} />
      </Section>
      <ProcessSteps index={4} />
      <CtaBlock title="Have a problem like these?" />
    </>
  );
}
