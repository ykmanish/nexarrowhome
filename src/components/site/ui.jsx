import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND, COURT, MARK_ARROW, MARK_BADGE, MARK_VIEWBOX } from "@/lib/brand";

/** Joins class names, skipping falsy entries. */
export function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

/* ─────────────────────────── brand ─────────────────────────── */

/**
 * The Nexarrow mark: an 18-sided badge with the curved arrow, vectorised from
 * the brand artwork. It keeps the brand's own colours, whatever is behind it.
 */
export function BrandMark({ className = "size-9", fill = BRAND.lime, ink = BRAND.ink }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true">
      <polygon className="brand-badge" fill={fill} points={MARK_BADGE} />
      <path fill={ink} d={MARK_ARROW} />
    </svg>
  );
}

/**
 * Mark plus the brand wordmark. The wordmark is the brand artwork used as a
 * mask, so it takes the text colour of whatever it sits in. `onDark` forces
 * white.
 */
export function Logo({ onDark = false, compact = false, className = "" }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", onDark && "text-white", className)}>
      <BrandMark className={cx("shrink-0", compact ? "size-[26px]" : "size-[30px]")} />
      <span className="sr-only">Nexarrow</span>
      <span aria-hidden="true" className="wordmark" />
    </span>
  );
}

/* ─────────────────────────── pictures ───────────────────────────
 * Every <img> here sits in a <picture>. Outside one, React announces an eager
 * image to each page that links to this page, and visitors would download the
 * opening pictures of pages they never visit.
 */

/** A picture set inside a heading. Written as `{name}` in heading copy. */
export function Pic({ name, className = "" }) {
  return (
    <span data-pic aria-hidden="true" className={cx("inline-pic", className)}>
      <picture className="contents">
        <img src={`/pictures/p_${name}.webp`} alt="" width={416} height={208} decoding="async" />
      </picture>
    </span>
  );
}

/** File ending, width and height of each cut of a service picture. */
const ART_SHAPES = {
  square: ["", 1200, 1200],
  card: ["-card", 1200, 900],
};

/**
 * A service picture, filling its (positioned) parent: devices with an example
 * of the work, on the service's own court. Take the `shape` nearest to the
 * frame, so the devices are not cut: "square" also serves upright frames,
 * "card" is 4 to 3.
 */
export function Art({ name, alt = "", shape = "square", sizes = "(min-width: 1024px) 45vw, 100vw", eager = false, className = "" }) {
  const [cut, width, height] = ART_SHAPES[shape];
  return (
    <picture className="contents">
      <img
        src={`/pictures/${name}${cut}.webp`}
        srcSet={`/pictures/${name}${cut}-640.webp 640w, /pictures/${name}${cut}.webp ${width}w`}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cx("absolute inset-0 size-full object-cover", className)}
      />
    </picture>
  );
}

/**
 * A painted court, filling its (positioned) parent. `tall` is the upright crop
 * for portrait cards; "phone" uses that crop on phones only. `veil` paints
 * over the white lines where text sits, in the court's own colour: "bottom",
 * "corner" (lower left, on phones the whole bottom), "top" (upper left) or
 * "upper" (the upper half, for cards with a device below the words). `head`
 * does the same for the menu along the top edge, or with "corner" for a large
 * number in the upper left corner.
 */
export function Ground({ name = "blue", tall = false, eager = false, veil, head = false, className = "", imgClassName = "" }) {
  const wide = `/pictures/ground-${name}-1280.webp 1280w, /pictures/ground-${name}.webp ${name === "blue" ? 2400 : 2000}w`;
  const upright = tall === true;
  return (
    <span aria-hidden="true" className={cx("pointer-events-none absolute inset-0 block overflow-hidden bg-(--court)", className)} style={{ "--court": COURT[name] }}>
      <picture>
        {tall === "phone" && <source media="(max-width: 767px)" srcSet={`/pictures/ground-${name}-tall.webp`} />}
        <img
          src={upright ? `/pictures/ground-${name}-tall.webp` : `/pictures/ground-${name}.webp`}
          srcSet={upright ? undefined : wide}
          sizes={upright ? undefined : "100vw"}
          alt=""
          width={upright ? 860 : 2000}
          height={upright ? 1387 : 1182}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
          className={cx("absolute inset-0 size-full object-cover", imgClassName)}
        />
      </picture>
      {veil && <span className={cx("absolute inset-0", `veil-${veil}`)} />}
      {head && <span className={cx("absolute", head === "corner" ? "veil-number" : "veil-head")} />}
    </span>
  );
}

/** Natural size of each object: laptops are wide, phones are tall. */
const OBJECTS = {
  web: [1600, 1225],
  webapp: [1600, 1211],
  shapes: [1600, 1235],
  code: [1600, 1220],
  saas: [1600, 1176],
  cloud: [1600, 1220],
  doc: [1600, 1186],
  search: [1600, 1163],
  bars: [1600, 1224],
  care: [1600, 1231],
  shop: [1600, 1217],
  spark: [1600, 1231],
  mobile: [1600, 1552],
  globe: [1600, 1129],
  app: [795, 1500],
  phone: [787, 1500],
  pin: [815, 1500],
  mail: [834, 1500],
  lock: [787, 1500],
  clock: [773, 1500],
  key: [805, 1500],
  split: [795, 1500],
  ball: [900, 900],
};

/** "wide" for laptops and groups, "tall" for a single phone, "round" for the ball. */
export function objectShape(name) {
  const [w, h] = OBJECTS[name];
  if (w === h) return "round";
  return w > h ? "wide" : "tall";
}

const SMALL = { wide: 760, tall: 420, round: 480 };

/** A device (or the ball) on a clear ground. Give it a width or a height; the other follows. */
export function Sprite({ name, alt = "", sizes = "(min-width: 1024px) 50vw, 60vw", eager = false, className = "" }) {
  const [width, height] = OBJECTS[name];
  return (
    <picture className="contents">
      <img
        src={`/pictures/s_${name}.webp`}
        srcSet={`/pictures/s_${name}-s.webp ${SMALL[objectShape(name)]}w, /pictures/s_${name}.webp ${width}w`}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cx("h-auto max-w-none", className)}
      />
    </picture>
  );
}

/**
 * The lower part of a card: a device as large as you like, cut off by the
 * card's edge. It takes the room the words leave, so the two never touch,
 * however long the words get. The card is a flex column that hides what runs
 * over; `className` gives this part its least height and reaches through the
 * card's padding, `imgClassName` the device's width.
 */
export function CardDevice({ name, sizes, className = "", imgClassName = "w-[86%]" }) {
  return (
    <span aria-hidden="true" className={cx("pointer-events-none relative block flex-1", className)}>
      <span className={cx("absolute left-1/2 top-0 block -translate-x-1/2", imgClassName)}>
        <Sprite
          name={name}
          sizes={sizes}
          className="w-full transition-transform duration-1000 ease-[var(--ease)] group-hover:-translate-y-2.5 group-hover:scale-[1.025]"
        />
      </span>
    </span>
  );
}

/** The object that goes with each service picture, for pages that open on a court. */
export const ART_SPRITE = {
  web: "web",
  webapp: "webapp",
  mobile: "mobile",
  shop: "shop",
  design: "shapes",
  software: "code",
  saas: "saas",
  ai: "spark",
  cloud: "cloud",
  care: "care",
};

/** Text colour that is readable on each court. Light courts keep ink in both themes. */
export const GROUND_TEXT = {
  blue: "text-white",
  orange: "text-white",
  green: "text-white",
  ink: "text-white",
  sky: "text-[#0b0c10]",
  lime: "text-[#0b0c10]",
  mist: "text-[#0b0c10]",
};

export const isDarkGround = (name) => GROUND_TEXT[name] === "text-white";

/* ─────────────────────────── layout ─────────────────────────── */

const PANELS = {
  card: "bg-paper text-ink",
  night: "bg-night text-white",
  lime: "bg-lime text-[#0b0c10]",
  accent: "bg-accent text-accent-ink",
  sky: "bg-sky-soft text-ink",
  stone: "bg-stone text-ink",
};

/**
 * A full-width band. `plain` sits straight on the page; every other tone is a
 * rounded card that runs from one page edge to the other.
 */
export function Section({ id, tone = "plain", className = "", inner = "", children, ...rest }) {
  if (!PANELS[tone]) {
    return (
      <section id={id} className={cx("gutter scroll-mt-24 py-16 md:py-24 lg:py-28", className)} {...rest}>
        {children}
      </section>
    );
  }
  return (
    <section id={id} className={cx("edge scroll-mt-24 py-1.5 md:py-2.5", className)} {...rest}>
      <div
        className={cx(
          "relative rounded-[1.75rem] px-5 py-12 md:rounded-4xl md:px-8 md:py-16 lg:px-12 lg:py-20",
          PANELS[tone],
          inner,
        )}
      >
        {children}
      </div>
    </section>
  );
}

/* ─────────────────────────── type ─────────────────────────── */

/** Section label: a small dot and the name in capitals. */
export function Label({ as: Tag = "p", children, className = "", dot = "bg-sky" }) {
  return (
    <Tag className={cx("flex w-fit items-center gap-2.5 font-sans text-[12.5px] uppercase leading-none tracking-[0.04em]", className)}>
      <span aria-hidden="true" className={cx("size-1.5 shrink-0 rounded-full", dot)} />
      {children}
    </Tag>
  );
}

const PIC = /^\{(\w+)\}$/;

/**
 * Text split into words, each in its own mask, for the word-by-word rise
 * (`data-anim="words"` on a parent) or the scroll-lit statement
 * (`data-scrub="words"`). A word written as `{web}` becomes an inline picture.
 */
export function Words({ text, className = "" }) {
  const words = String(text).split(/\s+/).filter(Boolean);
  // The space sits between the masks, not inside them: trailing whitespace
  // inside an inline-block collapses, which would run the words together.
  return words.map((w, i) => {
    const pic = w.match(PIC);
    return (
      <Fragment key={i}>
        {pic ? (
          <Pic name={pic[1]} />
        ) : (
          <span className={cx("word-mask", className)}>
            <span data-word className="inline-block" style={{ "--i": i }}>
              {w}
            </span>
          </span>
        )}
        {i < words.length - 1 ? " " : ""}
      </Fragment>
    );
  });
}

const HEADING_SIZES = {
  page: "text-[clamp(2.5rem,6.1vw,7.5rem)] leading-[0.98] tracking-[-0.045em]",
  section: "text-[clamp(2.05rem,4.25vw,5.25rem)] leading-[1.04] tracking-[-0.04em]",
  sub: "text-[clamp(1.6rem,2.5vw,3rem)] leading-[1.08] tracking-[-0.035em]",
  card: "text-[clamp(1.35rem,1.75vw,2.1rem)] leading-[1.12] tracking-[-0.03em]",
};

/**
 * The display heading: one or two lines, each word rising out of its own
 * mask, with small pictures between words that open once the words are in.
 */
export function Heading({ as: Tag = "h2", lead, tail, size = "section", soft = false, className = "", delay = 0 }) {
  return (
    <Tag data-anim="words" data-anim-delay={delay || undefined} className={cx("font-display", HEADING_SIZES[size], className)}>
      <span className="block text-balance">
        <Words text={lead} />
      </span>
      {tail && (
        <>
          {" "}
          <span className={cx("block text-balance", soft && "opacity-55")}>
            <Words text={tail} />
          </span>
        </>
      )}
    </Tag>
  );
}

/**
 * Section opening, as in the reference: label on top, the heading below it,
 * and the short text and action lined up with its last line on the right.
 */
export function SectionHead({ label, lead, tail, intro, action, as, size, soft, dot, className = "" }) {
  return (
    <div className={className}>
      {label && (
        <div data-anim="fade">
          <Label dot={dot}>{label}</Label>
        </div>
      )}
      <div className={cx("grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-16", label && "mt-6 lg:mt-8")}>
        <Heading as={as} lead={lead} tail={tail} size={size} soft={soft} />
        {(intro || action) && (
          <div data-anim="rise" data-anim-delay="0.15" className="flex flex-col items-start gap-6 lg:pb-2">
            {intro && <p className="max-w-[26rem] text-[16.5px] leading-relaxed opacity-70">{intro}</p>}
            {action}
          </div>
        )}
      </div>
    </div>
  );
}

/** Large statement whose words light up one by one as it scrolls through. */
export function Statement({ as: Tag = "p", lead, tail, className = "" }) {
  return (
    <Tag
      data-scrub="words"
      className={cx("font-display text-[clamp(1.75rem,3.9vw,4.75rem)] leading-[1.12] tracking-[-0.04em] text-pretty", className)}
    >
      <Words text={lead} />
      {tail && (
        <>
          {" "}
          <Words text={tail} />
        </>
      )}
    </Tag>
  );
}

/* ─────────────────────────── actions ─────────────────────────── */

/** An arrow that leaves through one side and comes back in from the other. */
export function ArrowSwap({ up = false, size = 17, className = "" }) {
  const Icon = up ? ArrowUpRight : ArrowRight;
  return (
    <span aria-hidden="true" className={cx("arrow-swap", up && "arrow-swap-up", className)} style={{ width: size, height: size }}>
      <Icon size={size} strokeWidth={1.7} />
      <Icon size={size} strokeWidth={1.7} />
    </span>
  );
}

const BUTTON_TONES = {
  ink: "btn-ink",
  accent: "btn-accent",
  white: "btn-white",
  outline: "btn-outline",
  ghost: "btn-ghost",
  // On a light court, which stays light in both themes.
  dark: "btn-dark",
  line: "btn-line",
};
BUTTON_TONES.eu = BUTTON_TONES.ink;
BUTTON_TONES.lime = BUTTON_TONES.accent;
BUTTON_TONES.gold = BUTTON_TONES.accent;

/**
 * The button: a pill with its label on the left and an arrow on the right.
 * On hover a second colour rises through it. One shape for every call to
 * action on the site.
 */
export function Button({ href, children, variant = "ink", arrow = true, external = false, wide = false, className = "", ...rest }) {
  const classes = cx("btn group", BUTTON_TONES[variant] || BUTTON_TONES.ink, wide && "w-full", arrow ? "justify-between" : "justify-center", className);
  const content = (
    <>
      <span className="relative whitespace-nowrap">{children}</span>
      {arrow && <ArrowSwap className="relative" />}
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

/** The large round arrow. A picture of an action: always give it a label. */
export function RoundArrow({ href, label, tone = "accent", up = true, external = false, className = "size-16 lg:size-[5.5rem]", icon = 24, ...rest }) {
  const classes = cx("round-arrow group", `round-${tone}`, className);
  const content = <ArrowSwap up={up} size={icon} />;
  if (!href) {
    return (
      <span aria-hidden="true" className={classes}>
        {content}
      </span>
    );
  }
  if (external) {
    return (
      <a href={href} aria-label={label} data-magnetic className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} aria-label={label} data-magnetic className={classes} {...rest}>
      {content}
    </Link>
  );
}

/** Text link with a line that redraws itself on hover. */
export function TextLink({ href, children, className = "", external = false, arrow = true, ...rest }) {
  const Cmp = external ? "a" : Link;
  return (
    <Cmp href={href} className={cx("group inline-flex w-fit items-center gap-2 text-[15.5px]", className)} {...rest}>
      <span className="link-line">{children}</span>
      {arrow && <ArrowSwap up size={15} />}
    </Cmp>
  );
}

/* ─────────────────────────── small parts ─────────────────────────── */

const CHIP_TONES = {
  paper: "bg-paper text-ink",
  mist: "bg-mist text-ink",
  line: "border border-line-strong text-ink-soft",
  night: "bg-white/10 text-white",
  glass: "bg-white/20 text-white backdrop-blur-md",
  white: "bg-white text-[#0b0c10]",
  accent: "bg-accent text-accent-ink",
  lime: "bg-lime text-[#0b0c10]",
  ink: "bg-ink text-paper",
};
CHIP_TONES.outline = CHIP_TONES.line;
CHIP_TONES.soft = CHIP_TONES.mist;

export function Chip({ children, icon: Icon, tone = "paper", className = "" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] leading-none",
        CHIP_TONES[tone] || CHIP_TONES.paper,
        className,
      )}
    >
      {Icon && <Icon size={14} strokeWidth={1.7} aria-hidden="true" className="shrink-0" />}
      {children}
    </span>
  );
}

/** Infinite, CSS-driven strip. The second copy is hidden from assistive tech. */
export function Marquee({ items, duration = 40, renderItem, className = "", gap = "gap-10 pr-10" }) {
  return (
    <div className={cx("marquee fade-x overflow-hidden", className)}>
      <div className="marquee-track flex w-max" style={{ "--marquee-duration": `${duration}s` }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className={cx("flex shrink-0 items-center", gap)}>
            {items.map((item, i) => (
              <li key={i} className="shrink-0">
                {renderItem ? renderItem(item, i) : item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/**
 * The two sides of the card an opening folds into: the page's own colour with
 * round corners, sliding in over it. Goes last inside the opening, beside the
 * box that cuts its content off, so it can also cover the edge itself.
 */
export function FoldSides() {
  return (
    <>
      <span data-fold aria-hidden="true" className="fold fold-left" />
      <span data-fold aria-hidden="true" className="fold fold-right" />
    </>
  );
}

/** "nexarrow" across the whole width of its container, letter by letter. */
export function GiantWordmark({ className = "" }) {
  return (
    <span aria-hidden="true" className={cx("giant-box", className)}>
      <span className="giant font-display">
        {"nexarrow".split("").map((letter, i) => (
          <span key={i} className="giant-mask">
            <span data-letter className="inline-block">
              {letter}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
