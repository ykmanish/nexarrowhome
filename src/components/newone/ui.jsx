import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Bell,
  Boxes,
  Braces,
  Check,
  Clock,
  Cloud,
  Code2,
  Database,
  FileCheck2,
  GitBranch,
  Hexagon,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  MonitorPlay,
  Plus,
  Rocket,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  Triangle,
  Wallet,
} from "lucide-react";
import { cx } from "@/components/site/ui";

/** Small building blocks shared by the /newone sections. */

const ICONS = {
  arrow: ArrowRight,
  out: ArrowUpRight,
  atom: Atom,
  bell: Bell,
  boxes: Boxes,
  braces: Braces,
  check: Check,
  clock: Clock,
  cloud: Cloud,
  code: Code2,
  data: Database,
  file: FileCheck2,
  branch: GitBranch,
  hexagon: Hexagon,
  layers: Layers,
  lock: Lock,
  mail: Mail,
  chat: MessageSquare,
  demo: MonitorPlay,
  plus: Plus,
  rocket: Rocket,
  shield: ShieldCheck,
  spark: Sparkles,
  terminal: SquareTerminal,
  triangle: Triangle,
  wallet: Wallet,
};

export function Icon({ name, size = 18, strokeWidth = 1.8, className = "" }) {
  const C = ICONS[name] || Sparkles;
  return <C size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

const BUTTONS = {
  lime: "bg-(--n1-lime) text-(--n1-ink) hover:bg-(--n1-lime-2)",
  dark: "bg-(--n1-forest) text-white hover:bg-(--n1-pine)",
  ghost: "text-white ring-1 ring-inset ring-white/35 hover:bg-white/10 hover:ring-white/60",
  soft: "bg-(--n1-sage) text-(--n1-ink) ring-1 ring-inset ring-(--n1-line) hover:bg-[#e8eedf]",
};

const SIZES = {
  sm: "h-9 px-4 text-[13.5px]",
  md: "h-11 px-5 text-[14.5px]",
  lg: "h-[52px] px-7 text-[15.5px]",
};

/**
 * A pill button. External links open in a new tab; on-page anchors and
 * internal pages use next/link.
 */
export function Button({ href, tone = "lime", size = "md", external = false, icon, className = "", children, ...rest }) {
  const cls = cx(
    "group inline-flex shrink-0 items-center justify-center gap-2 rounded-full whitespace-nowrap transition-colors duration-200",
    BUTTONS[tone],
    SIZES[size],
    className,
  );
  const body = (
    <>
      {children}
      {icon && (
        <Icon name={icon} size={size === "lg" ? 18 : 16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </>
  );
  if (external || /^(https?:|mailto:)/.test(href)) {
    const newTab = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {body}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {body}
    </Link>
  );
}

/** The centred heading every light section opens with. */
export function SectionTitle({ eyebrow, title, intro, align = "center", tone = "light", className = "" }) {
  const center = align === "center";
  return (
    <div className={cx(center ? "mx-auto max-w-[760px] text-center" : "max-w-[620px]", className)}>
      {eyebrow && (
        <p
          data-anim="rise"
          className={cx(
            "mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12.5px] tracking-[0.02em]",
            tone === "dark" ? "bg-white/8 text-(--n1-mint) ring-1 ring-white/12" : "bg-(--n1-sage) text-(--n1-pine) ring-1 ring-(--n1-line)",
          )}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {eyebrow}
        </p>
      )}
      <h2
        data-anim="rise"
        className={cx(
          "text-[clamp(2rem,3.7vw,3.25rem)] leading-[1.06] tracking-[-0.035em] text-balance",
          tone === "dark" ? "text-white" : "text-(--n1-ink)",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          data-anim="rise"
          className={cx(
            "mt-4 text-[16px] leading-relaxed text-pretty",
            center && "mx-auto max-w-[560px]",
            tone === "dark" ? "text-white/65" : "text-(--n1-soft)",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/** The Nexarrow badge mark, drawn inline. */
export { BrandMark } from "@/components/site/ui";
