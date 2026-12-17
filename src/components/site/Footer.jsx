import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { certifications, company, founder } from "@/content/company";
import { services } from "@/content/services";
import { paths } from "@/lib/routes";
import BookCall from "./BookCall";
import { Label, Logo, StarRing, Words, cx } from "./ui";

const COLUMNS = [
  {
    title: "Services",
    links: services.map((s) => ({ href: paths.service(s.slug), label: s.name })),
  },
  {
    title: "Company",
    links: [
      { href: paths.about, label: "About" },
      { href: paths.work, label: "Playbooks" },
      { href: paths.approach, label: "Approach" },
      { href: paths.partners, label: "Partner network" },
      { href: paths.contact, label: "Contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: paths.insights, label: "Insights" },
      { href: `${paths.home}#faq`, label: "FAQ" },
      { href: paths.privacy, label: "Privacy Policy" },
      { href: paths.terms, label: "Terms & Conditions" },
    ],
  },
];

/** Where anyone can check the company is real; empty links are left out. */
const VERIFY = [
  { href: company.registerUrl, label: "e-Business Register" },
  { href: company.linkedin, label: "LinkedIn" },
  { href: founder.linkedin, label: "Founder on LinkedIn" },
  { href: company.github, label: "GitHub" },
  { href: company.profiles.clutch, label: "Clutch" },
  { href: company.profiles.goodfirms, label: "GoodFirms" },
  { href: company.profiles.trustpilot, label: "Trustpilot" },
  ...certifications.map((c) => ({ href: c.href, label: c.name })),
].filter((v) => v.href);

const PILL =
  "inline-flex h-9 items-center gap-1.5 rounded-md border border-white/20 px-3.5 text-[13.5px] text-white/75 transition-colors duration-300 hover:border-white hover:text-white";

function LinkGroup({ title, links }) {
  return (
    <div>
      <h2 className="text-[12.5px] font-medium uppercase tracking-[0.18em] text-white/55">{title}</h2>
      <ul className="mt-5 space-y-3" data-anim="rise" data-stagger>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-2 text-[15.5px] text-white/85 transition-colors hover:text-white"
            >
              <span aria-hidden="true" className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-3" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The deep navy close to every page: the call to action, the link columns,
 * where to verify the company, and the legal line. A faint ring of stars sits
 * behind the call to action.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#041235] text-white dark:bg-night">
      <StarRing className="pointer-events-none absolute -right-40 -top-40 size-[640px] text-white/[.06]" strokeWidth={0.8} />

      {/* Call to action */}
      <div className="gutter relative grid gap-10 border-b border-white/10 py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:gap-16 lg:py-24">
        <div>
          <div data-anim="fade">
            <Label tone="night">Start a project</Label>
          </div>
          <p
            data-anim="words"
            className="mt-6 max-w-[22ch] font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.028em] text-white"
          >
            <Words text="Got a project in mind? Tell us what slows your team down, and we will reply" />{" "}
            <span className="hl" data-hl>
              <Words text={company.reply + "."} />
            </span>
          </p>
        </div>
        <div data-anim="rise" className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
          <BookCall variant="white" className="justify-between" />
          <a
            href={`mailto:${company.email}`}
            className="inline-flex min-h-12 items-center justify-between gap-3 rounded-md border border-white/30 px-5 text-[15.5px] text-white transition-colors hover:border-white"
          >
            {company.email}
            <ArrowUpRight size={16} strokeWidth={2} />
          </a>
        </div>
      </div>

      {/* Links */}
      <div className="gutter relative grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:py-16">
        <div className="max-w-sm">
          <Link href={paths.home} aria-label={`${company.short} home`}>
            <Logo onDark />
          </Link>
          <p className="mt-6 text-[15px] leading-relaxed text-white/70">
            Custom software and AI automation for growing teams. Registered in {company.city} (EU), working with
            clients in the UK, Europe, the US and India.
          </p>
          <div className="mt-6 flex items-center gap-3 rounded-md border border-white/15 px-4 py-3 text-[13.5px] text-white/75">
            <Image src="/eu.jpg" alt="European Union flag" width={36} height={24} className="h-6 w-auto rounded-[3px]" />
            <span>
              Registered in the {company.region}
              <br />
              <span className="text-white/55">
                Reg. {company.registry} · VAT {company.vat}
              </span>
            </span>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
          {COLUMNS.map((c) => (
            <LinkGroup key={c.title} {...c} />
          ))}
          <div>
            <h2 className="text-[12.5px] font-medium uppercase tracking-[0.18em] text-white/55">Verify us</h2>
            <ul className="mt-5 space-y-3">
              {VERIFY.map((v) => (
                <li key={v.label}>
                  <a
                    href={v.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[15.5px] text-white/85 hover:text-white"
                  >
                    {v.label}
                    <ArrowUpRight size={14} strokeWidth={1.8} className="transition-transform duration-300 group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] leading-relaxed text-white/55">{company.address}</p>
          </div>
        </div>
      </div>

      {/* Legal line */}
      <div className="gutter relative flex flex-col gap-5 border-t border-white/10 py-6 text-[13.5px] text-white/55 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {company.name} · All rights reserved
        </p>
        <div className={cx("flex flex-wrap gap-2")}>
          <Link href={paths.privacy} className={PILL}>
            Privacy
          </Link>
          <Link href={paths.terms} className={PILL}>
            Terms
          </Link>
          <a href="#top" className={PILL}>
            Top <ArrowUp size={12} strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </footer>
  );
}
