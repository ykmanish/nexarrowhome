import { ArrowUpRight, BadgeCheck, Clock, Code2, Landmark, MonitorPlay, Wallet } from "lucide-react";
import { toolbelt, trustPoints } from "@/content/company";
import { Marquee } from "@/components/site/ui";

const ICONS = {
  "EU company": Landmark,
  VAT: BadgeCheck,
  Ownership: Code2,
  Progress: MonitorPlay,
  Payment: Wallet,
  Response: Clock,
};

/**
 * Directly under the hero: the facts a buyer can check or hold us to, on
 * EU blue, then the tools we ship with as a quiet running line.
 */
export default function TrustBand() {
  return (
    <section aria-label="Why you can trust us">
      <div className="gutter bg-accent text-white dark:bg-night-2">
        <ul data-anim="rise" data-stagger className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6">
          {trustPoints.map((t, i) => {
            const Icon = ICONS[t.label] || BadgeCheck;
            return (
              <li
                key={t.label}
                className={`flex flex-col gap-3 border-white/15 py-7 pr-4 xl:border-l xl:pl-6 xl:first:border-l-0 xl:first:pl-0 ${i > 1 ? "max-sm:border-t" : ""} ${i > 2 ? "sm:max-xl:border-t" : ""}`}
              >
                <p className="flex items-center gap-2 text-[12.5px] uppercase tracking-[0.16em] text-white/70">
                  <Icon size={15} strokeWidth={1.8} className="text-gold" />
                  {t.label}
                </p>
                {t.href ? (
                  <a
                    href={t.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-display text-[18px] leading-snug tracking-[-0.01em]"
                  >
                    <span className="border-b border-white/35 pb-0.5 group-hover:border-white">{t.value}</span>
                    <ArrowUpRight size={14} strokeWidth={1.8} className="shrink-0 transition-transform duration-300 group-hover:rotate-45" />
                    <span className="sr-only">(verify in the Estonian e-Business Register)</span>
                  </a>
                ) : (
                  <p className="font-display text-[18px] leading-snug tracking-[-0.01em]">{t.value}</p>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="gutter flex flex-col gap-4 border-b border-line bg-paper py-6 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 text-[13px] uppercase tracking-[0.16em] text-muted">Built with</p>
        <Marquee
          items={toolbelt}
          duration={45}
          className="min-w-0 flex-1"
          renderItem={(tool) => <span className="font-display text-[18px] tracking-[-0.01em] text-ink-soft">{tool}</span>}
        />
      </div>
    </section>
  );
}
