import { Eye, MessageCircle, MousePointerClick } from "lucide-react";
import { paths } from "@/lib/routes";
import { Art, Ground, Heading, Label, RoundArrow, Section, Sprite, TextLink } from "@/components/site/ui";
import DemoCard from "./DemoCard";

const STEPS = [
  { icon: MousePointerClick, label: "Open the link" },
  { icon: Eye, label: "Try it yourself" },
  { icon: MessageCircle, label: "Tell us what to change" },
];

/**
 * How it feels while we build: one large picture with the week-by-week card
 * filling in as it scrolls past, and beside it what a client actually does.
 */
export default function WeeklyDemo() {
  return (
    <Section className="pb-14 md:pb-20 lg:pb-24">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        <div data-anim="clip" className="relative min-h-[560px] overflow-hidden rounded-[1.75rem] md:min-h-[680px] md:rounded-4xl lg:min-h-[760px]">
          <div data-scrub="zoom" className="absolute inset-0">
            <Art name="webapp" alt="Example of a web app dashboard on a laptop-sized screen" sizes="(min-width: 1024px) 52vw, 100vw" />
          </div>
          <DemoCard />
        </div>

        <div className="flex flex-col justify-between gap-14 lg:py-6">
          <div>
            <div data-anim="fade">
              <Label>While we build</Label>
            </div>
            <Heading className="mt-6 lg:mt-8" lead="See it working {dash}" tail="every single week." />
            <p data-anim="rise" className="mt-7 max-w-[30rem] text-[17px] leading-relaxed text-ink-soft">
              No long silence and no big reveal at the end. From the first weeks of the build you get a private link to the real thing. You
              open it on your own phone, and we talk about what you saw.
            </p>
            <ul data-anim="rise" data-stagger className="mt-9 grid gap-2 sm:grid-cols-3 lg:max-w-[36rem]">
              {STEPS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3.5 sm:flex-col sm:items-start sm:gap-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-paper">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="text-[15px] leading-snug">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="flex items-end gap-5">
              <RoundArrow href={paths.approach} label="See how we work" className="size-24 lg:size-32" icon={32} />
              <TextLink href={paths.approach} arrow={false} className="mb-2 hidden uppercase tracking-[0.02em] sm:inline-flex sm:text-[13px]">
                See how we work
              </TextLink>
            </div>
            <div data-anim="rise" className="relative aspect-[4/5] w-[44%] max-w-[230px] overflow-hidden rounded-3xl text-[#0b0c10]">
              <Ground name="lime" tall veil="bottom" />
              <Sprite name="clock" className="absolute left-[24%] top-[7%] w-[52%] sm:left-[12%] sm:top-[8%] sm:w-[76%]" />
              <p className="absolute inset-x-4 bottom-4 text-[14px] leading-snug">A new version to click, every week of the build</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
