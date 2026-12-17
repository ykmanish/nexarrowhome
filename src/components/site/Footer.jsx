import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { certifications, company, founder } from "@/content/company";
import { services } from "@/content/services";
import { paths } from "@/lib/routes";
import BookCall from "./BookCall";
import { Label, Logo, Words, cx } from "./ui";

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
  "inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-4 text-[13.5px] text-ink-soft transition-colors duration-300 hover:border-ink hover:text-ink";

function LinkGroup({ title, links }) {
  return (
    <div>
      <h2 className="text-[13.5px] text-muted">{title}</h2>
      <ul className="mt-5 space-y-3" data-anim="rise" data-stagger>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-2 text-[16.5px] text-ink transition-colors hover:text-ink-soft"
            >
              <span aria-hidden="true" className="h-px w-0 bg-ink transition-all duration-300 group-hover:w-3" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The soft grey panel that closes every page: the call to action, the link
 * columns, the wordmark set large, and the legal line with pill links.
 */
export default function Footer() {
  return (
    <footer className="gutter relative overflow-hidden border-t border-line bg-mist pb-6 pt-16 lg:pt-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="flex flex-col justify-between gap-8">
          <div data-anim="fade">
            <Label>Contact</Label>
          </div>
          <div className="hidden max-w-xs lg:block">
            <p className="text-[15.5px] leading-relaxed text-ink-soft">
              Custom software and AI automation for growing teams. Registered in {company.city} (EU), working with
              clients in the UK, Europe, the US and India.
            </p>
            <div className="mt-5 flex items-center gap-3 text-[13.5px] text-muted">
              <Image src="/eu.jpg" alt="European Union flag" width={36} height={24} className="h-6 w-auto rounded-[4px]" />
              <span>Registered in the {company.region}</span>
            </div>
          </div>
        </div>

        <div>
          <p
            data-anim="words"
            className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.03em] text-ink"
          >
            <Words text="Got a project in mind? Tell us what slows your team down, and we will reply" />{" "}
            <span className="hl" data-hl>
              <Words text={company.reply + "."} />
            </span>
          </p>
          <div data-anim="rise" className="mt-9 flex flex-wrap items-center gap-3">
            <BookCall variant="ink" />
            <a
              href={`mailto:${company.email}`}
              className="inline-flex h-12 items-center rounded-full border border-line-strong bg-paper px-6 text-[15.5px] text-ink transition-colors hover:border-ink"
            >
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-10 border-t border-line-strong pt-12 sm:grid-cols-2 lg:grid-cols-4">
        {COLUMNS.map((c) => (
          <LinkGroup key={c.title} {...c} />
        ))}
        <div>
          <h2 className="text-[13.5px] text-muted">Verify us</h2>
          <ul className="mt-5 space-y-3">
            {VERIFY.map((v) => (
              <li key={v.label}>
                <a
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[16.5px] text-ink"
                >
                  {v.label}
                  <ArrowUpRight size={14} strokeWidth={1.8} className="transition-transform duration-300 group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14.5px] leading-relaxed text-muted">
            Reg. {company.registry}
            <br />
            VAT {company.vat}
          </p>
        </div>
      </div>

      {/* The wordmark across the full width. The letters rise in sequence
          inside one mask, so no glyph is clipped at its sides. Sized in
          container units: the set word is about 4.4x its font size wide. */}
      <div className="@container mt-14 overflow-hidden pb-[1.5cqw]">
        <p
          aria-hidden="true"
          data-anim="words"
          className="pointer-events-none flex select-none justify-between font-display text-[21cqw] leading-[0.78] tracking-normal text-ink"
        >
          {"Nexarrow".split("").map((ch, i) => (
            <span key={i} data-word className="inline-block">
              {ch}
            </span>
          ))}
        </p>
      </div>

      <div className="mt-6 grid items-center gap-5 border-t border-line-strong pt-6 text-[13.5px] text-muted md:grid-cols-[1fr_auto_1fr]">
        <p>
          © {new Date().getFullYear()} {company.name} · All rights reserved
        </p>
        <Link href={paths.home} aria-label={`${company.short} home`} className="md:justify-self-center">
          <Logo compact />
        </Link>
        <div className={cx("flex flex-wrap gap-2 md:justify-end")}>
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
