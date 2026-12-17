import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Code2, FileSignature, Landmark, ShieldCheck } from "lucide-react";
import { audiences, company, safeguards } from "@/content/company";
import { paths } from "@/lib/routes";
import { Button, Label, Words } from "@/components/site/ui";

const FACTS = [
  { Icon: Landmark, text: `EU company, registry ${company.registry}`, href: company.registerUrl },
  { Icon: Code2, text: "You own 100% of the code" },
  { Icon: FileSignature, text: "Fixed price per agreed milestone" },
  { Icon: ShieldCheck, text: "NDA and GDPR terms before any data" },
];

/**
 * "What you can hold us to": a facts card with the call to action, a tall
 * photograph carrying one of our working principles, and a column of
 * commitments that rises on its own. Every line is checkable or contractual;
 * there are no client quotes until clients give them.
 */
export default function ProofGrid() {
  const photo = audiences[2]?.photo || audiences[0].photo;
  const loop = [...safeguards, ...safeguards];

  return (
    <section className="gutter py-20 lg:py-28">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end">
        <div>
          <div data-anim="fade">
            <Label>Why teams trust us</Label>
          </div>
          <h2 data-anim="words" className="mt-6 font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[1] tracking-[-0.04em] text-ink">
            <span className="block">
              <Words text="What you can" />
            </span>
            <span className="block text-ink/35 dark:text-ink/45">
              <Words text="hold us to." />
            </span>
          </h2>
        </div>
        <p data-anim="rise" className="text-[17.5px] leading-relaxed text-ink-soft lg:text-right">
          Every engagement runs on the same written protections, before you pay anything.
        </p>
      </div>

      <div className="mt-12 grid gap-3 lg:mt-16 lg:h-[560px] lg:grid-cols-[1fr_1.15fr_1fr]">
        <div data-anim="card" className="flex flex-col justify-between rounded-[var(--radius-card)] bg-mist p-7 sm:p-8">
          <div>
            <p className="flex items-end gap-3">
              <span className="font-display text-[72px] leading-[0.85] tracking-[-0.05em] text-ink" data-count="24" data-count-pad="2">
                24
              </span>
              <span className="pb-1 text-[16px] leading-tight text-ink-soft">
                hour reply,
                <br />
                on every message
              </span>
            </p>
            <ul className="mt-8 space-y-4">
              {FACTS.map(({ Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3 text-[16px] text-ink-soft">
                  <Icon size={18} strokeWidth={1.6} className="shrink-0 text-ink" />
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 border-b border-ink/20 hover:border-ink">
                      {text} <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    text
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10">
            <p className="text-[16px] text-ink-soft">
              Ready to plan your build?
              <br />
              <span className="text-ink">Let&rsquo;s get started.</span>
            </p>
            <Button href={paths.contact} className="mt-5">
              Plan your project
            </Button>
          </div>
        </div>

        <div data-anim="card" className="relative min-h-[480px] overflow-hidden rounded-[var(--radius-card)] text-white">
          <div className="absolute inset-0 overflow-hidden">
            <Image data-scrub="zoom" src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 38vw, 100vw" className="object-cover" />
          </div>
          <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <div className="absolute inset-x-7 bottom-7">
            <p className="font-display text-[clamp(1.5rem,2.2vw,1.9rem)] leading-[1.15] tracking-[-0.02em]">
              &ldquo;We would rather tell you no than build the wrong thing for you.&rdquo;
            </p>
            <p className="mt-4 text-[14.5px] text-white/70">How we work: the rule behind every quote</p>
          </div>
        </div>

        <div data-anim="card" className="fade-y relative h-[480px] overflow-hidden lg:h-full">
          <ul className="rise-loop flex flex-col gap-3" style={{ "--loop-duration": "38s" }}>
            {loop.map((s, i) => (
              <li key={i} aria-hidden={i >= safeguards.length || undefined} className="rounded-[var(--radius-card)] bg-mist p-6">
                <p className="flex items-center gap-1 text-ink">
                  {Array.from({ length: 5 }, (_, k) => (
                    <BadgeCheck key={k} size={15} strokeWidth={2} />
                  ))}
                </p>
                <p className="mt-4 font-display text-[20px] leading-tight tracking-[-0.02em] text-ink">{s.title}</p>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink-soft">{s.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
