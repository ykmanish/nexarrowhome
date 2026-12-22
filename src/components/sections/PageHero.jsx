import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { paths } from "@/lib/routes";
import { GROUND_TEXT, Ground, Sprite, Words, cx } from "@/components/site/ui";

const SIZES = {
  page: "text-[clamp(2.6rem,6.1vw,7.5rem)] leading-[0.98] tracking-[-0.045em]",
  long: "text-[clamp(2.2rem,4.9vw,6rem)] leading-[1] tracking-[-0.042em]",
};

/**
 * The opening of every inner page: a painted court from edge to edge, the
 * page's own 3D object floating on it, and the title set large. It folds into
 * a rounded card as it scrolls away.
 *
 * `crumbs` are { label, href? } from the first level down; they are shown and
 * marked up for search. `eyebrow` takes their place on the campaign pages.
 * `short` makes a lower opening, for legal pages.
 */
export default function PageHero({ ground = "blue", sprite, crumbs = [], eyebrow, lead, tail, intro, children, size = "page", short = false }) {
  const dark = GROUND_TEXT[ground] === "text-white";
  const trail = [{ label: "Home", href: paths.home }, ...crumbs];

  return (
    <section data-hero={dark ? "dark" : "light"} data-ground={ground} data-leave data-parallax-scope className={cx("relative isolate overflow-hidden", GROUND_TEXT[ground])}>
      {crumbs.length > 0 && <JsonLd data={breadcrumbs(crumbs)} />}
      <Ground name={ground} tall="phone" eager head veil="corner" className="in-ground -z-10" imgClassName="md:origin-top-right md:scale-[1.18]" />

      <div
        className={cx(
          "gutter relative flex flex-col justify-between gap-10 pb-7 pt-[78px] md:pb-10",
          short ? "min-h-[max(440px,56svh)]" : "min-h-[max(640px,92svh)] md:min-h-[max(600px,92svh)]",
        )}
      >
        {eyebrow ? (
          <p className="in-lift relative z-10 text-[12.5px] uppercase leading-relaxed tracking-[0.03em]">{eyebrow}</p>
        ) : (
          <nav aria-label="Breadcrumb" className="in-lift relative z-10 text-[12.5px] uppercase leading-relaxed tracking-[0.03em]">
            <ol className="flex flex-wrap items-center gap-x-2.5">
              {trail.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2.5">
                  {i > 0 && (
                    <span aria-hidden="true" className="opacity-60">
                      /
                    </span>
                  )}
                  {c.href ? (
                    <Link href={c.href} className="foot-link">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {sprite && (
          <div
            data-parallax="0.16"
            aria-hidden="true"
            className={cx(
              "pointer-events-none mx-auto w-[min(72vw,38svh)] md:absolute md:right-[3.5%] md:mx-0",
              short ? "md:top-[14%] md:w-[min(27vw,44svh)]" : "md:top-[11%] md:w-[min(41vw,74svh)]",
            )}
          >
            <div className="in-toss">
              <div data-float>
                <Sprite name={sprite} eager className="aspect-square w-full" />
              </div>
            </div>
          </div>
        )}

        <div className="relative">
          <h1 className={cx("in-words max-w-[11.5em] font-display", SIZES[size] || SIZES.page)}>
            <span className="block text-balance">
              <Words text={lead} />
            </span>
            {tail && (
              <>
                {" "}
                <span className="block text-balance" style={{ "--d": "0.32s" }}>
                  <Words text={tail} />
                </span>
              </>
            )}
          </h1>
          {(intro || children) && (
            <div className="in-lift mt-6 flex flex-col gap-7 md:mt-8 md:max-w-[44rem]" style={{ "--d": "0.7s" }}>
              {intro && <p className="max-w-[36rem] text-pretty text-[16.5px] leading-relaxed md:text-[18px]">{intro}</p>}
              {children && <div className="flex flex-wrap items-center gap-2.5">{children}</div>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
