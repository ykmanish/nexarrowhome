import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MARK_ARROW, MARK_BADGE, MARK_VIEWBOX } from "@/lib/brand";

/** Joins class names, skipping falsy entries. */
export function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

/* ─────────────────────────── brand ─────────────────────────── */

/**
 * The Nexarrow mark: an 18-sided badge with the curved arrow, vectorised from
 * the brand artwork so it can take the site lime instead of a fixed raster.
 */
export function BrandMark({ className = "size-9", fill = "var(--lime)", ink = "var(--lime-ink)" }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true">
      <polygon fill={fill} points={MARK_BADGE} />
      <path fill={ink} d={MARK_ARROW} />
    </svg>
  );
}

/** Mark plus the brand wordmark. `onDark` forces the white wordmark. */
export function Logo({ onDark = false, compact = false, className = "" }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <BrandMark className={compact ? "size-[28px] shrink-0" : "size-[32px] shrink-0"} />
      <span className="sr-only">Nexarrow</span>
      {!onDark && (
        <Image src="/brand/wordmark-ink.png" alt="" width={112} height={16} priority className="dark:hidden" />
      )}
      <Image
        src="/brand/wordmark-white.png"
        alt=""
        width={112}
        height={16}
        priority
        className={onDark ? "" : "hidden dark:block"}
      />
    </span>
  );
}

/* ─────────────────────────── layout ─────────────────────────── */

/** Full-width bands; cards live inside them, never the band itself. */
const SECTION_TONES = {
  paper: "bg-paper text-ink",
  mist: "bg-mist text-ink",
  night: "bg-night text-white",
  lime: "bg-lime text-lime-ink",
};

export function Section({ id, tone = "paper", className = "", children, ...rest }) {
  return (
    <section
      id={id}
      className={cx(SECTION_TONES[tone] || SECTION_TONES.paper, "gutter scroll-mt-28 py-20 lg:py-28", className)}
      {...rest}
    >
      {children}
    </section>
  );
}

/**
 * A four-column grid from 1280px up (--frame-cols). Children pick columns
 * with col-start/span; below that it is a plain block.
 */
export function Frame({ as: Tag = "div", className = "", children, ...rest }) {
  return (
    <Tag className={cx("xl:-mx-6 xl:grid xl:grid-cols-[var(--frame-cols)] xl:*:px-6", className)} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Section opening: a pill label, the heading wide on the left, and the intro
 * and action on the right, set on the heading's baseline.
 */
export function SectionHead({ label, lead, tail, intro, action, tone = "default", as, size, className = "" }) {
  const night = tone === "night";
  return (
    <div className={cx("grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16", className)}>
      <div>
        {label && (
          <div data-anim="fade">
            <Label tone={tone}>{label}</Label>
          </div>
        )}
        <Heading as={as} lead={lead} tail={tail} tone={tone} size={size} className={label ? "mt-6" : ""} />
      </div>
      {(intro || action) && (
        <div className="flex flex-col gap-6 lg:items-end lg:text-right">
          {intro && (
            <p
              data-anim="rise"
              className={cx("max-w-sm text-[16px] leading-relaxed", night ? "text-white/60" : "text-ink-soft")}
            >
              {intro}
            </p>
          )}
          {action && <div data-anim="fade">{action}</div>}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────── type ─────────────────────────── */

/** Section label: a lime dot, then the name in small capitals. */
export function Label({ children, tone = "default", className = "" }) {
  const tones = {
    night: "text-white/60",
    lime: "text-lime-ink/70",
    default: "text-muted",
  };
  const dot = tone === "lime" ? "bg-lime-ink" : "bg-lime-deep";
  return (
    <p className={cx("inline-flex w-fit items-center gap-2.5 text-[12.5px] uppercase tracking-[0.16em]", tones[tone] || tones.default, className)}>
      <span aria-hidden="true" className={cx("size-1.5 shrink-0 rounded-full", dot)} />
      {children}
    </p>
  );
}

const HEADING_SIZES = {
  hero: "text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.98] tracking-[-0.035em]",
  page: "text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1] tracking-[-0.03em]",
  section: "text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.02] tracking-[-0.03em]",
  sub: "text-[clamp(1.7rem,2.8vw,2.4rem)] leading-[1.06] tracking-[-0.025em]",
};

/**
 * Two-part display heading. The second part carries a lime marker stroke
 * (on dark bands it turns lime itself). Each line is masked and slides up.
 */
export function Heading({ as: Tag = "h2", lead, tail, size = "section", tone = "default", className = "", delay = 0 }) {
  const night = tone === "night";
  const lime = tone === "lime";
  const lines = [lead, tail].filter(Boolean);

  return (
    <Tag className={cx("font-display text-balance", HEADING_SIZES[size], night ? "text-white" : lime ? "text-lime-ink" : "text-ink", className)}>
      {lines.map((text, i) => {
        const isTail = text === tail && i === lines.length - 1 && lines.length > 1;
        return (
          <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
            <span data-anim="mask" data-anim-delay={delay + i * 0.08} className="block">
              {isTail ? (
                night ? (
                  <span className="text-lime">{text}</span>
                ) : lime ? (
                  <span className="text-lime-ink/55">{text}</span>
                ) : (
                  <span className="text-ink/35 dark:text-ink/45">{text}</span>
                )
              ) : (
                text
              )}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * Text split into words, each in its own mask, for the word-by-word rise
 * (`data-anim="words"` on a parent) or the scroll-lit statement
 * (`data-scrub="words"`).
 */
export function Words({ text, className = "" }) {
  const words = String(text).split(/\s+/).filter(Boolean);
  return words.map((w, i) => (
    <span key={i} className={cx("inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom", className)}>
      <span data-word className="inline-block will-change-transform">
        {w}
      </span>
      {i < words.length - 1 ? " " : ""}
    </span>
  ));
}

/** Large statement paragraph: ink, then a softer trailing clause. Words light up as it scrolls. */
export function Statement({ lead, tail, tone = "default", className = "" }) {
  const night = tone === "night";
  return (
    <p
      data-scrub="words"
      className={cx(
        "font-display text-balance text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.16] tracking-[-0.025em]",
        night ? "text-white" : "text-ink",
        className,
      )}
    >
      <Words text={lead} />
      {tail && (
        <>
          {" "}
          <span className={night ? "text-white/60" : "text-ink-soft"}>
            <Words text={tail} />
          </span>
        </>
      )}
    </p>
  );
}

/* ─────────────────────────── actions ─────────────────────────── */

/** Body colour, then the circle that carries the arrow. */
const BUTTON_TONES = {
  ink: ["bg-ink text-paper hover:bg-ink-soft", "bg-lime text-lime-ink"],
  eu: ["bg-ink text-paper hover:bg-ink-soft", "bg-lime text-lime-ink"],
  lime: ["bg-lime text-lime-ink hover:bg-lime-deep", "bg-lime-ink text-lime"],
  outline: ["border border-line-strong text-ink hover:border-ink bg-paper", "bg-mist text-ink"],
  white: ["bg-white text-[#0d0d0d] hover:bg-white/90", "bg-lime text-[#0d0d0d]"],
  ghost: ["border border-white/25 text-white hover:border-white/60", "bg-white/10 text-white"],
};

/**
 * Pill button. With `arrow`, the label is followed by a round chip whose
 * arrow slides through on hover: the one repeated gesture behind every call
 * to action.
 */
export function Button({ href, children, variant = "ink", arrow = true, external = false, className = "", ...rest }) {
  const [body, circle] = BUTTON_TONES[variant] || BUTTON_TONES.ink;
  const classes = cx(
    "group inline-flex items-center gap-3 rounded-full text-[15.5px] leading-none transition-colors duration-300",
    arrow ? "py-1.5 pl-5 pr-1.5" : "px-6 py-3.5",
    body,
    className,
  );
  const content = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      {arrow && <ArrowChip className={circle} />}
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}

/** The round arrow chip: on hover the arrow leaves right and a twin slides in from the left. */
export function ArrowChip({ className = "bg-lime text-lime-ink", size = "size-9", up = false }) {
  const Icon = up ? ArrowUpRight : ArrowRight;
  return (
    <span aria-hidden="true" className={cx("relative grid shrink-0 place-items-center overflow-hidden rounded-full", size, className)}>
      <Icon
        size={16}
        strokeWidth={1.8}
        className="transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-[180%]"
      />
      <Icon
        size={16}
        strokeWidth={1.8}
        className="absolute -translate-x-[180%] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0"
      />
    </span>
  );
}

/** Text link with a lime dot and a trailing arrow. */
export function TextLink({ href, children, tone = "default", className = "", external = false }) {
  const Cmp = external ? "a" : Link;
  return (
    <Cmp
      href={href}
      className={cx(
        "group inline-flex items-center gap-2 text-[15.5px]",
        tone === "night" ? "text-white" : "text-ink",
        className,
      )}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-lime ring-1 ring-lime-ink/15 transition-transform duration-300 group-hover:scale-150" />
      <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-current">{children}</span>
      <ArrowRight size={15} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-1" />
    </Cmp>
  );
}

/* ─────────────────────────── small parts ─────────────────────────── */

const CHIP_TONES = {
  outline: "border border-line-strong text-ink-soft",
  soft: "bg-mist text-ink-soft",
  paper: "bg-paper text-ink",
  lime: "bg-lime text-lime-ink",
  eu: "bg-[#0d0d0d] text-lime dark:ring-1 dark:ring-white/15",
  night: "border border-white/15 text-white/70",
  ink: "bg-ink text-paper",
};

export function Chip({ children, tone = "outline", className = "" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[13px] leading-5",
        CHIP_TONES[tone] || CHIP_TONES.outline,
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Status dot used in chips and captions. */
export function Dot({ className = "bg-lime-deep" }) {
  return <span className={cx("inline-block size-2 shrink-0 rounded-full", className)} aria-hidden="true" />;
}

/**
 * A figure with a caption. Numeric values count up on enter; the markup holds
 * the real number, so the figure is right even without motion.
 */
export function Stat({ value, pad = 2, suffix = "", label, tone = "default", className = "" }) {
  const numeric = typeof value === "number";
  const display = numeric ? String(value).padStart(pad, "0") + suffix : value;
  return (
    <div className={className}>
      <div
        className={cx(
          "font-display text-[clamp(2.75rem,5vw,4.25rem)] leading-none tracking-[-0.04em]",
          tone === "night" ? "text-white" : "text-ink",
        )}
        {...(numeric ? { "data-count": value, "data-count-pad": pad, "data-count-suffix": suffix } : {})}
      >
        {display}
      </div>
      <p className={cx("mt-3 max-w-[22ch] text-[14.5px] leading-relaxed", tone === "night" ? "text-white/55" : "text-muted")}>
        {label}
      </p>
    </div>
  );
}

/** Infinite, CSS-driven strip. The second copy is hidden from assistive tech. */
export function Marquee({ items, duration = 40, renderItem, className = "" }) {
  return (
    <div className={cx("marquee fade-x overflow-hidden", className)}>
      <div className="marquee-track flex w-max" style={{ "--marquee-duration": `${duration}s` }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center gap-10 pr-10">
            {items.map((item) => (
              <li key={item} className="shrink-0">
                {renderItem ? renderItem(item) : item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Circular text badge that turns slowly, with the brand mark at its centre. */
export function RotatingBadge({ text, className = "" }) {
  return (
    <div className={cx("relative grid size-[112px] place-items-center rounded-full bg-[#0d0d0d]", className)}>
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <path id="badge-ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text fill="#ffffff" fontSize="9.6" letterSpacing="2.4" style={{ fontFamily: "var(--font-sans)", textTransform: "uppercase" }}>
          <textPath href="#badge-ring">{text}</textPath>
        </text>
      </svg>
      <BrandMark className="size-10" />
      <span className="sr-only">{text}</span>
    </div>
  );
}
