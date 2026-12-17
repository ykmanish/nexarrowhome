import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import { Heading, Label, StarRing, cx } from "@/components/site/ui";
import { breadcrumbs } from "@/lib/schema";

/**
 * Opening band for every inner page, full width: a small breadcrumb, the
 * label in small capitals, a large left-aligned headline, then the intro and
 * actions. `aside` (a figure or fact, optional) sits in a soft card on the
 * right, and `meta` chips run along the bottom. The breadcrumb is also given
 * to search engines; a crumb's `name` (when set) replaces its short on-page
 * label there.
 */
export default function PageHero({ crumbs = [], label, lead, tail, intro, actions, aside, meta, size = "page", children }) {
  return (
    <section className="gutter relative overflow-hidden border-b border-line bg-mist pb-14 pt-10 lg:pb-20 lg:pt-12">
      {/* A faint engineering grid, fading out, and a cropped ring of stars. */}
      <span
        aria-hidden="true"
        className="grid-paper pointer-events-none absolute inset-0 [mask-image:linear-gradient(100deg,transparent_25%,#000_70%)]"
      />
      <StarRing className="pointer-events-none absolute -right-24 top-1/2 hidden size-[520px] -translate-y-1/2 text-accent/[.09] lg:block dark:text-eu/10" strokeWidth={0.9} />

      {crumbs.length > 0 && <JsonLd data={breadcrumbs(crumbs)} />}
      {crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" data-anim="fade" className="relative">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-accent">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-accent">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink-soft">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className={cx("relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end", crumbs.length ? "mt-12 lg:mt-16" : "mt-4")}>
        <div>
          {label && (
            <div data-anim="fade">
              <Label>{label}</Label>
            </div>
          )}
          <Heading as="h1" lead={lead} tail={tail} size={size} className="mt-5 max-w-[20ch]" />
          {intro && (
            <p data-anim="rise" data-anim-delay="0.15" className="mt-7 max-w-2xl text-[18px] leading-relaxed text-ink-soft">
              {intro}
            </p>
          )}
          {actions && (
            <div data-anim="rise" data-anim-delay="0.22" className="mt-8 flex flex-wrap items-center gap-3">
              {actions}
            </div>
          )}
        </div>

        {aside && (
          <div data-anim="rise" data-anim-delay="0.3" className="relative overflow-hidden rounded-lg bg-accent p-7 text-white dark:bg-night-2">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gold" />
            {aside}
          </div>
        )}
      </div>

      {meta && (
        <div data-anim="fade" data-anim-delay="0.3" className="relative mt-10 flex flex-wrap items-center gap-2">
          {meta}
        </div>
      )}
      {children}
    </section>
  );
}

/** A figure for a page hero's aside: a large number over a short caption. */
export function HeroFigure({ value, caption }) {
  return (
    <div>
      <p className="font-display text-[60px] leading-none tracking-[-0.04em]">{value}</p>
      <p className="mt-3 max-w-[22ch] text-[15px] leading-snug text-white/80">{caption}</p>
    </div>
  );
}
