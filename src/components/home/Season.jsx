/* eslint-disable @next/next/no-img-element -- Pre-sized artwork, served as plain files so it is cached at the edge. */
import { WISHES, WISH_LINES } from "@/content/season";
import { Words, cx } from "@/components/site/ui";

/**
 * What the home page's opening puts on for Christmas and the New Year. All of it
 * is always in the page, but not shown until the visitor's date says it is time
 * (lib/season.js, and the styles under "season"). lib/christmas.js makes it move,
 * and is only loaded then.
 */

const SEASONS = Object.entries(WISHES);

/** The snow behind the words and the arrow, or on wide screens the few flakes in front of them. */
export function Snow({ near = false }) {
  return <canvas data-snow={near ? "near" : "far"} width={8} height={8} aria-hidden="true" className={cx("in-season pointer-events-none absolute inset-0 size-full", near && "z-[2] max-lg:hidden")} />;
}

/** The tennis ball as a bauble, on its thread. */
export function Bauble({ front = false }) {
  return (
    <span data-bauble={front ? "front" : "behind"} aria-hidden="true" className="in-season bauble">
      <span className="bauble-thread" />
      <img src="/pictures/bauble.webp" alt="" width={420} height={480} loading="lazy" decoding="sync" className="bauble-ball" />
    </span>
  );
}

/** The wish as a small line, which goes on to other languages. */
export function WishLine({ className }) {
  return (
    <div aria-hidden="true" data-wish-line data-nosnippet="" translate="no" className={cx("in-season wish-line font-display text-lime", className)}>
      <span data-wish-box className="wish-box roll-mask">
        {SEASONS.map(([name, { first }]) => (
          <span key={name} data-for={name}>
            <span data-unit>{first[0]}</span> <span data-unit>{first[1]}</span>
          </span>
        ))}
      </span>
    </div>
  );
}

/** One line of the large wish, rising out of its own mask like the words of a heading. */
function Line({ text, end, delay, className }) {
  return (
    <span className={cx("block", className)} style={{ "--d": delay }}>
      <span className="word-mask">
        <span data-word className="inline-block whitespace-nowrap">
          <span data-unit>{text}</span>
          {end && <span data-dot>{end}</span>}
        </span>
      </span>
    </span>
  );
}

/** The wish in the heading's own place and letters (`large`, `small`), for the first seconds of a visit. */
export function WishFirst({ large, small }) {
  return (
    <div aria-hidden="true" data-wish-first data-nosnippet="" className="wish-first in-words pointer-events-none absolute inset-x-0 top-0 font-display">
      {SEASONS.map(([name, { first }]) => (
        <span key={name} data-for={name} className={large}>
          <Line text={first[0]} delay="0.35s" />
          <Line text={first[1]} end="." delay="0.5s" className="lg:pl-[1.3em]" />
        </span>
      ))}
      <span data-wish-below className={small}>
        {WISH_LINES.map((text, i) => (
          <span key={text} className="block" style={{ "--d": i ? "0.82s" : "0.68s" }}>
            <Words text={text} />
          </span>
        ))}
      </span>
    </div>
  );
}

/** The same wish for those who have the page read to them. */
export function WishSpoken() {
  return SEASONS.map(([name, { spoken }]) => (
    <div key={name} data-for={name} data-nosnippet="" className="sr-only">
      {spoken}
    </div>
  ));
}
