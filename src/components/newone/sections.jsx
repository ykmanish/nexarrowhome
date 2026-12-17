import { company } from "@/content/company";
import { cx } from "@/components/site/ui";
import { BOOK_HREF, FAQS, PLANS, PROMISES, SAFEGUARDS, STACK, STEPS, USE_CASES, MAIL_HREF } from "./data";
import FeatureTabs from "./FeatureTabs";
import { Faq, UseCaseRail } from "./interactive";
import { Phone } from "./Phone";
import { BrandMark, Button, Icon, SectionTitle } from "./ui";

/* ─────────── the stack strip (the reference's logo row) ─────────── */

export function StackStrip() {
  return (
    <section className="border-b border-(--n1-line) bg-white py-10 md:py-12">
      <div className="n1-wrap">
        <p data-anim="rise" className="text-center text-[13px] tracking-[0.02em] text-(--n1-muted)">
          Built on the tools serious products run on
        </p>
        <ul
          data-anim="rise"
          data-stagger
          className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6 text-(--n1-muted) sm:grid-cols-4 lg:flex lg:items-center lg:justify-between"
        >
          {STACK.map((s) => (
            <li key={s.name} className="flex items-center justify-center gap-2 text-[19px] tracking-[-0.02em] transition-colors hover:text-(--n1-ink)">
              <Icon name={s.icon} size={20} strokeWidth={1.9} />
              {s.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────── services ─────────── */

export function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="n1-wrap">
        <SectionTitle
          title="Core services that power the way you work"
          intro="Four ways we replace manual work with software that is secure, tested and fully yours, from the first version to the hundredth release."
        />
        <div data-anim="rise" className="mt-12 md:mt-14">
          <FeatureTabs />
        </div>
      </div>
    </section>
  );
}

/* ─────────── use cases ─────────── */

export function UseCases() {
  return (
    <section id="use-cases" className="overflow-hidden bg-white pb-20 md:pb-28">
      <div className="n1-wrap">
        <SectionTitle
          title="Where teams put Nexarrow to work"
          intro="Playbooks for the problems we are asked to solve most, each with a typical scope, timeline and stack."
        />
        <div data-anim="rise" className="mt-6 md:mt-4">
          <UseCaseRail items={USE_CASES} />
        </div>
      </div>
    </section>
  );
}

/* ─────────── promises (a forest band of figures) ─────────── */

export function Promises() {
  return (
    <section className="px-3 md:px-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-(--n1-forest) py-16 text-white md:py-24">
        <div className="n1-glow top-[-200px] right-[-200px] h-[520px] w-[620px] opacity-50" aria-hidden="true" />
        <div className="n1-wrap relative">
          <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_1fr]">
            <h2 data-anim="rise" className="text-[clamp(2rem,3.7vw,3.25rem)] leading-[1.06] tracking-[-0.035em] text-balance">
              <span className="n1-gradient-text">Numbers we hold ourselves to,</span> on every project
            </h2>
            <p data-anim="rise" className="max-w-[440px] text-[16px] leading-relaxed text-white/65 lg:justify-self-end">
              Not results we claim, but commitments you can hold us to in writing, from the first call to the last invoice.
            </p>
          </div>
          <div data-anim="rise" data-stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map((p) => (
              <div key={p.label} className="rounded-[24px] bg-white/6 p-6 ring-1 ring-white/10 backdrop-blur">
                <p className="text-[56px] leading-none tracking-[-0.05em] text-(--n1-lime)">
                  <span data-count={p.value} data-count-suffix={p.suffix}>
                    {p.value}
                    {p.suffix}
                  </span>
                </p>
                <p className="mt-5 text-[16px]">{p.label}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-white/60">{p.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── process ─────────── */

export function Process() {
  return (
    <section id="process" className="bg-white py-20 md:py-28">
      <div className="n1-wrap">
        <SectionTitle
          title="From first call to launch, in six clear steps"
          intro="Every engagement follows the same path, and each step ends with something you can see and hold us to."
        />
        <ol data-anim="rise" data-stagger className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={cx(
                "group relative flex flex-col overflow-hidden rounded-[28px] p-7 transition-colors duration-300",
                i === 0 ? "bg-(--n1-lime)" : "bg-(--n1-sage) hover:bg-[#e9efdf]",
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cx(
                    "grid size-11 place-items-center rounded-full text-[16px]",
                    i === 0 ? "bg-(--n1-forest) text-(--n1-lime)" : "bg-white text-(--n1-ink) ring-1 ring-(--n1-line)",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cx(
                    "rounded-full px-3 py-1 text-[12.5px]",
                    i === 0 ? "bg-white/70 text-(--n1-ink)" : "bg-white text-(--n1-soft) ring-1 ring-(--n1-line)",
                  )}
                >
                  You get: {s.artifact}
                </span>
              </div>
              <h3 className="mt-10 text-[24px] leading-tight tracking-[-0.025em]">{s.title}</h3>
              <p className={cx("mt-2.5 text-[14.5px] leading-relaxed", i === 0 ? "text-(--n1-ink)/75" : "text-(--n1-soft)")}>{s.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────── safeguards bento ─────────── */

export function Safeguards() {
  const contract = SAFEGUARDS[0];
  const repo = SAFEGUARDS.find((s) => s.icon === "branch");
  const rest = SAFEGUARDS.filter((s) => s !== contract && s !== repo);
  return (
    <section className="bg-(--n1-sage) py-20 md:py-28">
      <div className="n1-wrap">
        <SectionTitle
          title="Built to keep you safe at every step"
          intro="The doubts a careful buyer has before hiring a remote team, removed before they come up."
        />
        <div data-anim="rise" data-stagger className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
          {/* contract: the large forest tile */}
          <article className="relative flex flex-col overflow-hidden rounded-[28px] bg-(--n1-forest) p-7 text-white md:col-span-2 lg:row-span-2">
            <div className="n1-glow right-[-160px] bottom-[-200px] h-[420px] w-[420px] opacity-60" aria-hidden="true" />
            <Icon name={contract.icon} size={26} className="relative text-(--n1-lime)" />
            <h3 className="relative mt-6 text-[30px] leading-tight tracking-[-0.03em]">{contract.title}</h3>
            <p className="relative mt-2.5 max-w-[420px] text-[15px] leading-relaxed text-white/65">{contract.copy}</p>
            <div className="relative mt-auto pt-10">
              <div className="rounded-[22px] bg-white p-5 text-(--n1-ink) shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[14px]">
                    <BrandMark className="size-6" /> Statement of work
                  </span>
                  <span className="rounded-full bg-[#e3f6e8] px-2.5 py-0.5 text-[12px] text-[#1d7a43]">Signed</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-[12.5px]">
                  {[
                    ["Scope", "Agreed"],
                    ["Milestones", "3"],
                    ["Price", "Fixed"],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-[14px] bg-(--n1-sage) p-3">
                      <p className="text-(--n1-muted)">{k}</p>
                      <p className="mt-1 text-[16px]">{v}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-(--n1-line) pt-4 text-[12.5px] text-(--n1-muted)">
                  <Icon name="check" size={14} strokeWidth={2.6} className="text-[#1d7a43]" />
                  Signed digitally by both sides before work starts
                </div>
              </div>
            </div>
          </article>

          {/* repository: the lime tile */}
          <article className="flex flex-col rounded-[28px] bg-(--n1-lime) p-7 md:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Icon name={repo.icon} size={24} />
                <h3 className="mt-5 text-[24px] leading-tight tracking-[-0.025em]">{repo.title}</h3>
                <p className="mt-2 max-w-[360px] text-[14.5px] leading-relaxed text-(--n1-ink)/70">{repo.copy}</p>
              </div>
              <div className="hidden shrink-0 rounded-[18px] bg-white/75 p-3 font-mono text-[11.5px] leading-[1.7] text-(--n1-ink)/80 sm:block">
                <p>
                  <span className="text-[#1d7a43]">+</span> feat: approval rules
                </p>
                <p>
                  <span className="text-[#1d7a43]">+</span> feat: ERP sync
                </p>
                <p>
                  <span className="text-[#1d7a43]">+</span> test: 312 passing
                </p>
                <p className="text-(--n1-muted)">your-org / your-repo</p>
              </div>
            </div>
          </article>

          {rest.map((s, i) => (
            <article
              key={s.title}
              className={cx(
                "rounded-[28px] bg-white p-7 ring-1 ring-(--n1-line)",
                i >= 2 && "lg:col-span-2 lg:flex lg:items-start lg:gap-6",
              )}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-(--n1-sage) text-(--n1-pine)">
                <Icon name={s.icon} size={20} />
              </span>
              <div>
                <h3 className={cx("mt-6 text-[19px] leading-tight tracking-[-0.02em]", i >= 2 && "lg:mt-0")}>{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-(--n1-soft)">{s.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── pricing ─────────── */

export function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 md:py-28">
      <div className="n1-wrap">
        <SectionTitle
          title="Simple, fixed pricing that is paid as it ships"
          intro="Every project is quoted after a short call. Quotes and invoices in GBP, EUR or USD from our EU company."
        />
        <div data-anim="rise" data-stagger className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
          {PLANS.map((p) => (
            <article
              key={p.name}
              className={cx(
                "relative flex flex-col overflow-hidden rounded-[30px] p-8",
                p.featured ? "bg-(--n1-forest) text-white lg:-my-4 lg:py-12" : "bg-(--n1-sage) text-(--n1-ink)",
              )}
            >
              {p.featured && <div className="n1-glow top-[-220px] left-1/2 h-[400px] w-[520px] -translate-x-1/2 opacity-45" aria-hidden="true" />}
              <div className="relative flex items-center justify-between">
                <span className={cx("text-[14px]", p.featured ? "text-white/65" : "text-(--n1-muted)")}>{p.name}</span>
                {p.featured && <span className="rounded-full bg-(--n1-lime) px-3 py-1 text-[12px] text-(--n1-ink)">{p.featured}</span>}
              </div>
              <p className={cx("relative mt-6 text-[44px] leading-none tracking-[-0.045em]", p.featured && "n1-gradient-text")}>{p.value}</p>
              <p className={cx("relative mt-2 text-[13.5px]", p.featured ? "text-white/55" : "text-(--n1-muted)")}>{p.note}</p>
              <p className={cx("relative mt-5 text-[15px] leading-relaxed", p.featured ? "text-white/75" : "text-(--n1-soft)")}>{p.copy}</p>
              <ul className={cx("relative mt-7 space-y-3 border-t pt-7", p.featured ? "border-white/12" : "border-(--n1-line)")}>
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-[14.5px]">
                    <span
                      className={cx(
                        "grid size-5 shrink-0 place-items-center rounded-full",
                        p.featured ? "bg-(--n1-lime) text-(--n1-ink)" : "bg-white text-(--n1-ink) ring-1 ring-(--n1-line)",
                      )}
                    >
                      <Icon name="check" size={11} strokeWidth={3} />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="relative mt-auto pt-9">
                <Button href={BOOK_HREF} tone={p.featured ? "lime" : "dark"} className="w-full" icon="arrow">
                  {p.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── questions ─────────── */

export function Questions() {
  return (
    <section id="faq" className="bg-(--n1-sage) py-20 md:py-28">
      <div className="n1-wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle align="left" title="Questions, answered" intro="What people ask before the first call. Anything else, just ask." />
          <div data-anim="rise" className="mt-8 rounded-[28px] bg-(--n1-forest) p-7 text-white">
            <p className="text-[22px] leading-tight tracking-[-0.02em]">Still unsure?</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-white/65">
              Send us the problem. We will tell you honestly whether we are a fit, {company.reply}.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button href={BOOK_HREF} size="sm" icon="arrow">
                Book a call
              </Button>
              <Button href={MAIL_HREF} tone="ghost" size="sm">
                {company.email}
              </Button>
            </div>
          </div>
        </div>
        <div data-anim="rise">
          <Faq items={FAQS} />
        </div>
      </div>
    </section>
  );
}

/* ─────────── closing call to action ─────────── */

export function Cta() {
  return (
    <section className="bg-(--n1-sage) px-3 pb-3 md:px-5 md:pb-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-(--n1-forest) text-white">
        <div className="n1-grid absolute inset-0" aria-hidden="true" />
        <div className="n1-glow right-[-120px] bottom-[-260px] h-[620px] w-[760px] opacity-80" aria-hidden="true" />
        <div className="n1-wrap relative grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.2fr_1fr] lg:py-0">
          <div className="lg:py-24">
            <h2 data-anim="rise" className="text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.02] tracking-[-0.045em] text-balance">
              <span className="n1-gradient-text">Ready to build software that gets work done?</span>
            </h2>
            <p data-anim="rise" className="mt-5 max-w-[500px] text-[16.5px] leading-relaxed text-white/70">
              Tell us what you are building or fixing. You get questions, a practical direction and a rough price {company.reply}.
            </p>
            <div data-anim="rise" className="mt-8 flex flex-wrap gap-3">
              <Button href={BOOK_HREF} size="lg" icon="arrow">
                Book a free call
              </Button>
              <Button href={MAIL_HREF} tone="ghost" size="lg">
                Email us
              </Button>
            </div>
          </div>
          <div className="relative hidden h-[440px] self-end lg:block" aria-hidden="true">
            <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2">
              <div data-anim="rise">
                <Phone screen="deploys" scale={0.95} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
