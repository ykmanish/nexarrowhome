import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { paths, v2 } from "@/lib/routes";
import { Logo } from "@/components/site/ui";
import { BookButton } from "./ui";

const COLUMNS = [
  { title: "Services", links: services.map((s) => ({ href: v2.service(s.slug), label: s.name })) },
  {
    title: "Company",
    links: [
      { href: v2.about, label: "About" },
      { href: v2.approach, label: "Approach" },
      { href: v2.work, label: "Playbooks" },
      { href: v2.partners, label: "Partner network", badge: "Open" },
      { href: v2.contact, label: "Contact" },
    ],
  },
  {
    title: "More",
    links: [
      { href: v2.insights, label: "Insights" },
      { href: v2.privacy, label: "Privacy Policy" },
      { href: v2.terms, label: "Terms & Conditions" },
      { href: paths.home, label: "Classic site" },
    ],
  },
];

const WORD = "nexarrow".split("");

/** A near-black closing panel: the line we stand by, the site map, and the wordmark rising out of the bottom. */
export default function Footer() {
  return (
    <footer className="px-3 pb-3 md:px-5 md:pb-5">
      <div className="relative overflow-hidden rounded-[22px] bg-coal px-6 pt-14 text-white md:px-10 lg:px-14 lg:pt-20 dark:ring-1 dark:ring-white/10">
        <div className="mx-auto max-w-[1920px]">
          <div className="flex items-center justify-between gap-6 text-[12px] text-white/50">
            <span className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/40" />
              Get in touch
            </span>
            <span className="tabular-nums">(09)</span>
          </div>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-b border-white/10 pb-12">
            <p className="max-w-4xl font-display text-[clamp(2.2rem,5vw,5.5rem)] leading-[1.02] tracking-[-0.04em]">
              Your problem, <span className="text-white/45">our code.</span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <BookButton />
              <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-[13px] text-white transition-colors hover:bg-white/15">
                <Mail size={14} strokeWidth={1.8} /> {company.email}
              </a>
            </div>
          </div>

          <div className="grid gap-12 py-12 lg:grid-cols-[1.1fr_2fr]">
            <div>
              <Logo onDark />
              <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-white/60">
                Custom software and AI automation from an EU-registered company, for teams in the UK, Europe, the US and India.
              </p>
              <a
                href={company.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-1.5 border-b border-white/40 pb-0.5 text-[13px] text-white transition-colors hover:border-white"
              >
                Verify us in the e-Business Register
                <ArrowUpRight size={13} strokeWidth={1.9} className="transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </div>
            <div className="grid gap-10 sm:grid-cols-3">
              {COLUMNS.map((col) => (
                <div key={col.title}>
                  <p className="text-[12px] text-white/45">{col.title}</p>
                  <ul className="mt-5 space-y-3">
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="inline-flex items-center gap-2 text-[14px] text-white/80 transition-colors hover:text-white">
                          {l.label}
                          {l.badge && <span className="rounded-full bg-signal px-2 py-0.5 text-[10px] text-white">{l.badge}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-[12.5px] text-white/45">
            <span>
              © {new Date().getFullYear()} {company.name} · Reg. {company.registry} · VAT {company.vat}
            </span>
            <span>{company.city} (EU)</span>
          </div>
        </div>

        <p aria-hidden="true" data-stagger data-anim="mask" className="-mb-[0.2em] flex select-none justify-center overflow-hidden font-display text-[21vw] leading-[0.95] tracking-[-0.06em] text-white/[.08] lg:text-[18vw]">
          {WORD.map((ch, i) => (
            <span key={i} className="inline-block">
              {ch}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
