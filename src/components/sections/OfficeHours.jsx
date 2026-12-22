"use client";

import { useEffect, useRef, useState } from "react";
import { officeHours } from "@/content/company";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect, whenNear } from "@/lib/motion";
import { cx } from "@/components/site/ui";

/** The chart runs from 8 in the morning in Tallinn to 2 at night. */
const FROM = 8;
const SPAN = 18;
const HOME = "Europe/Tallinn";
/** Winter values, used until the browser has worked out today's. */
const USUAL = { "Europe/Tallinn": 0, "Europe/Berlin": -1, "Europe/London": -2, "America/New_York": -7 };

const pct = (h) => `${((h - FROM) / SPAN) * 100}%`;

/** Hour, minute and weekday right now in a time zone. */
function clock(zone, date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", weekday: "short", day: "numeric", hourCycle: "h23" })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return { h: Number(parts.hour), m: Number(parts.minute), day: parts.weekday, date: Number(parts.day), text: `${parts.hour}:${parts.minute}` };
}

/** Hours between a zone and Tallinn, whole-day jumps included. */
function offset(zone, date) {
  const a = clock(zone, date);
  const b = clock(HOME, date);
  let d = a.h + a.m / 60 - (b.h + b.m / 60);
  if (d > 12) d -= 24;
  if (d < -12) d += 24;
  return Math.round(d * 2) / 2;
}

/**
 * Office hours in four cities on one line, drawn in Tallinn time, with the
 * hours we share lit up and a line for right now. The server renders the
 * usual offsets; the browser then puts in today's, so daylight saving and the
 * clocks are always right.
 */
export default function OfficeHours() {
  const [now, setNow] = useState(null);
  const root = useRef(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 20000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const build = () => {
      gsap.fromTo(
        "[data-hours]",
        { scaleX: 0, transformOrigin: "0% 50%" },
        { scaleX: 1, duration: 1.3, ease: "power3.inOut", stagger: 0.12, scrollTrigger: { trigger: root.current, start: "top 82%", once: true } },
      );
    };
    return whenNear(root.current, () => {
      const ctx = gsap.context(build, root);
      return () => ctx.revert();
    });
  }, []);

  const home = now && clock(HOME, now);
  const here = home ? home.h + home.m / 60 : null;
  // After midnight the line belongs at the right-hand end of the chart.
  const at = here === null ? null : here < FROM - 6 ? here + 24 : here;
  const visible = at !== null && at >= FROM && at <= FROM + SPAN;
  const open = home && !["Sat", "Sun"].includes(home.day) && home.h >= 9 && home.h < 18;

  return (
    <div ref={root}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-[clamp(1.35rem,1.75vw,2.1rem)] leading-tight tracking-[-0.03em]">
          {home ? `It is ${home.text} in Tallinn` : "Our day and yours"}
        </p>
        <p className="flex items-center gap-2 text-[14px] text-ink-soft">
          <span aria-hidden="true" className={cx("size-2 rounded-full", open ? "pulse-dot bg-ok" : "bg-accent")} />
          <span>{home ? (open ? "We are at our desks" : "We reply within 24 hours") : "Replies within 24 hours"}</span>
        </p>
      </div>

      <ul className="relative mt-8 space-y-3">
        {officeHours.map((o) => {
          const d = now ? offset(o.zone, now) : (USUAL[o.zone] ?? 0);
          const start = 9 - d;
          const end = 18 - d;
          const time = now && clock(o.zone, now).text;
          return (
            <li key={o.city} className="grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-3 text-[14px] sm:grid-cols-[6.5rem_minmax(0,1fr)_3.25rem]">
              <span>{o.city}</span>
              <span className="relative block h-11 rounded-2xl bg-mist">
                <span
                  data-hours
                  className={cx("absolute inset-y-1 rounded-xl", o.home ? "bg-accent" : "bg-sky-soft")}
                  style={{ left: pct(start), width: `${((end - start) / SPAN) * 100}%` }}
                />
                {!o.home && (
                  <span
                    data-hours
                    aria-hidden="true"
                    className="absolute inset-y-1 rounded-xl bg-lime"
                    style={{ left: pct(Math.max(9, start)), width: `${(Math.max(0, Math.min(18, end) - Math.max(9, start)) / SPAN) * 100}%` }}
                  />
                )}
                <span className="absolute inset-y-0 flex items-center whitespace-nowrap pl-3 text-[12px] text-[#0b0c10] sm:text-[12.5px]" style={{ left: pct(start) }}>
                  <span className="sr-only">Office hours </span>9 to 18
                </span>
              </span>
              <span className="hidden text-right tabular-nums text-ink-soft sm:block">{time || "9 to 18"}</span>
            </li>
          );
        })}
        {visible && (
          <li aria-hidden="true" className="pointer-events-none absolute -inset-y-2 left-[calc(5.25rem+0.75rem)] right-0 sm:left-[calc(6.5rem+0.75rem)] sm:right-[calc(3.25rem+0.75rem)]">
            <span className="absolute inset-y-0 w-px bg-ink" style={{ left: pct(at) }}>
              <span className="absolute -left-[3px] -top-1 size-[7px] rounded-full bg-ink" />
            </span>
          </li>
        )}
      </ul>

      <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-muted">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-[4px] bg-accent" /> Our hours
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-[4px] bg-lime" /> Hours we share
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-[4px] bg-sky-soft" /> Your other hours
        </span>
      </p>
    </div>
  );
}
