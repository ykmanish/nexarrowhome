import { ArrowUpRight } from "lucide-react";
import { trustPoints } from "@/content/company";

/**
 * The facts a buyer can check or hold us to, as a row of rounded cells. The
 * registry entry links to the public register.
 */
export default function TrustStrip() {
  return (
    <section aria-label="Why you can trust us" className="gutter py-6">
      <ul data-anim="rise" data-stagger className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        {trustPoints.map((t) => (
          <li key={t.label} className="rounded-lg bg-mist px-5 py-5">
            <p className="flex items-center gap-2 text-[13px] text-muted">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent ring-1 ring-accent-ink/15" />
              {t.label}
            </p>
            {t.href ? (
              <a
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-center gap-1.5 font-display text-[18.5px] tracking-[-0.01em] text-ink"
              >
                <span className="border-b border-ink/25 pb-0.5 group-hover:border-ink">{t.value}</span>
                <ArrowUpRight size={14} strokeWidth={1.8} className="shrink-0 transition-transform duration-300 group-hover:rotate-45" />
                <span className="sr-only">(verify in the Estonian e-Business Register)</span>
              </a>
            ) : (
              <p className="mt-3 font-display text-[18.5px] tracking-[-0.01em] text-ink">{t.value}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
