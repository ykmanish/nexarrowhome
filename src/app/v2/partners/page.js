import { Check } from "lucide-react";
import { LOOK_FOR, STEPS, WHITE_LABEL, profileMail } from "@/content/partners";
import { pageSeo } from "@/content/seo";
import { v2Meta } from "@/lib/meta";
import { paths, v2 } from "@/lib/routes";
import { PHOTOS } from "@/components/v2/data";
import { CardGrid, CoalPanel, CtaBlock, PageHero, Statement } from "@/components/v2/sections";
import { BookButton, Button, Rail, Section, SectionHead, TextLink, Title } from "@/components/v2/ui";

export const metadata = v2Meta({ ...pageSeo.partners, path: paths.partners });

const STEP_ICONS = ["file", "chat", "code", "hand"];

/** v2 partner network: how freelancers join, and white-label development for agencies. */
export default function V2Partners() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: v2.home }, { label: "Partner network" }]}
        badge="Partner network · open"
        lines={[
          [
            "Build with us",
            {
              tiles: [
                ["code", "ink"],
                ["hand", "signal"],
                ["rocket", "gradient"],
              ],
            },
          ],
          [{ muted: "as a partner" }],
        ]}
        intro="A small network of independent engineers and designers for specialist and overflow work, and the development team behind agencies. No employee roles are open right now."
        actions={
          <Button href={profileMail} external>
            Send your profile
          </Button>
        }
        proof={<TextLink href="#agencies">For agencies</TextLink>}
      />

      <Statement
        label="For freelancers"
        index={1}
        photo={PHOTOS.coding}
        text="Real work, paid at your rate, with a written brief and milestones agreed before you start."
        muted="Remote and async-friendly. You keep your own clients; we bring you in when a project needs your skills."
      />

      <Section id="freelancers">
        <SectionHead label="How joining works" index={2} title="Four steps," muted="no free samples" />
        <CardGrid className="mt-12" cols={4} dark={0} items={STEPS.map(([title, copy], i) => ({ icon: STEP_ICONS[i % STEP_ICONS.length], title, copy }))} />
        <div data-anim="rise" className="mt-3 grid gap-8 rounded-[14px] bg-card p-6 ring-1 ring-line md:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[12.5px] text-muted">What we look for</p>
            <ul className="mt-4 space-y-3">
              {LOOK_FOR.map((l) => (
                <li key={l} className="flex items-center gap-3 text-[15px] text-ink">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-signal text-white">
                    <Check size={13} strokeWidth={2.6} />
                  </span>
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <Button href={profileMail} external tone="dark">
            Send your profile
          </Button>
        </div>
      </Section>

      <Section id="agencies">
        <CoalPanel>
          <Rail label="For agencies" index={3} light />
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Title light anim={false} muted="under your brand.">
                Your development team,
              </Title>
              <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-white/65">
                When your development capacity is full, we build for your client under your name, with an NDA by default, invoiced from our EU company. Quoted per project or as monthly capacity, after a short call about your pipeline.
              </p>
              <div className="mt-8">
                <BookButton>Talk partnership</BookButton>
              </div>
            </div>
            <ul data-stagger data-anim="rise" className="grid content-end gap-2">
              {WHITE_LABEL.map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-[12px] bg-white/[.06] px-5 py-4 text-[15px] ring-1 ring-white/10">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-signal text-white">
                    <Check size={13} strokeWidth={2.6} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </CoalPanel>
      </Section>

      <CtaBlock title="A small first task," muted="to test us." />
    </>
  );
}
