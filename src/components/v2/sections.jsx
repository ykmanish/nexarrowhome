import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import JsonLd from "@/components/site/JsonLd";
import { Marquee, cx } from "@/components/site/ui";
import { company, faqs, toolbelt } from "@/content/company";
import { services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { v2 } from "@/lib/routes";
import { faqPage } from "@/lib/schema";
import { MARKETS, PHOTOS, photoOf } from "./data";
import { Faq, HeroIntro, HoverList, Reel } from "./motion";
import { ArrowDot, Badge, BookButton, Chip, Container, Crumbs, Icon, IconBubble, IconTiles, Rail, Section, SectionHead, TextLink, Title, Words, pad } from "./ui";

/* ───────────────────────── hero ───────────────────────── */

function HeroWords({ text, muted = false }) {
  return text
    .split(" ")
    .filter(Boolean)
    .map((w, i) => (
      <span key={`${w}-${i}`} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
        <span data-intro="word" className={cx("inline-block", muted && "text-muted")}>
          {w}&nbsp;
        </span>
      </span>
    ));
}

/**
 * The centred page opening every v2 page shares: a small pill, a headline
 * whose words rise in (with icon tiles set among them), one line under it,
 * then the action and a short proof line side by side.
 *
 * `lines` is a list of lines; each line a list of strings, { muted } and
 * { tiles: [[icon, tone], …] }.
 */
export function PageHero({ crumbs, badge, lines, intro, actions, proof, children }) {
  return (
    <section className="px-5 pb-12 pt-32 md:px-8 lg:px-12 lg:pb-20 lg:pt-44 xl:px-16">
      <HeroIntro className="mx-auto max-w-[1600px] text-center">
        {crumbs && (
          <div data-intro="badge" className="mb-5">
            <Crumbs items={crumbs} />
          </div>
        )}
        {badge && (
          <div data-intro="badge">
            <Badge>{badge}</Badge>
          </div>
        )}
        <h1 className="mt-7 font-display text-[clamp(2.6rem,5.4vw,6rem)] leading-[1.04] tracking-[-0.04em] text-ink">
          {lines.map((line, li) => (
            <span key={li} className="block">
              {line.map((part, pi) =>
                typeof part === "string" ? (
                  <HeroWords key={pi} text={part} />
                ) : part.tiles ? (
                  <IconTiles key={pi} tiles={part.tiles} intro />
                ) : (
                  <HeroWords key={pi} text={part.muted} muted />
                ),
              )}
            </span>
          ))}
        </h1>
        {intro && (
          <p data-intro="fade" className="mx-auto mt-7 max-w-[680px] text-[15px] leading-relaxed text-ink-soft lg:text-[17px]">
            {intro}
          </p>
        )}
        {(actions || proof) && (
          <div data-intro="fade" className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-5">
            {actions}
            {proof}
          </div>
        )}
      </HeroIntro>
      {children}
    </section>
  );
}

/** The four markets as overlapping round badges, with a line of text. */
export function Proof({ title = "Teams in the UK, EU, US & India", sub = "Served in their own business hours" }) {
  return (
    <div className="flex items-center gap-3 text-left">
      <div className="flex -space-x-1.5">
        {MARKETS.map((m) => (
          <span key={m.code} className={cx("grid size-8 place-items-center rounded-full text-[9.5px] font-semibold ring-2 ring-canvas", m.tone)}>
            {m.code}
          </span>
        ))}
      </div>
      <div className="leading-tight">
        <p className="text-[12.5px] text-ink">{title}</p>
        <p className="mt-0.5 text-[11.5px] text-muted">{sub}</p>
      </div>
    </div>
  );
}

/** A wide photograph under an inner page's heading, settling as it scrolls in. */
export function HeroPhoto({ photo, caption }) {
  return (
    <Container className="mt-14 lg:mt-16">
      <div data-anim="clip" className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-stone md:aspect-[21/9] xl:aspect-[5/2]">
        <div data-scrub="grow" className="absolute inset-0">
          <Image src={photo.src} alt={photo.alt || ""} fill priority sizes="100vw" className="object-cover" />
        </div>
        {caption && <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[12px] text-[#111] backdrop-blur-md">{caption}</span>}
      </div>
    </Container>
  );
}

/** A row of small fact pills under an inner hero. `facts` are [label, value]. */
export function FactPills({ facts }) {
  return (
    <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
      {facts.map(([k, v]) => (
        <span key={k} className="rounded-full bg-card px-3.5 py-1.5 text-[12.5px] ring-1 ring-line">
          <span className="text-muted">{k}</span> <span className="text-ink">{v}</span>
        </span>
      ))}
    </div>
  );
}

/* ───────────────────────── reel ───────────────────────── */

export const sectorOf = (cs) => cs.sector.split("·")[0].trim();

/** A playbook as a tall card: photo, a round arrow in the middle, duration and title at the foot. */
export function PlaybookTile({ cs }) {
  return (
    <Link
      href={v2.caseStudy(cs.slug)}
      data-reel-card
      className="group relative block aspect-[9/14] w-[64vw] shrink-0 snap-start overflow-hidden rounded-[14px] bg-coal sm:w-[250px] lg:w-[19vw]"
    >
      <Image src={photoOf(cs).src} alt={photoOf(cs).alt} fill sizes="(min-width: 1024px) 19vw, 64vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.18),transparent_30%,transparent_55%,rgba(0,0,0,.75))]" />
      <span className="absolute left-3 top-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] text-white backdrop-blur-md">{sectorOf(cs)}</span>
      <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 xl:size-14 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#111] backdrop-blur-md transition-transform duration-500 group-hover:scale-125">
        <ArrowUpRight size={18} strokeWidth={2} className="transition-transform duration-500 group-hover:rotate-45" />
      </span>
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="flex items-center gap-1.5 text-[11.5px] text-white/80">
          <Clock size={12} strokeWidth={2} /> {cs.duration}
        </p>
        <p className="mt-1.5 font-display text-[17px] leading-[1.15] tracking-[-0.01em] text-white xl:text-[21px]">{cs.title}</p>
      </div>
    </Link>
  );
}

/** "Highlighted playbooks": the playbooks as a reel of tall cards. */
export function ReelSection({ label = "Highlighted playbooks", index = 1, items = caseStudies }) {
  return (
    <section className="px-5 pb-16 md:px-8 lg:px-12 lg:pb-20 xl:px-16">
      <Container>
        <Rail label={label} index={index} className="mb-6" />
        <Reel>
          {items.map((cs) => (
            <PlaybookTile key={cs.slug} cs={cs} />
          ))}
        </Reel>
      </Container>
    </section>
  );
}

/* ───────────────────────── tool strip ───────────────────────── */

const TOOL_STYLES = [
  "font-display text-[22px] tracking-[-0.03em] xl:text-[27px]",
  "font-serif text-[24px] italic xl:text-[30px]",
  "text-[13px] font-semibold uppercase tracking-[0.22em] xl:text-[15px]",
  "font-display text-[21px] tracking-[0.02em] xl:text-[26px]",
  "font-serif text-[23px] xl:text-[29px]",
];

/** Where the reference lists client logos: the tools we ship with, set like a row of marks. */
export function ToolStrip({ caption = "Built with the tools serious teams already trust" }) {
  return (
    <section className="px-5 pb-6 md:px-8 lg:px-12 lg:pb-8 xl:px-16">
      <Container>
        <p className="text-center text-[12.5px] text-muted">{caption}</p>
        <Marquee
          className="mt-6"
          items={toolbelt}
          duration={38}
          renderItem={(t) => <span className={cx("whitespace-nowrap text-ink/60", TOOL_STYLES[toolbelt.indexOf(t) % TOOL_STYLES.length])}>{t}</span>}
        />
      </Container>
    </section>
  );
}

/* ───────────────────────── services ───────────────────────── */

const SERVICE_ICON_ROWS = {
  "software-development": ["code", "flow", "data"],
  "saas-platforms": ["layers", "wallet", "shield"],
  "cloud-infrastructure": ["cloud", "branch", "zap"],
  "ai-solutions": ["spark", "chat", "search"],
};

export function ServiceCard({ s, i }) {
  return (
    <Link
      href={v2.service(s.slug)}
      className="group relative flex min-h-[270px] flex-col rounded-[14px] bg-card p-7 ring-1 ring-line xl:min-h-[340px] xl:p-11 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,.35)] md:p-9"
    >
      <span className="text-[12.5px] tabular-nums text-muted transition-colors group-hover:text-signal">{pad(i + 1)}</span>
      <ArrowDot tone="signal" className="absolute right-6 top-6 scale-0 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100" />
      <h3 className="mt-7 max-w-[14ch] font-display text-[clamp(1.7rem,2.7vw,3.1rem)] leading-[1.06] tracking-[-0.035em] text-ink">{s.name}</h3>
      <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-ink-soft xl:text-[15.5px]">{s.copy}</p>
      <div className="mt-auto flex items-end justify-between gap-4 pt-8">
        <p className="text-[12px] text-muted">{s.tags.slice(0, 3).join(" · ")}</p>
        <div className="flex gap-1.5">
          {(SERVICE_ICON_ROWS[s.slug] || []).map((n) => (
            <IconBubble key={n} name={n} />
          ))}
        </div>
      </div>
    </Link>
  );
}

/** "What we can do for you": the four lines as white cards, widths alternating row to row. */
export function ServiceCards({ index = 2, label = "Services", title = "What we can do for you", items = services }) {
  const [a, b, c, d] = items;
  return (
    <Section id="services">
      <SectionHead label={label} index={index} title={title} />
      <div data-stagger data-anim="rise" className="mt-12 grid gap-3 md:grid-cols-[1.35fr_1fr]">
        {a && <ServiceCard s={a} i={0} />}
        {b && <ServiceCard s={b} i={1} />}
      </div>
      <div data-stagger data-anim="rise" className="mt-3 grid gap-3 md:grid-cols-[1fr_1.35fr]">
        {c && <ServiceCard s={c} i={2} />}
        {d && <ServiceCard s={d} i={3} />}
      </div>
    </Section>
  );
}

/* ───────────────────────── why us ───────────────────────── */

function CoalCard({ className = "", children }) {
  return <div className={cx("relative overflow-hidden rounded-[14px] bg-coal p-6 text-white md:p-7 dark:ring-1 dark:ring-white/10", className)}>{children}</div>;
}

function PhotoCard({ photo, title, copy, className = "" }) {
  return (
    <CoalCard className={cx("flex min-h-[260px] flex-col justify-end", className)}>
      <div data-parallax-scope className="absolute inset-0">
        <div data-parallax="-0.1" className="absolute inset-x-0 -top-[10%] h-[120%]">
          <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-70" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(0,0,0,.8))]" />
      <div className="relative">
        <p className="max-w-[16ch] font-display text-[24px] leading-[1.1] tracking-[-0.02em] xl:text-[32px]">{title}</p>
        {copy && <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-white/65">{copy}</p>}
      </div>
    </CoalCard>
  );
}

const CONNECT = ["data", "chat", "wallet", "flow"];
const GRID_ICONS = ["code", "layers", "spark", "cloud", "data", "branch", "shield", "zap", "cpu", "boxes", "flow", "globe"];

/** "So, why choose us?": a bento of near-black cards with the promises we keep. */
export function WhyBento({ index = 3, label = "Benefits" }) {
  return (
    <Section id="why">
      <SectionHead label={label} index={index} title="So, why" muted="choose us?" />
      <div data-stagger data-anim="scale" className="mt-12 grid gap-3 md:grid-flow-dense md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[290px_255px_290px] xl:grid-rows-[350px_300px_350px]">
        <PhotoCard photo={PHOTOS.office} title="Replies within 24 hours" copy="Every message answered within a day, and a written summary after every call." className="lg:col-start-1 lg:row-start-1" />

        <CoalCard className="flex min-h-[240px] flex-col justify-between lg:col-start-2 lg:row-start-1">
          <IconBubble name="lock" dark />
          <div>
            <p className="font-display text-[clamp(3rem,5.6vw,6rem)] leading-none tracking-[-0.05em]">
              <span data-count="100" data-count-suffix="%">
                100%
              </span>
            </p>
            <p className="mt-2 text-[13.5px] text-white/65">of the code is yours, in your own repository</p>
          </div>
        </CoalCard>

        <CoalCard className="flex min-h-[320px] flex-col justify-between lg:col-start-3 lg:row-span-2 lg:row-start-1">
          <div className="grid grid-cols-4 gap-2">
            {MARKETS.map((m) => (
              <span key={m.code} className={cx("grid aspect-square place-items-center rounded-full text-[11px] font-semibold", m.tone)}>
                {m.code}
              </span>
            ))}
            {GRID_ICONS.map((n) => (
              <span key={n} className="grid aspect-square place-items-center rounded-full bg-white/[.07] text-white/80">
                <Icon name={n} size={16} />
              </span>
            ))}
          </div>
          <div className="mt-8">
            <p className="font-display text-[24px] leading-[1.1] tracking-[-0.02em] xl:text-[32px]">Four markets, one team</p>
            <p className="mt-2 text-[13px] leading-relaxed text-white/65">UK, EU, US and India, with calls and demos booked in your business hours.</p>
          </div>
        </CoalCard>

        <CoalCard className="flex min-h-[230px] items-center justify-between gap-6 md:col-span-2 lg:col-start-1 lg:row-start-2">
          <div>
            <p className="max-w-[16ch] font-display text-[26px] leading-[1.1] tracking-[-0.02em] xl:text-[36px]">Works with the tools you already keep</p>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-white/65">ERP, CRM, finance and chat, connected through their APIs so nobody re-types an order.</p>
          </div>
          <div className="hidden flex-col items-center gap-2 sm:flex">
            {CONNECT.map((n, i) => (
              <span
                key={n}
                className={cx("float grid size-10 place-items-center rounded-[11px] shadow-[0_10px_20px_-10px_rgba(0,0,0,.6)]", i === 2 ? "bg-signal text-white" : "bg-white text-[#111]")}
                style={{ animationDelay: `${-i * 0.6}s` }}
              >
                <Icon name={n} size={17} />
              </span>
            ))}
          </div>
        </CoalCard>

        <CoalCard className="flex min-h-[240px] flex-col justify-between lg:col-start-1 lg:row-start-3">
          <IconBubble name="wallet" dark />
          <div>
            <p className="font-display text-[clamp(2.6rem,4.8vw,5.2rem)] leading-none tracking-[-0.05em]">40/40/20</p>
            <p className="mt-2 text-[13.5px] text-white/65">milestone payments, against working software</p>
          </div>
        </CoalCard>

        <PhotoCard photo={PHOTOS.devs} title="A demo every Friday" copy="Working software on a link you can click, not a status report." className="md:col-span-2 lg:col-start-2 lg:row-start-3" />
      </div>
    </Section>
  );
}

/* ───────────────────────── projects ───────────────────────── */

/** The playbooks as a list whose photo follows the cursor. */
export function ProjectList({ index = 4, label = "Playbooks", title = "Problems we solve,", muted = "start to finish", items = caseStudies }) {
  return (
    <Section id="playbooks">
      <SectionHead
        label={label}
        index={index}
        title={title}
        muted={muted}
        intro="Each playbook follows a typical engagement from the first call to life after launch. They are not past client projects."
        action={<TextLink href={v2.work}>All playbooks</TextLink>}
      />
      <div className="mt-12">
        <HoverList items={items.map((cs) => ({ href: v2.caseStudy(cs.slug), title: cs.title, meta: [sectorOf(cs), cs.duration], photo: photoOf(cs) }))} />
      </div>
    </Section>
  );
}

/* ───────────────────────── process ───────────────────────── */

const STEPS = [
  { icon: "chat", title: "A free intro call", copy: "Thirty minutes on the problem, who it affects and why now. An honest answer on fit." },
  { icon: "file", title: "Scope and a fixed quote", copy: "Scope, milestones and price agreed in writing before any work starts." },
  { icon: "demo", title: "Weekly demos", copy: "Working software on a staging link every Friday, in your own repository." },
  { icon: "rocket", title: "Launch, then we stay", copy: "Deployed, monitored and handed over, with support and new features after." },
];

/** "How a project runs": four cards on a line that draws itself as the row arrives. */
export function ProcessSteps({ index = 5, label = "Process", title = "How a project runs,", muted = "step by step" }) {
  return (
    <Section id="process">
      <SectionHead label={label} index={index} title={title} muted={muted} />
      <div className="relative mt-14">
        <span aria-hidden="true" className="absolute left-0 right-0 top-[19px] hidden h-px bg-line-strong lg:block" />
        <span aria-hidden="true" data-scrub="line" className="absolute left-0 right-0 top-[19px] hidden h-px bg-signal lg:block" />
        <ol data-stagger data-anim="rise" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((st, i) => (
            <li key={st.title} className="relative">
              <span className={cx("relative z-10 grid size-10 place-items-center rounded-full text-[12px] tabular-nums", i === 3 ? "bg-signal text-white" : "bg-card text-ink ring-1 ring-line")}>
                {pad(i + 1)}
              </span>
              <div className={cx("mt-5 flex min-h-[220px] flex-col rounded-[14px] p-6 xl:min-h-[280px] xl:p-8", i === 3 ? "bg-coal text-white dark:ring-1 dark:ring-white/10" : "bg-card text-ink ring-1 ring-line")}>
                <IconBubble name={st.icon} dark={i === 3} />
                <h3 className="mt-auto pt-10 font-display text-[21px] leading-[1.15] tracking-[-0.02em] xl:text-[26px]">{st.title}</h3>
                <p className={cx("mt-2 text-[13.5px] leading-relaxed", i === 3 ? "text-white/65" : "text-ink-soft")}>{st.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ───────────────────────── pricing ───────────────────────── */

const PLANS = [
  { name: "Start small", value: "Pilot", copy: "A paid audit or pilot to prove the idea, credited in full if you continue.", points: ["A short, fixed scope", "A written plan you keep", "Credited against the build"] },
  {
    name: "Build",
    value: "Fixed price",
    copy: "One price for an agreed scope, paid 40/40/20: deposit, milestone and launch.",
    points: ["Scope and price in writing", "A demo every Friday", "Code in your repository"],
    featured: "Most projects",
  },
  { name: "After launch", value: "Monthly", copy: "Support, fixes and new features, paid monthly in advance.", points: ["Monitoring and updates", "Fixes and small features", "A monthly look at what to improve"] },
];

/** "How you pay": three cards, the middle one in near-black. No prices: every project is quoted. */
export function Pricing({ index = 6, label = "Pricing" }) {
  return (
    <Section id="pricing">
      <SectionHead label={label} index={index} title="Fixed prices," muted="paid as it ships" intro="Every project is quoted after a short call. Quotes and invoices in GBP, EUR or USD from our EU company." />
      <div data-stagger data-anim="rise" className="mt-12 grid gap-3 md:grid-cols-3">
        {PLANS.map((p) => (
          <article key={p.name} className={cx("flex flex-col rounded-[14px] p-7 md:p-8 xl:p-11", p.featured ? "bg-coal text-white dark:ring-1 dark:ring-white/10" : "bg-card text-ink ring-1 ring-line")}>
            <div className="flex items-center justify-between gap-3">
              <p className={cx("text-[13px]", p.featured ? "text-white/60" : "text-muted")}>{p.name}</p>
              {p.featured && <span className="rounded-full bg-signal px-3 py-1 text-[11.5px] text-white">{p.featured}</span>}
            </div>
            <p className="mt-6 font-display text-[clamp(2.2rem,3.8vw,4rem)] leading-none tracking-[-0.045em]">{p.value}</p>
            <p className={cx("mt-4 text-[14px] leading-relaxed", p.featured ? "text-white/70" : "text-ink-soft")}>{p.copy}</p>
            <ul className={cx("mt-7 space-y-3 border-t pt-7", p.featured ? "border-white/12" : "border-line")}>
              {p.points.map((pt) => (
                <li key={pt} className="flex items-center gap-2.5 text-[13.5px]">
                  <span className={cx("grid size-5 shrink-0 place-items-center rounded-full", p.featured ? "bg-signal text-white" : "bg-canvas text-ink")}>
                    <Check size={11} strokeWidth={3} />
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-9">
              <BookButton tone={p.featured ? "signal" : "soft"}>{p.featured ? "Get a fixed quote" : "Talk it through"}</BookButton>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

export function FaqSection({ index = 7, limit = 6, items }) {
  const shown = items || faqs.slice(0, limit);
  return (
    <Section id="faq">
      <JsonLd data={faqPage(shown)} />
      <Rail label="FAQ" index={index} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Title muted="answered.">Questions,</Title>
          <p data-anim="rise" className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-ink-soft">
            What people ask before the first call. Anything else, just ask.
          </p>
          <div data-anim="rise" className="mt-8 rounded-[14px] bg-coal p-6 text-white dark:ring-1 dark:ring-white/10">
            <p className="font-display text-[21px] leading-tight tracking-[-0.02em]">Still unsure?</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">Send us the problem. We will tell you honestly whether we are a fit, {company.reply}.</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <BookButton />
              <TextLink href={`mailto:${company.email}`} external light>
                Email us
              </TextLink>
            </div>
          </div>
        </div>
        <div data-anim="rise">
          <Faq items={shown} />
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────── insights ───────────────────────── */

export function InsightCard({ article, big = false }) {
  return (
    <Link href={v2.article(article.slug)} className="group block">
      <div className={cx("relative overflow-hidden rounded-[14px] bg-stone", big ? "aspect-[16/10]" : "aspect-[4/3]")}>
        {article.photo && (
          <Image
            src={article.photo.src}
            alt={article.photo.alt}
            fill
            sizes={big ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] text-[#111] backdrop-blur-md">{article.tag}</span>
      </div>
      <p className="mt-4 text-[12.5px] text-muted">
        {article.date} · {article.read} read
      </p>
      <h3 className={cx("mt-1.5 font-display leading-[1.15] tracking-[-0.02em] text-ink transition-colors group-hover:text-signal", big ? "text-[clamp(1.6rem,2.8vw,3rem)]" : "text-[19px] xl:text-[23px]")}>
        {article.title}
      </h3>
      {big && <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-ink-soft">{article.excerpt}</p>}
    </Link>
  );
}

export function InsightsSection({ items, index = 8, label = "Insights", title = "Notes from", muted = "the work" }) {
  return (
    <Section id="insights">
      <SectionHead label={label} index={index} title={title} muted={muted} action={<TextLink href={v2.insights}>All insights</TextLink>} />
      <div data-stagger data-anim="rise" className="mt-12 grid gap-x-4 gap-y-10 md:grid-cols-3">
        {items.map((a) => (
          <InsightCard key={a.slug} article={a} />
        ))}
      </div>
    </Section>
  );
}

/* ───────────────────────── closing ───────────────────────── */

/** The closing card: available, one question, the call, and icon tiles drifting at its corners. */
export function CtaBlock({ title = "Have a problem worth solving?", muted = "Let's talk." }) {
  return (
    <Section className="pt-6 lg:pt-10">
      <div data-anim="clip" className="relative overflow-hidden rounded-[20px] bg-card px-6 py-16 text-center ring-1 ring-line md:px-12 md:py-24 xl:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden text-[56px] md:block xl:text-[80px]">
          <span className="float absolute left-[8%] top-[18%]">
            <IconTiles tiles={[["code", "ink"]]} />
          </span>
          <span className="float absolute right-[10%] top-[14%]" style={{ animationDelay: "-2s" }}>
            <IconTiles tiles={[["spark", "gradient"]]} />
          </span>
          <span className="float absolute bottom-[16%] left-[14%]" style={{ animationDelay: "-3s" }}>
            <IconTiles tiles={[["cloud", "blue"]]} />
          </span>
          <span className="float absolute bottom-[20%] right-[8%]" style={{ animationDelay: "-1s" }}>
            <IconTiles tiles={[["rocket", "signal"]]} />
          </span>
        </div>
        <div className="relative mx-auto max-w-4xl">
          <Badge>Available for new projects</Badge>
          <Title center className="mt-6" anim={false} muted={muted}>
            {title}
          </Title>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-ink-soft">
            Book a short call or send a brief. You get a practical direction and a rough price, {company.reply}.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-5">
            <BookButton />
            <TextLink href={`mailto:${company.email}`} external>
              {company.email}
            </TextLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────── shared blocks ───────────────────────── */

/**
 * White cards with a number, an icon and a few lines; one can be set in
 * near-black to break the rhythm. `items` are { icon?, kicker?, title, copy }.
 */
export function CardGrid({ items, cols = 3, dark = -1, className = "" }) {
  const grid = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4", 5: "sm:grid-cols-2 lg:grid-cols-5" };
  return (
    <div data-stagger data-anim="rise" className={cx("grid gap-3", grid[cols] || grid[3], className)}>
      {items.map((it, i) => {
        const isDark = i === dark;
        return (
          <article
            key={it.title}
            className={cx(
              "group flex min-h-[230px] flex-col rounded-[14px] p-6 transition-transform duration-500 hover:-translate-y-1 md:p-7 xl:min-h-[290px] xl:p-9",
              isDark ? "bg-coal text-white dark:ring-1 dark:ring-white/10" : "bg-card text-ink ring-1 ring-line",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span className={cx("text-[12.5px] tabular-nums", isDark ? "text-white/50" : "text-muted")}>{it.kicker || pad(i + 1)}</span>
              <IconBubble name={it.icon || "check"} dark={isDark} />
            </div>
            <h3 className="mt-auto pt-10 font-display text-[21px] leading-[1.15] tracking-[-0.02em] xl:text-[26px]">{it.title}</h3>
            {it.copy && <p className={cx("mt-2.5 text-[13.5px] leading-relaxed xl:text-[15px]", isDark ? "text-white/65" : "text-ink-soft")}>{it.copy}</p>}
          </article>
        );
      })}
    </div>
  );
}

/** A near-black panel for the moments that need weight. */
export function CoalPanel({ children, className = "" }) {
  return (
    <div data-anim="clip" className={cx("relative overflow-clip rounded-[20px] bg-coal p-7 text-white md:p-12 lg:p-14 dark:ring-1 dark:ring-white/10", className)}>
      {children}
    </div>
  );
}

/** The rail, a small photo, and a statement that lights up word by word as you read. */
export function Statement({ label, index, text, muted, photo, children }) {
  return (
    <Section>
      <Rail label={label} index={index} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <div>
          {photo && (
            <div data-anim="clip" className="relative aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-[14px] bg-stone xl:max-w-[300px]">
              <Image src={photo.src} alt={photo.alt || ""} fill sizes="300px" className="object-cover" />
            </div>
          )}
        </div>
        <div>
          <Words text={text} muted={muted} className="font-display text-[clamp(1.6rem,3.2vw,3.4rem)] leading-[1.22] tracking-[-0.03em] text-ink" />
          {children}
        </div>
      </div>
    </Section>
  );
}

/** A "next" link at the foot of a detail page. */
export function NextLink({ href, label, title, photo }) {
  return (
    <Section className="pt-0 lg:pt-0">
      <Link
        href={href}
        className="group grid items-center gap-6 rounded-[20px] bg-card p-4 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(0,0,0,.4)] md:grid-cols-[clamp(240px,22vw,380px)_1fr_auto] md:p-5"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-stone">
          {photo && <Image src={photo.src} alt="" fill sizes="380px" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
        </div>
        <div className="px-2">
          <p className="text-[12.5px] text-muted">{label}</p>
          <p className="mt-2 font-display text-[clamp(1.6rem,3.4vw,3.6rem)] leading-[1.06] tracking-[-0.035em] text-ink">{title}</p>
        </div>
        <ArrowDot tone="signal" size="lg" className="mx-2" />
      </Link>
    </Section>
  );
}

/** A long document (article or policy) beside a sticky table of contents. */
export function DocBody({ sections, numbered = false, aside, footer }) {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-20 xl:grid-cols-[340px_1fr] xl:gap-28">
        <nav aria-label="Contents" className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[14px] bg-card p-6 ring-1 ring-line">
            <Rail label="Contents" />
            <ol className="mt-5 space-y-3">
              {sections.map((s, i) => (
                <li key={s.h}>
                  <a href={`#part-${i + 1}`} className="flex gap-3 text-[13.5px] leading-snug text-ink-soft transition-colors hover:text-ink">
                    <span className="tabular-nums text-muted">{pad(i + 1)}</span>
                    {s.h}
                  </a>
                </li>
              ))}
            </ol>
          </div>
          {aside}
        </nav>
        <article className="max-w-[72ch]">
          {sections.map((s, i) => (
            <section key={s.h} id={`part-${i + 1}`} className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0">
              <h2 data-anim="rise" className="flex gap-4 font-display text-[clamp(1.5rem,2.6vw,2.6rem)] leading-tight tracking-[-0.025em] text-ink">
                {numbered && <span className="text-signal">{pad(i + 1)}</span>}
                {s.h}
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.75] text-ink-soft xl:text-[17.5px]">
                {s.p.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          {footer}
        </article>
      </div>
    </Section>
  );
}

/** Small pills listing tags or a stack. */
export function PillRow({ items, className = "" }) {
  return (
    <ul className={cx("flex flex-wrap gap-2", className)}>
      {items.map((t) => (
        <li key={t}>
          <Chip>{t}</Chip>
        </li>
      ))}
    </ul>
  );
}
