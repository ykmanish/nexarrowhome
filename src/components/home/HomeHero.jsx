import Image from "next/image";
import { Check, CircleCheck, MonitorPlay } from "lucide-react";
import { company } from "@/content/company";
import { paths } from "@/lib/routes";
import BookCall from "@/components/site/BookCall";
import { DashboardVisual, Sky } from "@/components/site/visuals";
import { Button, Label } from "@/components/site/ui";

const PROMISES = ["Fixed price", "You own the code", `Reply ${company.reply}`];

/**
 * The opening, set like a European consultancy: the promise and two actions
 * on the left; on the right, an example interface on an EU-blue stage with
 * the registered company and this week's demo pinned to it, so the first
 * screen already answers "is this a real company, and how do they work?".
 */
export default function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <span
        aria-hidden="true"
        className="grid-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_20%_10%,#000_10%,transparent_65%)]"
      />

      <div className="gutter relative grid gap-14 pb-16 pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
        <div>
          <div data-anim="fade">
            <Label>EU-registered software company</Label>
          </div>

          <h1
            data-anim="rise"
            className="mt-6 max-w-[16ch] text-balance font-display text-[clamp(2.5rem,4.9vw,4.6rem)] leading-[1.04] tracking-[-0.032em] text-ink"
          >
            Custom software &amp; AI automation for teams{" "}
            <span className="text-accent dark:text-eu">that outgrew spreadsheets.</span>
          </h1>

          <p data-anim="rise" data-anim-delay="0.2" className="mt-7 max-w-[54ch] text-[18px] leading-relaxed text-ink-soft">
            We build the system your business actually runs on, so your team stops re-typing, chasing and
            copy-pasting. Fixed price, weekly demos, and every line of code is yours.
          </p>

          <div data-anim="rise" data-anim-delay="0.28" className="mt-9 flex flex-col gap-3 sm:flex-row">
            <BookCall className="sm:w-auto">Book a free 30-min call</BookCall>
            <Button href={paths.work} variant="outline">
              See how we build
            </Button>
          </div>

          <ul data-anim="rise" data-anim-delay="0.34" className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] text-ink-soft">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check size={16} strokeWidth={2.4} className="text-accent dark:text-eu" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* The stage */}
        <div data-anim="rise" data-anim-delay="0.2" className="relative">
          <Sky className="rounded-xl px-6 pb-28 pt-10 sm:px-10 sm:pb-32 sm:pt-14">
            <div className="relative mx-auto max-w-md">
              <DashboardVisual />
            </div>
          </Sky>

          {/* Registered company */}
          <div className="absolute -bottom-8 left-4 right-4 rounded-lg border border-line bg-paper p-5 shadow-[0_30px_60px_-30px_rgba(7,29,82,.45)] sm:left-6 sm:right-auto sm:w-[340px]">
            <div className="flex items-center gap-3">
              <Image src="/eu.jpg" alt="European Union flag" width={36} height={24} className="h-6 w-auto rounded-[3px]" />
              <p className="text-[12.5px] font-medium uppercase tracking-[0.16em] text-muted">Registered in the EU</p>
            </div>
            <p className="mt-3 font-display text-[22px] leading-tight tracking-[-0.015em] text-ink">{company.name}</p>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[13.5px]">
              <dt className="text-muted">Registry code</dt>
              <dd className="text-right">
                <a
                  href={company.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent dark:text-eu"
                >
                  {company.registry}
                </a>
              </dd>
              <dt className="text-muted">VAT</dt>
              <dd className="text-right text-ink">{company.vat}</dd>
              <dt className="text-muted">Office</dt>
              <dd className="text-right text-ink">{company.city}</dd>
            </dl>
          </div>

          {/* This week's demo */}
          <div className="absolute -top-5 right-4 hidden w-[250px] rounded-lg border border-line bg-paper p-4 shadow-[0_24px_50px_-28px_rgba(7,29,82,.5)] sm:block lg:-right-4">
            <p className="flex items-center gap-2 text-[12.5px] text-muted">
              <MonitorPlay size={14} strokeWidth={1.8} className="text-accent dark:text-eu" /> Friday demo
            </p>
            <p className="mt-2 text-[14.5px] leading-snug text-ink">Milestone 3 is live on staging.</p>
            <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-ok">
              <CircleCheck size={13} strokeWidth={2} /> Approved by client
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

