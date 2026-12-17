import { Check, Clock } from "lucide-react";
import { bookingHref, company } from "@/content/company";
import { paths } from "@/lib/routes";
import { Button, StarRing, cx } from "@/components/site/ui";

const GETS = [
  "A straight read on whether custom software is the right fix",
  "A practical direction: what to build first, and what to skip",
  "A rough price range, in writing, within 24 hours",
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const SLOTS = ["09:30", "11:00", "14:00", "16:30"];

/**
 * The offer that closes the home page: a free 30-minute call on EU blue,
 * framed by what you walk away with and a small illustrative calendar with
 * a slot picked.
 */
export default function OfferCTA() {
  const booking = company.booking || bookingHref;
  const external = Boolean(company.booking);

  return (
    <section id="start" className="gutter scroll-mt-24 bg-paper py-20 lg:py-28">
      <div data-anim="rise" className="relative overflow-hidden rounded-xl bg-accent text-white dark:bg-night-2">
        <StarRing className="pointer-events-none absolute -right-28 -top-28 size-[480px] text-white/10" strokeWidth={0.9} />
        <div className="relative grid gap-12 p-7 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:p-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-[4px] border border-white/25 px-3 py-1 text-[14px] text-white/90">
              <Clock size={14} /> Free, 30 minutes, no obligation
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.03] tracking-[-0.03em]">
              Get a straight answer
              <span className="block text-white/65">on your build.</span>
            </h2>
            <ul className="mt-8 space-y-3.5">
              {GETS.map((g) => (
                <li key={g} className="flex items-start gap-3 text-[17px] leading-snug">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-[4px] bg-gold text-gold-ink">
                    <Check size={13} strokeWidth={2.6} />
                  </span>
                  {g}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button
                href={booking}
                external={external}
                variant="white"
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                Pick a time
              </Button>
              <Button href={paths.contact} variant="ghost" arrow={false}>
                Or send a short brief
              </Button>
            </div>
            <p className="mt-6 text-[14.5px] text-white/70">
              No sales deck. If we are not the right fit, we will say so and point you elsewhere.
            </p>
          </div>

          <div aria-hidden="true" className="rounded-lg bg-white p-5 text-[#0a1b3d] shadow-[0_40px_80px_-40px_rgba(3,11,34,.6)] sm:p-7">
            <div className="flex items-center justify-between">
              <p className="text-[16px] font-medium">Intro call · 30 min</p>
              <span className="flex items-center gap-1.5 text-[13px] text-[#56637d]">
                <span className="pulse-dot size-2 rounded-full bg-[#1f9d55]" /> Pick any free slot
              </span>
            </div>
            <div className="mt-5 grid grid-cols-5 gap-2 text-center">
              {DAYS.map((d) => (
                <div key={d}>
                  <p className="text-[13px] text-[#56637d]">{d}</p>
                  <div className="mt-2 space-y-2">
                    {SLOTS.map((s, i) => {
                      const mine = d === "Thu" && i === 1;
                      const taken = (d === "Mon" && i < 2) || (d === "Wed" && i === 2) || (d === "Fri" && i === 0);
                      return (
                        <span
                          key={s}
                          className={cx(
                            "block rounded-[4px] py-2 text-[12.5px]",
                            mine
                              ? "bg-[#003399] text-white ring-2 ring-[#ffcc00]"
                              : taken
                                ? "bg-[#f4f6fa] text-[#0a1b3d]/30 line-through"
                                : "border border-[#e3e8f0] text-[#0a1b3d]",
                          )}
                        >
                          {s}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between rounded-md bg-[#f4f6fa] px-4 py-3 text-[14.5px]">
              <span>
                <span className="text-[#56637d]">Your call</span> · Thu 11:00, your time zone
              </span>
              <Check size={16} className="text-[#003399]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
