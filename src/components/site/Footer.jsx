import Link from "next/link";
import { ArrowUp, BadgeCheck, FileCheck2, MonitorPlay } from "lucide-react";
import { certifications, company, founder } from "@/content/company";
import { services } from "@/content/services";
import { paths } from "@/lib/routes";
import CookieSettings from "@/components/consent/CookieSettings";
import BookCall from "./BookCall";
import EmailLink from "./EmailLink";
import { ArrowSwap, Button, Chip, GiantWordmark, Ground, Heading, Label, RoundArrow, Sprite } from "./ui";

/** Four columns; the last one holds two short lists. */
const COLUMNS = [
  [{ title: "Build", links: services.slice(0, 5).map((s) => ({ href: paths.service(s.slug), label: s.name })) }],
  [{ title: "Grow", links: services.slice(5).map((s) => ({ href: paths.service(s.slug), label: s.name })) }],
  [
    {
      title: "Company",
      links: [
        { href: paths.about, label: "About" },
        { href: paths.approach, label: "Process" },
        { href: paths.work, label: "Playbooks" },
        { href: paths.insights, label: "Insights" },
        { href: paths.contact, label: "Contact" },
      ],
    },
  ],
  [
    {
      title: "Where we work",
      links: [
        { href: paths.tallinn, label: "Tallinn and Estonia" },
        { href: paths.europe, label: "All of Europe" },
      ],
    },
    {
      title: "Start small",
      links: [
        { href: paths.automate, label: "AI automation pilot" },
        { href: paths.launch, label: "First version for founders" },
      ],
    },
  ],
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

/**
 * The close to every page, as one white card: a picture that starts a
 * project, the last invitation, every link, the company's details, and the
 * name rising across the full width.
 */
export default function Footer() {
  return (
    <footer className="edge pb-[var(--edge)] pt-1.5 md:pt-2.5">
      <div className="overflow-hidden rounded-[1.75rem] bg-paper px-5 pt-5 md:rounded-4xl md:px-8 md:pt-8 lg:px-10 lg:pt-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          {/* Picture card */}
          <Link
            href={paths.contact}
            className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl p-5 text-white lg:min-h-0"
          >
            <Ground name="orange" tall veil="bottom" />
            <Sprite
              name="doc"
              className="absolute left-1/2 top-[45%] w-[62%] max-w-[260px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-1000 ease-[var(--ease)] group-hover:-translate-y-[56%] group-hover:rotate-[-4deg] lg:w-[74%]"
            />
            <Label dot="bg-white" className="relative">
              New project
            </Label>
            <span className="relative flex items-end justify-between gap-4">
              <span className="font-display text-[1.9rem] leading-[1.02]">
                Send us
                <br />a brief
              </span>
              <RoundArrow tone="white" className="size-14" icon={20} />
            </span>
          </Link>

          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-8">
              <Heading as="p" lead="Bring the idea, {arrow} and" tail="we will bring the rest." />
              <a href="#top" aria-label="Back to the top" data-magnetic className="round-arrow round-accent hidden size-20 md:grid xl:size-24">
                <ArrowUp size={26} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
            <p data-anim="rise" className="mt-6 max-w-[34rem] text-[16.5px] leading-relaxed text-ink-soft">
              Tell us what you want to launch, improve or fix. You get an answer {company.reply}, with questions, a direction and a rough
              price.
            </p>
            <div data-anim="rise" className="mt-7 flex flex-wrap gap-2.5">
              <BookCall>Book a free call</BookCall>
              <Button href={paths.contact} variant="outline">
                Send a brief
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap gap-1.5">
              <Chip tone="mist" icon={FileCheck2}>
                One fixed price
              </Chip>
              <Chip tone="mist" icon={MonitorPlay}>
                Weekly demos
              </Chip>
              <Chip tone="mist" icon={BadgeCheck}>
                EU company
              </Chip>
            </div>

            <nav aria-label="Footer" className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-8 md:grid-cols-4">
              {COLUMNS.map((groups) => (
                <div key={groups[0].title} className="space-y-8">
                  {groups.map((group) => (
                    <div key={group.title}>
                      <h2 className="font-sans text-[13px] text-muted">{group.title}</h2>
                      <ul className="mt-4 space-y-2.5">
                        {group.links.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} className="foot-link text-[14.5px] leading-snug">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Company details */}
        <div className="mt-12 grid gap-x-8 gap-y-6 text-[14px] leading-relaxed text-ink-soft sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          <address className="not-italic">
            <span className="text-ink">{company.name}</span>
            <br />
            Tornimäe tn 5, 10145 Tallinn
            <br />
            Estonia, European Union
          </address>
          <p>
            Registry code {company.registry}
            <br />
            VAT {company.vat}
          </p>
          <ul className="space-y-1">
            {VERIFY.map((v) => (
              <li key={v.label}>
                <a href={v.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-ink">
                  <span className="link-line">{v.label}</span>
                  <ArrowSwap up size={13} />
                </a>
              </li>
            ))}
          </ul>
          <p className="lg:text-right">
            <EmailLink className="link-line text-ink" />
            {company.phone && (
              <>
                <br />
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="link-line text-ink">
                  {company.phone}
                </a>
              </>
            )}
          </p>
        </div>

        {/* Legal line */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border-t border-line py-4 text-[13px] text-ink-soft">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href={paths.privacy} className="foot-link">
              Privacy Policy
            </Link>
            <Link href={paths.terms} className="foot-link">
              Terms and Conditions
            </Link>
            <Link href={paths.cookies} className="foot-link">
              Cookie Policy
            </Link>
            <CookieSettings className="foot-link" />
          </div>
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
        </div>

        <div data-wordmark className="pb-5 pt-4 md:pb-8 md:pt-6">
          <GiantWordmark />
        </div>
      </div>
    </footer>
  );
}
