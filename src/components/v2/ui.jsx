import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  CalendarCheck,
  Check,
  Clock,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  GitBranch,
  Globe2,
  Handshake,
  Layers,
  LifeBuoy,
  Lock,
  Mail,
  MessageSquare,
  MonitorPlay,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
  Workflow,
  Zap,
} from "lucide-react";
import { company } from "@/content/company";
import { cx } from "@/components/site/ui";

/**
 * v2 building blocks, after the reference: a warm grey canvas, white cards,
 * quiet "— Label … (02)" rails over medium-weight headlines, one red pill for
 * the main action and small icon tiles set inside the words.
 */

export const ICONS = {
  code: Code2,
  layers: Layers,
  cloud: Cloud,
  spark: Sparkles,
  rocket: Rocket,
  flow: Workflow,
  cpu: Cpu,
  data: Database,
  branch: GitBranch,
  boxes: Boxes,
  zap: Zap,
  shield: ShieldCheck,
  lock: Lock,
  wallet: Wallet,
  calendar: CalendarCheck,
  file: FileCheck2,
  globe: Globe2,
  chat: MessageSquare,
  demo: MonitorPlay,
  search: Search,
  support: LifeBuoy,
  hand: Handshake,
  check: Check,
  clock: Clock,
  mail: Mail,
};

export function Icon({ name, size = 18, className = "", strokeWidth = 1.7 }) {
  const C = ICONS[name] || Sparkles;
  return <C size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

export const pad = (n) => String(n).padStart(2, "0");

/** The content column. */
export function Container({ className = "", children }) {
  return <div className={cx("mx-auto w-full max-w-[1920px]", className)}>{children}</div>;
}

/** A page band on the canvas. */
export function Section({ id, className = "", children }) {
  return (
    <section id={id} className={cx("scroll-mt-24 px-5 py-20 md:px-8 lg:px-12 lg:py-28 xl:px-16 xl:py-32", className)}>
      <Container>{children}</Container>
    </section>
  );
}

/** "— Services ………… (02)": the quiet rail above every section. */
export function Rail({ label, index, light = false, className = "" }) {
  return (
    <div className={cx("flex items-center justify-between gap-6 text-[12px] xl:text-[13px]", light ? "text-white/55" : "text-muted", className)}>
      <span className="flex items-center gap-3">
        <span className={cx("h-px w-8", light ? "bg-white/40" : "bg-ink/35")} />
        {label}
      </span>
      {index != null && <span className="tabular-nums">({pad(index)})</span>}
    </div>
  );
}

const SIZES = {
  hero: "text-[clamp(2.6rem,5.4vw,6rem)] leading-[1.04]",
  xl: "text-[clamp(2.2rem,4.6vw,5rem)] leading-[1.04]",
  lg: "text-[clamp(1.9rem,3.4vw,3.6rem)] leading-[1.08]",
  md: "text-[clamp(1.5rem,2.4vw,2.4rem)] leading-[1.12]",
};

/** A medium-weight headline; `muted` trails off in grey. */
export function Title({ as: Tag = "h2", children, muted, size = "xl", light = false, center = false, className = "", anim = true }) {
  return (
    <Tag
      data-anim={anim ? "rise" : undefined}
      className={cx("font-display text-balance tracking-[-0.035em]", SIZES[size], light ? "text-white" : "text-ink", center && "text-center", className)}
    >
      {children}
      {muted && <span className={light ? "text-white/45" : "text-muted"}> {muted}</span>}
    </Tag>
  );
}

/**
 * A section's opening: the rail, then the headline set in from the left as
 * in the reference, with an optional line and action beside it.
 */
export function SectionHead({ label, index, title, muted, intro, action, light = false }) {
  return (
    <div>
      <Rail label={label} index={index} light={light} />
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <div className="hidden lg:block" />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title light={light} muted={muted} className="max-w-[18ch]">
            {title}
          </Title>
          {(intro || action) && (
            <div className="flex max-w-sm flex-col items-start gap-4">
              {intro && <p className={cx("text-[14px] leading-relaxed xl:text-[15.5px]", light ? "text-white/60" : "text-ink-soft")}>{intro}</p>}
              {action}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** The round arrow inside a pill. */
export function ArrowDot({ tone = "white", size = "md", className = "" }) {
  const tones = {
    white: "bg-white text-[#111]",
    dark: "bg-ink text-paper",
    signal: "bg-signal text-white",
  };
  return (
    <span className={cx("grid shrink-0 place-items-center rounded-full", size === "lg" ? "size-12" : size === "sm" ? "size-7" : "size-8", tones[tone] || tones.white, className)}>
      <ArrowUpRight size={size === "lg" ? 19 : size === "sm" ? 13 : 15} strokeWidth={2} className="transition-transform duration-300 group-hover:rotate-45" />
    </span>
  );
}

const BUTTONS = {
  signal: { pill: "bg-signal text-white hover:bg-signal-deep", dot: "white" },
  dark: { pill: "bg-ink text-paper hover:opacity-90", dot: "white" },
  light: { pill: "bg-card text-ink ring-1 ring-line hover:ring-line-strong", dot: "dark" },
  soft: { pill: "bg-ink/[.06] text-ink hover:bg-ink/10 dark:bg-white/10 dark:hover:bg-white/15", dot: "dark" },
};

/** A pill with its label and an arrow circle. */
export function Button({ href, children, tone = "signal", external = false, className = "", ...rest }) {
  const look = BUTTONS[tone] || BUTTONS.signal;
  const classes = cx("group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[13.5px] transition-colors duration-300", look.pill, className);
  const body = (
    <>
      {children}
      <ArrowDot tone={look.dot} />
    </>
  );
  return external ? (
    <a href={href} className={classes} {...rest}>
      {body}
    </a>
  ) : (
    <Link href={href} className={classes} {...rest}>
      {body}
    </Link>
  );
}

/** "Book a call", opening the calendar in a new tab. */
export function BookButton({ children = "Book a call", tone = "signal", className = "" }) {
  return company.booking ? (
    <Button href={company.booking} external target="_blank" rel="noopener noreferrer" tone={tone} className={className}>
      {children}
    </Button>
  ) : (
    <Button href="/v2/contact" tone={tone} className={className}>
      {children}
    </Button>
  );
}

/** An underlined link with a small arrow. */
export function TextLink({ href, children, external = false, light = false, className = "" }) {
  const classes = cx(
    "group inline-flex items-center gap-1 border-b pb-0.5 text-[13.5px] transition-colors",
    light ? "border-white/50 text-white hover:border-white" : "border-ink/30 text-ink hover:border-ink",
    className,
  );
  const body = (
    <>
      {children}
      <ArrowUpRight size={14} strokeWidth={1.9} className="transition-transform duration-300 group-hover:rotate-45" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {body}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {body}
    </Link>
  );
}

/** "● Available for new projects": a small white pill. */
export function Badge({ children, dot = true, className = "" }) {
  return (
    <span className={cx("inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-[12px] text-ink ring-1 ring-line", className)}>
      {dot && (
        <span className="relative flex size-2">
          <span className="pulse-dot absolute inset-0 rounded-full bg-[#22b357]" />
          <span className="relative size-2 rounded-full bg-[#22b357]" />
        </span>
      )}
      {children}
    </span>
  );
}

/** A small rounded chip. */
export function Chip({ children, className = "", light = false }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px]", light ? "bg-white/10 text-white/85 ring-1 ring-white/15" : "bg-card text-ink-soft ring-1 ring-line", className)}>
      {children}
    </span>
  );
}

const TILE_TONES = {
  ink: "bg-[#111] text-white dark:bg-white dark:text-[#111]",
  gradient: "bg-[linear-gradient(135deg,#7a5cff,#ec2f74_60%,#ffb03a)] text-white",
  signal: "bg-signal text-white",
  blue: "bg-[#2f5bff] text-white",
  lime: "bg-[#cff27f] text-[#111]",
};

/** Small app-like icon tiles that sit inside a headline. `tiles` are [icon, tone]. */
export function IconTiles({ tiles, intro = false }) {
  return (
    <span className="mx-[0.12em] inline-flex -translate-y-[0.06em] gap-[0.08em] align-middle">
      {tiles.map(([name, tone], i) => (
        <span
          key={name}
          data-intro={intro ? "tile" : undefined}
          className={cx("inline-grid size-[0.78em] place-items-center rounded-[0.2em] shadow-[0_6px_14px_-6px_rgba(0,0,0,.45)]", TILE_TONES[tone] || TILE_TONES.ink, i % 2 ? "rotate-[6deg]" : "-rotate-[6deg]")}
        >
          <Icon name={name} size={18} className="size-[0.46em]" strokeWidth={2.1} />
        </span>
      ))}
    </span>
  );
}

/** "Home / Services / …". */
export function Crumbs({ items, className = "" }) {
  return (
    <nav aria-label="Breadcrumb" className={cx("flex flex-wrap items-center justify-center gap-2 text-[12.5px] text-muted", className)}>
      {items.map((c, i) => (
        <span key={c.label} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {c.href ? (
            <Link href={c.href} className="transition-colors hover:text-ink">
              {c.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-ink">
              {c.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

/** A round icon in a soft circle. */
export function IconBubble({ name, dark = false, className = "" }) {
  return (
    <span className={cx("grid size-8 shrink-0 place-items-center rounded-full", dark ? "bg-white/10 text-white" : "bg-canvas text-ink ring-1 ring-line", className)}>
      <Icon name={name} size={14} />
    </span>
  );
}

/** A paragraph whose words light up one by one as it scrolls past. */
export function Words({ text, muted, className = "", as: Tag = "p" }) {
  const words = (str, tint) =>
    str
      .split(" ")
      .filter(Boolean)
      .map((w, i) => (
        <span key={`${tint ? "m" : "w"}${i}`} data-word className={tint ? "text-muted" : undefined}>
          {w}{" "}
        </span>
      ));
  return (
    <Tag data-scrub="words" className={className}>
      {words(text)}
      {muted && words(muted, true)}
    </Tag>
  );
}
