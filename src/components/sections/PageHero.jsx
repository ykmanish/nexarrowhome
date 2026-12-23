import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import { COURT } from "@/lib/brand";
import { breadcrumbs } from "@/lib/schema";
import { paths } from "@/lib/routes";
import { FoldSides, GROUND_TEXT, Ground, Sprite, Words, cx, objectShape } from "@/components/site/ui";

const SIZES = {
  page: "text-[clamp(2.6rem,6.1vw,7.5rem)] leading-[0.98] tracking-[-0.045em]",
  long: "text-[clamp(2.2rem,4.9vw,6rem)] leading-[1] tracking-[-0.042em]",
  // Beside a laptop, which leaves the words less than half the width.
  "page-wide": "text-[clamp(2.6rem,5.6vw,7rem)] leading-[0.98] tracking-[-0.045em]",
  "long-wide": "text-[clamp(2.2rem,4.6vw,5.75rem)] leading-[1] tracking-[-0.042em]",
};

/**
 * Room for the object, by its shape. On large screens it has the right side
 * to itself and the words keep to the left; below that it stands between the
 * breadcrumb and the title. In a `short` opening a phone runs out of the
 * lower edge.
 */
const PLACE = {
  wide: {
    spot: "lg:right-[1.2%] lg:items-center",
    size: "w-[min(93vw,58svh)] lg:w-[min(50.5vw,102svh)]",
    short: "w-[min(93vw,54svh)] lg:w-[min(40vw,64svh)]",
    words: "lg:max-w-[calc(48.4vw-3.5rem)]",
    sizes: "(min-width: 1024px) 51vw, 64vw",
  },
  tall: {
    spot: "lg:right-[9%] lg:items-center lg:pb-7",
    shortSpot: "lg:right-[10%] lg:pt-[76px]",
    size: "w-[min(50vw,22svh)] lg:w-[min(27vw,41svh)]",
    short: "w-[min(44vw,20svh)] lg:w-[min(24vw,42svh)]",
    words: "lg:max-w-[min(11.5em,58vw)]",
    sizes: "(min-width: 1024px) 27vw, 34vw",
  },
  round: {
    spot: "lg:right-[6%] lg:items-center",
    size: "w-[min(70vw,36svh)] lg:w-[min(35vw,62svh)]",
    short: "w-[min(56vw,28svh)] lg:w-[min(26vw,40svh)]",
    words: "lg:max-w-[min(11.5em,56vw)]",
    sizes: "(min-width: 1024px) 35vw, 50vw",
  },
};

/**
 * The opening of every inner page: a painted court from edge to edge, the
 * page's own device floating on it, and the title set large. It folds into
 * a rounded card as it scrolls away.
 *
 * `crumbs` are { label, href? } from the first level down; they are shown and
 * marked up for search. `eyebrow` takes their place on the campaign pages.
 * `short` makes a lower opening, for legal pages.
 */
export default function PageHero({ ground = "blue", sprite, crumbs = [], eyebrow, lead, tail, intro, children, size = "page", short = false }) {
  const dark = GROUND_TEXT[ground] === "text-white";
  const trail = [{ label: "Home", href: paths.home }, ...crumbs];
  const shape = sprite && objectShape(sprite);
  const place = PLACE[shape];

  return (
    <section data-hero={dark ? "dark" : "light"} data-ground={ground} data-leave data-parallax-scope className={cx("relative isolate", GROUND_TEXT[ground])}>
      <meta name="theme-color" content={COURT[ground]} />
      {crumbs.length > 0 && <JsonLd data={breadcrumbs(crumbs)} />}
      <div className="relative isolate overflow-hidden">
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
            <div aria-hidden="true" className={cx("pointer-events-none flex justify-center lg:absolute lg:inset-y-0", (short && place.shortSpot) || place.spot)}>
              <div data-parallax="0.12" className={cx("shrink-0", short ? place.short : place.size)}>
                <div className={sprite === "ball" ? "in-toss" : "in-rise"}>
                  <div data-float>
                    <Sprite name={sprite} eager sizes={place.sizes} className="w-full" />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="relative">
            <h1 className={cx("in-words max-w-[11.5em] font-display", SIZES[shape === "wide" ? `${size}-wide` : size], place?.words)}>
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
              <div className={cx("in-lift mt-6 flex flex-col gap-7 md:mt-8 md:max-w-[44rem]", shape === "wide" ? "lg:max-w-[min(44rem,calc(48.4vw-3.5rem))]" : "lg:max-w-[min(44rem,54vw)]")} style={{ "--d": "0.7s" }}>
                {intro && <p className="max-w-[36rem] text-pretty text-[16.5px] leading-relaxed md:text-[18px]">{intro}</p>}
                {children && <div className="flex flex-wrap items-center gap-2.5">{children}</div>}
              </div>
            )}
          </div>
        </div>
      </div>
      <FoldSides />
    </section>
  );
}
