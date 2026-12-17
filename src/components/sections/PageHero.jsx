import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import { Heading, Label, cx } from "@/components/site/ui";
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
    <section className="gutter relative overflow-hidden border-b border-line pb-14 pt-10 lg:pb-20 lg:pt-14">
      {/* A soft lime glow in the corner, the brand's one splash of colour. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-lime/40 blur-[120px] dark:bg-lime/10"
      />

      {crumbs.length > 0 && <JsonLd data={breadcrumbs(crumbs)} />}
      {crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" data-anim="fade" className="relative">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-ink">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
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
          <div data-anim="rise" data-anim-delay="0.3" className="rounded-[24px] bg-lime p-7 text-lime-ink">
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
      <p className="mt-2 max-w-[20ch] text-[15px] leading-snug opacity-75">{caption}</p>
    </div>
  );
}
