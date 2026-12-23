import { BadgeCheck, Clock, Landmark, ShieldCheck } from "lucide-react";
import { company, toolbelt } from "@/content/company";
import { ArrowSwap, Label, Marquee, Section, Statement } from "@/components/site/ui";

/** Four things a visitor can check or hold us to, before reading any further. */
const FACTS = [
  {
    icon: Landmark,
    title: "A company you can look up",
    copy: `${company.name}, registry code ${company.registry}`,
    href: company.registerUrl,
    link: "e-Business Register",
  },
  { icon: BadgeCheck, title: "VAT registered in the EU", copy: `VAT number ${company.vat}, invoices in euros, pounds or dollars` },
  { icon: ShieldCheck, title: "GDPR from the first day", copy: "A data processing agreement is signed before we touch personal data" },
  { icon: Clock, title: "An answer within a day", copy: "Every message gets a reply within 24 hours, from the person who runs your project" },
];

/** Who we are, in one sentence that lights up as it is read. */
export default function Intro() {
  return (
    <Section className="pb-10 md:pb-14 lg:pb-16">
      <Label as="h2">Who we are</Label>
      <Statement
        className="mt-7 lg:mt-9"
        lead="Nexarrow is a technology {arrow} company from Tallinn. We design, build and look after websites, {web} apps, {phone} stores, software and AI {dash} that people trust and use every day."
      />

      <ul data-anim="rise" data-stagger className="mt-14 grid gap-2 sm:grid-cols-2 lg:mt-20 xl:grid-cols-4">
        {FACTS.map(({ icon: Icon, title, copy, href, link }) => (
          <li key={title} className="flex flex-col rounded-3xl bg-paper p-6">
            <Icon size={22} strokeWidth={1.4} aria-hidden="true" className="text-accent" />
            <h3 className="mt-10 font-display text-[1.3rem] leading-tight">{title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{copy}</p>
            {href && (
              <a href={href} target="_blank" rel="noopener noreferrer" className="group mt-3 inline-flex w-fit items-center gap-2 text-[14.5px]">
                <span className="link-line">{link}</span>
                <ArrowSwap up size={14} />
              </a>
            )}
          </li>
        ))}
      </ul>

      <div data-anim="fade" className="mt-14 lg:mt-20">
        <p className="sr-only">Technology we work with: {toolbelt.join(", ")}.</p>
        <div aria-hidden="true">
          <Marquee
            items={toolbelt}
            duration={46}
            gap="gap-9 pr-9 md:gap-14 md:pr-14"
            renderItem={(tool) => (
              <span className="flex items-center gap-9 font-display text-[clamp(1.5rem,2.4vw,2.75rem)] leading-[1.3] tracking-[-0.03em] md:gap-14">
                {tool}
                <span className="size-2 rounded-full bg-accent" />
              </span>
            )}
          />
        </div>
      </div>
    </Section>
  );
}
