import Image from "next/image";
import { ArrowUpRight, FileSignature, GitBranch, Lock, MessageSquareReply, MonitorPlay, Wallet } from "lucide-react";
import { company, safeguards } from "@/content/company";
import { Section, SectionHead, StarRing } from "@/components/site/ui";

const ICONS = [FileSignature, Lock, Wallet, GitBranch, MonitorPlay, MessageSquareReply];

/**
 * Trust, stated as commitments: the registered company anyone can look up,
 * and the protections every engagement runs on, on a deep navy band.
 */
export default function Commitments() {
  return (
    <Section id="trust" tone="night" className="relative overflow-hidden">
      <StarRing className="pointer-events-none absolute -left-48 -top-48 size-[560px] text-white/[.05]" strokeWidth={0.8} />

      <div className="relative">
        <SectionHead
          tone="night"
          label="Why teams trust us"
          lead="What you can"
          tail="hold us to."
          intro="The same protections on every engagement, so you know what you are covered by before you pay anything."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)]">
          {/* The company */}
          <article data-anim="rise" className="relative flex flex-col overflow-hidden rounded-lg bg-accent p-7 text-white md:p-8 dark:bg-night-2">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gold" />
            <div className="flex items-center gap-3">
              <Image src="/eu.jpg" alt="European Union flag" width={42} height={28} className="h-7 w-auto rounded-[3px]" />
              <p className="text-[12.5px] uppercase tracking-[0.16em] text-white/75">Registered in the {company.region}</p>
            </div>
            <h3 className="mt-10 font-display text-[clamp(1.9rem,2.6vw,2.4rem)] leading-none tracking-[-0.02em]">{company.name}</h3>
            <dl className="mt-6 space-y-3 border-t border-white/20 pt-6 text-[14.5px]">
              <div className="flex justify-between gap-4">
                <dt className="text-white/65">Registry code</dt>
                <dd>{company.registry}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/65">VAT</dt>
                <dd>{company.vat}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/65">Office</dt>
                <dd className="text-right">{company.city}</dd>
              </div>
            </dl>
            <a
              href={company.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-auto inline-flex items-center gap-2 pt-10 text-[15px] font-medium"
            >
              <span className="border-b border-white/40 pb-0.5 group-hover:border-white">Verify in the e-Business Register</span>
              <ArrowUpRight size={15} strokeWidth={2} className="transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </article>

          {/* The safeguards */}
          <ul className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 xl:grid-cols-3">
            {safeguards.map((s, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <li key={s.title} data-anim="rise" className="flex flex-col bg-night p-6 md:p-7">
                  <span className="grid size-10 place-items-center rounded-md border border-white/20 text-gold">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-7 font-display text-[21px] leading-tight tracking-[-0.015em] text-white">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.copy}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
