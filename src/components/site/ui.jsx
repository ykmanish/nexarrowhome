import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND, MARK_ARROW, MARK_BADGE, MARK_VIEWBOX } from "@/lib/brand";

/** Joins class names, skipping falsy entries. */
export function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

/* ─────────────────────────── brand ─────────────────────────── */

/**
 * The Nexarrow mark: an 18-sided badge with the curved arrow, vectorised from
 * the brand artwork. It always keeps the brand's own colours, whatever the
 * site palette around it.
 */
export function BrandMark({ className = "size-9", fill = BRAND.lime, ink = BRAND.ink }) {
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

/** Points of a five-pointed star centred on (x, y). */
function starPoints(x, y, r) {
  const pts = [];
  for (let k = 0; k < 10; k++) {
    const rr = k % 2 === 0 ? r : r * 0.42;
    const a = (k / 10) * Math.PI * 2 - Math.PI / 2;
    pts.push(`${(x + Math.cos(a) * rr).toFixed(2)},${(y + Math.sin(a) * rr).toFixed(2)}`);
  }
  return pts.join(" ");
}

const RING = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
  return starPoints(100 + Math.cos(a) * 72, 100 + Math.sin(a) * 72, 9);
});

/**
 * Twelve outlined stars in a ring: a quiet European motif for backgrounds.
 * Decorative only, always faint or cropped, and never used as a logo.
 */
export function StarRing({ className = "", stroke = "currentColor", strokeWidth = 1.4, fill = "none" }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {RING.map((points, i) => (
        <polygon key={i} points={points} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      ))}
    </svg>
  );
}

/* ─────────────────────────── layout ─────────────────────────── */

/** Full-width bands; cards live inside them, never the band itself. */
const SECTION_TONES = {
  paper: "bg-paper text-ink",
  mist: "bg-mist text-ink",
  night: "bg-night text-white",
  accent: "bg-accent text-accent-ink",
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
 * Section opening: the label with its gold rule, the heading on the left,
 * and the intro and action on the right, set on the heading's baseline.
 */
export function SectionHead({ label, lead, tail, intro, action, tone = "default", as, size, className = "" }) {
  const night = tone === "night";
  return (
    <div className={cx("grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-16", className)}>
      <div>
        {label && (
          <div data-anim="fade">
            <Label tone={tone}>{label}</Label>
          </div>
        )}
        <Heading as={as} lead={lead} tail={tail} tone={tone} size={size} className={label ? "mt-5" : ""} />
      </div>
      {(intro || action) && (
        <div className="flex flex-col gap-6 lg:items-start">
          {intro && (
            <p data-anim="rise" className={cx("max-w-md text-[16.5px] leading-relaxed", night ? "text-white/70" : "text-ink-soft")}>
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

/** Section label: a short gold rule, then the name in small capitals. */
export function Label({ children, tone = "default", className = "" }) {
  const tones = {
    night: "text-white/75",
    accent: "text-accent-ink/80",
    default: "text-accent dark:text-eu",
  };
  return (
    <p
      className={cx(
        "inline-flex w-fit items-center gap-3 text-[12.5px] font-medium uppercase tracking-[0.18em]",
        tones[tone] || tones.default,
        className,
      )}
    >
      <span aria-hidden="true" className="gold-rule shrink-0" />
      {children}
    </p>
  );
}

const HEADING_SIZES = {
  hero: "text-[clamp(2.6rem,5.6vw,5rem)] leading-[1.02] tracking-[-0.03em]",
  page: "text-[clamp(2.4rem,4.8vw,4.25rem)] leading-[1.04] tracking-[-0.028em]",
  section: "text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.025em]",
  sub: "text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.1] tracking-[-0.02em]",
};

/**
 * Two-part display heading: navy, then the second part in EU blue (white
 * at reduced strength on dark bands). Each line is masked and slides up.
 */
export function Heading({ as: Tag = "h2", lead, tail, size = "section", tone = "default", className = "", delay = 0 }) {
  const night = tone === "night";
  const accent = tone === "accent";
  const lines = [lead, tail].filter(Boolean);

  return (
    <Tag
      className={cx(
        "font-display text-balance",
        HEADING_SIZES[size],
        night ? "text-white" : accent ? "text-accent-ink" : "text-ink",
        className,
      )}
    >
      {lines.map((text, i) => {
        const isTail = text === tail && i === lines.length - 1 && lines.length > 1;
        return (
          <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
            <span data-anim="mask" data-anim-delay={delay + i * 0.08} className="block">
              {isTail ? (
                <span className={night ? "text-white/60" : accent ? "text-accent-ink/65" : "text-accent dark:text-eu"}>{text}</span>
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
  // The space sits between the masks, not inside them: trailing whitespace
  // inside an inline-block collapses, which would run the words together.
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className={cx("inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom", className)}>
        <span data-word className="inline-block will-change-transform">
          {w}
        </span>
      </span>
      {i < words.length - 1 ? " " : ""}
    </Fragment>
  ));
}

/** Large statement paragraph: navy, then a softer trailing clause. Words light up as it scrolls. */
export function Statement({ lead, tail, tone = "default", className = "" }) {
  const night = tone === "night";
  return (
    <p
      data-scrub="words"
      className={cx(
        "font-display text-balance text-[clamp(1.5rem,2.8vw,2.4rem)] leading-[1.2] tracking-[-0.022em]",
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

const BUTTON_TONES = {
  ink: "bg-accent text-accent-ink hover:bg-accent-deep",
  eu: "bg-accent text-accent-ink hover:bg-accent-deep",
  accent: "bg-accent text-accent-ink hover:bg-accent-deep",
  gold: "bg-gold text-gold-ink hover:bg-gold-deep",
  outline:
    "border border-line-strong bg-paper text-ink hover:border-accent hover:text-accent dark:hover:border-eu dark:hover:text-eu",
  white: "bg-white text-[#003399] hover:bg-[#e8eefb]",
  ghost: "border border-white/35 text-white hover:border-white hover:bg-white/5",
};

/**
 * The button: squared corners, a clear label and an arrow that nudges right
 * on hover. One shape for every call to action on the site.
 */
export function Button({ href, children, variant = "ink", arrow = true, external = false, className = "", ...rest }) {
  const classes = cx(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-5 py-3 text-[15.5px] font-medium leading-none transition-colors duration-300",
    BUTTON_TONES[variant] || BUTTON_TONES.ink,
    className,
  );
  const content = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          size={16}
          strokeWidth={2}
          className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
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

/** A small square arrow tile that slides its arrow through on hover. */
export function ArrowChip({ className = "bg-accent text-accent-ink", size = "size-9", up = false }) {
  const Icon = up ? ArrowUpRight : ArrowRight;
  return (
    <span aria-hidden="true" className={cx("relative grid shrink-0 place-items-center overflow-hidden rounded-md", size, className)}>
      <Icon
        size={16}
        strokeWidth={1.9}
        className="transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-[180%]"
      />
      <Icon
        size={16}
        strokeWidth={1.9}
        className="absolute -translate-x-[180%] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0"
      />
    </span>
  );
}

/** Text link in EU blue with an underline and a trailing arrow. */
export function TextLink({ href, children, tone = "default", className = "", external = false }) {
  const Cmp = external ? "a" : Link;
  return (
    <Cmp
      href={href}
      className={cx(
        "group inline-flex items-center gap-2 text-[15.5px] font-medium",
        tone === "night" ? "text-white" : "text-accent dark:text-eu",
        className,
      )}
    >
      <span className="border-b border-current/30 pb-0.5 transition-colors group-hover:border-current">{children}</span>
      <ArrowRight size={15} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
    </Cmp>
  );
}

/* ─────────────────────────── small parts ─────────────────────────── */

const CHIP_TONES = {
  outline: "border border-line-strong text-ink-soft",
  soft: "bg-mist text-ink-soft",
  paper: "border border-line bg-paper text-ink",
  accent: "bg-accent-soft text-accent dark:text-eu",
  eu: "bg-accent-soft text-accent dark:text-eu",
  gold: "bg-gold text-gold-ink",
  night: "border border-white/20 text-white/80",
  ink: "bg-ink text-paper",
};

export function Chip({ children, tone = "outline", className = "" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-[4px] px-2.5 py-1 text-[13px] leading-5",
        CHIP_TONES[tone] || CHIP_TONES.outline,
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Status dot used in chips and captions. */
export function Dot({ className = "bg-gold" }) {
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
          "font-display text-[clamp(2.5rem,4.4vw,3.75rem)] leading-none tracking-[-0.035em]",
          tone === "night" ? "text-white" : "text-accent dark:text-eu",
        )}
        {...(numeric ? { "data-count": value, "data-count-pad": pad, "data-count-suffix": suffix } : {})}
      >
        {display}
      </div>
      <p className={cx("mt-3 max-w-[24ch] text-[14.5px] leading-relaxed", tone === "night" ? "text-white/65" : "text-muted")}>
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
