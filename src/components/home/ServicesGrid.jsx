import Link from "next/link";
import { ArrowUpRight, Handshake, LifeBuoy, SearchCheck } from "lucide-react";
import { services } from "@/content/services";
import { paths } from "@/lib/routes";
import { SERVICE_ICONS } from "@/components/site/serviceIcons";
import { Button, Section, SectionHead } from "@/components/site/ui";

/** Ways to engage beyond the four service lines. */
const ENGAGEMENTS = [
  {
    href: paths.contact,
    tags: ["2 weeks", "Low risk"],
    title: "Audit & Pilot",
    copy: "A small paid audit or pilot to prove the direction, credited in full if you continue.",
    Icon: SearchCheck,
  },
  {
    href: paths.partners,
    tags: ["Agencies", "NDA"],
    title: "White-label Build",
    copy: "Development under your brand, with an NDA by default. Your client never needs to know.",
    Icon: Handshake,
  },
  {
    href: paths.contact,
    tags: ["Monthly", "After launch"],
    title: "Ongoing Support",
    copy: "Fixes, monitoring, infrastructure and new features once the product is live.",
    Icon: LifeBuoy,
  },
];

/** What we build: the four service lines as cards, then the ways to engage. */
export default function ServicesGrid() {
  return (
    <Section id="services" tone="mist">
      <SectionHead
        label="What we build"
        lead="Four disciplines,"
        tail="one accountable team."
        intro="Four focused service lines covering the full path from product discovery to production operations, all run by the same team."
        action={
          <Button href={paths.services} variant="outline">
            All services
          </Button>
        }
      />

      <ul className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {services.map((s) => {
          const Icon = SERVICE_ICONS[s.slug];
          return (
            <li key={s.slug} data-anim="rise">
              <Link
                href={paths.service(s.slug)}
                className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper p-7 transition-[border-color,box-shadow] duration-300 hover:border-accent hover:shadow-[0_24px_50px_-30px_rgba(0,51,153,.45)] dark:hover:border-eu"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 dark:bg-gold" />
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-md bg-accent text-white dark:bg-accent-soft dark:text-eu">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <span className="text-[12.5px] tracking-[0.12em] text-muted">{s.code}</span>
                </div>
                <h3 className="mt-10 font-display text-[25px] leading-tight tracking-[-0.02em]">{s.name}</h3>
                <p className="mt-1.5 text-[14.5px] text-accent dark:text-eu">{s.short}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{s.copy}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-[4px] bg-mist px-2 py-1 text-[12.5px] text-ink-soft">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[15px] font-medium text-accent dark:text-eu">
                  Explore {s.name}
                  <ArrowUpRight size={15} strokeWidth={2} className="transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
        {ENGAGEMENTS.map(({ href, tags, title, copy, Icon }) => (
          <li key={title} data-anim="rise" className="bg-paper">
            <Link href={href} className="group flex h-full items-start gap-5 p-6 transition-colors hover:bg-accent-soft/50 md:p-7">
              <span className="grid size-10 shrink-0 place-items-center rounded-md border border-line-strong text-accent dark:text-eu">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-display text-[19px] tracking-[-0.015em] text-ink">{title}</span>
                  <span className="text-[12.5px] text-muted">{tags.join(" · ")}</span>
                </span>
                <span className="mt-1.5 block text-[14.5px] leading-relaxed text-muted">{copy}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
