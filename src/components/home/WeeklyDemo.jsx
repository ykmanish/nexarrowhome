import { Eye, MessageCircle, MousePointerClick } from "lucide-react";
import { paths } from "@/lib/routes";
import { CardDevice, Ground, Heading, Label, RoundArrow, Section, Sprite, TextLink } from "@/components/site/ui";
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
        <div data-anim="clip" className="relative min-h-[690px] overflow-hidden rounded-[1.75rem] md:min-h-[760px] md:rounded-4xl">
          <div data-scrub="zoom" className="absolute inset-0">
            <Ground name="blue" tall="phone" />
            <Sprite
              name="shop"
              alt="Example of an online store, open on a laptop and on a phone"
              sizes="(min-width: 1024px) 58vw, 72vw"
              className="absolute left-1/2 top-[4%] w-[100%] -translate-x-1/2 sm:top-[6%] sm:w-[98%]"
            />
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
            <div data-anim="rise" className="relative flex min-h-[290px] w-[48%] max-w-[240px] flex-col overflow-hidden rounded-3xl p-4 text-[#0b0c10] sm:min-h-[330px]">
              <Ground name="lime" tall veil="upper" />
              <p className="relative text-[14px] leading-snug">A new version to click, every week of the build</p>
              <CardDevice name="clock" sizes="190px" className="-mx-4 -mb-4 mt-4" imgClassName="w-[76%]" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
