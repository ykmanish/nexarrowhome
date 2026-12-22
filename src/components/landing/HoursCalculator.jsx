"use client";

import { useState } from "react";

const money = (n) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
const whole = (n) => new Intl.NumberFormat("en-IE", { maximumFractionDigits: 0 }).format(n);

function Slider({ id, label, value, min, max, onChange, format }) {
  return (
    <label htmlFor={id} className="block">
      <span className="flex items-baseline justify-between gap-6">
        <span className="text-[16px]">{label}</span>
        <output htmlFor={id} className="shrink-0 whitespace-nowrap font-display text-[1.6rem] leading-none tracking-[-0.03em]">
          {format(value)}
        </output>
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-4"
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` }}
      />
    </label>
  );
}

/**
 * The /automate estimate: the visitor's own team size, hours and cost, times
 * a conservative share that automation could take. Plain arithmetic, shown
 * as an estimate, never as a result we have delivered.
 */
export default function HoursCalculator({ people, hours, rate, share, shareNote }) {
  const [p, setP] = useState(people.start);
  const [h, setH] = useState(hours.start);
  const [r, setR] = useState(rate.start);

  const weeklyHours = p * h;
  const savedHours = weeklyHours * share * 46;
  const savedCost = savedHours * r;

  return (
    <div className="grid gap-3 md:gap-4">
      <div className="space-y-8 rounded-3xl bg-mist p-6 md:p-8">
        <Slider id="calc-people" {...people} value={p} onChange={setP} format={(v) => v} />
        <Slider id="calc-hours" {...hours} value={h} onChange={setH} format={(v) => `${v} h`} />
        <Slider id="calc-rate" {...rate} value={r} onChange={setR} format={money} />
      </div>
      <dl className="grid grid-cols-2 gap-3 md:gap-4" aria-live="polite">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-mist p-6 md:p-7">
          <dt className="text-[14.5px] text-ink-soft">Hours per week today</dt>
          <dd className="font-display text-[clamp(1.9rem,2.9vw,3.4rem)] leading-[0.9] tracking-[-0.045em]">{whole(weeklyHours)}</dd>
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-mist p-6 md:p-7">
          <dt className="text-[14.5px] text-ink-soft">Hours back per year</dt>
          <dd className="font-display text-[clamp(1.9rem,2.9vw,3.4rem)] leading-[0.9] tracking-[-0.045em]">{whole(savedHours)}</dd>
        </div>
        <div className="col-span-2 flex flex-col justify-between gap-10 rounded-3xl bg-accent p-6 text-[#0b0c10] md:p-7">
          <dt className="text-[14.5px]">Estimated value per year</dt>
          <dd className="font-display text-[clamp(3rem,6vw,7rem)] leading-[0.85] tracking-[-0.055em]">{money(savedCost)}</dd>
        </div>
      </dl>
      <p className="text-[14.5px] leading-relaxed text-muted">{shareNote} Based on 46 working weeks a year.</p>
    </div>
  );
}
