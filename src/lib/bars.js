import { COURT } from "./brand";

/**
 * The browser's own bars in the colours of the page.
 *
 * A phone frames every page with bars of its own: status and address bar
 * above, a strip or a toolbar below. Chrome and Samsung Internet colour the
 * upper ones by the theme-color tag; the strip below, and every bar of newer
 * iPhones, go by the background of <body> and of the header fixed to the upper
 * edge. Tag, <body> and header are kept on one colour here:
 *
 *   over an opening    the paint of its court
 *   further down       the ground of the page, light or dark
 *   under the menu     the black of the menu
 *
 * Small screens keep the header in the opening's colours for just as long
 * (data-over), so browser, header and page change together. Wide screens have
 * no bars around the page, and their header turns to glass at once.
 *
 * What a page arrives with, before any script has run, is the tag its opening
 * brings along and the colours in globals.css.
 */

/** From this width on the header shows the whole menu (`lg` in the styles). */
const WIDE = "(min-width: 64rem)";
const MENU = "#0b0c10";

/** An opening counts as gone when no more than half the header's height is left of it. */
const LEFT_OVER = 34;

let tag = null;
let wide = null;
let covered = false;
let last = "";
let wait = 0;
let frame = 0;

/**
 * Whether the page runs under the header, which then needs a ground of its
 * own. The home page's opening stays put while it plays: there that is only
 * once it leaves.
 */
export function pageRunsUnder() {
  const held = document.querySelector("[data-held]");
  return held ? held.getBoundingClientRect().bottom < window.innerHeight - 24 : window.scrollY > 24;
}

/** Brings the bars in line with what is on screen. Cheap enough for every scroll event. */
export function repaintBars() {
  const root = document.documentElement;
  const head = document.querySelector(".site-head");
  if (!tag || !head) return;

  const opening = document.querySelector("[data-hero]");
  const there = Boolean(opening) && opening.getBoundingClientRect().bottom > LEFT_OVER;
  const over = there && (!wide.matches || !pageRunsUnder());
  const own = over && !wide.matches;
  if (head.hasAttribute("data-over") !== own) head.toggleAttribute("data-over", own);

  // An opening that changes its court on the way says so in data-now.
  const ground = over ? (opening.dataset.now ?? opening.dataset.ground) : root.classList.contains("dark") ? "dark" : "light";
  const now = `${ground} ${covered}`;
  if (now === last) return;
  last = now;

  const page = over ? COURT[ground] : getComputedStyle(root).getPropertyValue("--mist").trim();
  const bars = covered ? MENU : page;
  // Written straight onto the elements: a variable would have the browser go
  // through the styles of everything inside them. And one at a time, so that no
  // single frame in the middle of a scroll has to redraw all of it.
  const steps = [
    () => (tag.content = bars),
    // The header lies under the menu and stays with the page.
    () => (head.style.backgroundColor = page),
    () => (document.body.style.backgroundColor = bars),
  ];
  const next = () => {
    steps.shift()();
    if (steps.length) frame = window.requestAnimationFrame(next);
  };
  window.cancelAnimationFrame(frame);
  next();
}

/** Starts following the page; returns how to stop. */
export function followBars() {
  wide = window.matchMedia(WIDE);
  // A tag of our own in front of the page's: browsers go by the first they
  // find, and React may add and remove its own as it likes.
  tag = document.createElement("meta");
  tag.name = "theme-color";
  last = "";
  repaintBars();
  if (tag.content) document.head.prepend(tag);

  window.addEventListener("scroll", repaintBars, { passive: true });
  window.addEventListener("resize", repaintBars);
  return () => {
    window.removeEventListener("scroll", repaintBars);
    window.removeEventListener("resize", repaintBars);
    window.clearTimeout(wait);
    window.cancelAnimationFrame(frame);
    document.body.style.backgroundColor = "";
    tag.remove();
    tag = null;
    covered = false;
  };
}

/** The phone menu lies over the page. As it closes, the upper edge is the last to be free. */
export function coverBars(open) {
  const turn = () => {
    covered = open;
    repaintBars();
  };
  window.clearTimeout(wait);
  if (open) turn();
  else wait = window.setTimeout(turn, 320);
}
