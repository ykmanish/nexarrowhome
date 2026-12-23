import { CalendarCheck, FileCheck2, KeyRound, MapPin } from "lucide-react";
import { valueProps } from "@/content/company";
import Accordion from "@/components/site/Accordion";
import BookCall from "@/components/site/BookCall";
import { Chip, Ground, Heading, Label, Sprite, cx } from "@/components/site/ui";

/**
 * What working with us is like. Left, the six promises as an accordion; right,
 * the card that sums them up, with an example app and the figure people ask
 * about first.
 */
export default function Difference() {
  return (
    <section className="edge scroll-mt-24 py-1.5 md:py-2.5">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-6">
        <div className="px-2.5 pt-6 md:px-5 lg:pt-10">
          <div data-anim="fade">
            <Label>The difference</Label>
          </div>
          <Heading className="mt-6 lg:mt-8" lead="A calmer {ball} way" tail="to get it built." />
          <div data-anim="fade" className="mt-7 flex flex-wrap gap-1.5">
            <Chip icon={FileCheck2}>Fixed price</Chip>
            <Chip icon={CalendarCheck}>Weekly demos</Chip>
            <Chip icon={KeyRound}>Your code</Chip>
          </div>
          <Accordion className="-mx-2.5 mt-10 md:-mx-1 lg:mt-14" items={valueProps.map((v) => ({ title: v.title, body: <p>{v.copy}</p> }))} />
        </div>

        <div className="grid gap-6 rounded-[1.75rem] bg-paper p-5 md:grid-cols-2 md:rounded-4xl md:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-12">
            <div>
              <p className="flex items-center gap-2.5 text-[13px]">
                <MapPin size={17} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
                TALLINN, EU
              </p>
              <p className="mt-6 max-w-[21rem] text-[16.5px] leading-relaxed text-ink-soft">
                One small team for design, code and launch. You talk to the person who runs your project, from the first call to the day it
                goes live, and after.
              </p>
            </div>
            <div>
              <Heading as="p" size="sub" lead="One team," tail="one contract, one price." />
              <BookCall wide className="mt-7">
                Book a free call
              </BookCall>
            </div>
          </div>

          <div data-anim="clip" className="relative min-h-[560px] overflow-hidden rounded-3xl">
            <div data-scrub="zoom" className="absolute inset-0">
              <Ground name="green" tall />
              <Sprite
                name="app"
                alt="Example of a mobile app for walking trails"
                sizes="(min-width: 1024px) 24vw, 42vw"
                className="absolute left-1/2 top-[10%] w-[66%] max-w-[320px] -translate-x-1/2"
              />
            </div>
            <Chip tone="white" className="absolute right-4 top-4">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              Example app
            </Chip>
            <div className="absolute bottom-4 left-4 w-[min(15rem,calc(100%-2rem))] overflow-hidden rounded-3xl bg-white text-[#0b0c10]">
              <div className="p-5 pb-4">
                <p className="text-[13px] text-[#646978]">Longest wait for a reply</p>
                <p className="mt-2 font-display text-[3.2rem] leading-none tracking-[-0.05em]">
                  <span data-count="24" data-count-suffix="h">
                    24h
                  </span>
                </p>
              </div>
              <div className="grid grid-cols-7 gap-1 px-5 pb-5" aria-hidden="true">
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                  <span
                    key={i}
                    className={cx("grid h-8 place-items-center rounded-lg text-[11.5px]", i === 2 ? "bg-accent" : "bg-[#f1f3f9] text-[#646978]")}
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
