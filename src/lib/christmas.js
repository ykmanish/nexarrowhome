import { WISHES } from "@/content/season";
import { pose, project } from "@/lib/arrow3d";
import { gsap } from "@/lib/motion";
import { WISH_SEEN } from "@/lib/season";
import { createSnow } from "@/lib/snow";

/** Seconds the wish stands in the large letters, and each language in the line. */
const FIRST = 3;
const HOLD = 2.4;

/** From here on the styles change the wish for the heading by themselves, and are done with it by then. */
const TOO_LATE = 4.4;
const ALL_DONE = 7.2;

/**
 * Where the bauble's thread is tied: under the left wing of the arrow, in the
 * arrow's own measure. The lengths are shares of the arrow's width: the thread,
 * and from its end to the middle of the ball. globals.css has the same places,
 * for the bauble at rest.
 */
const KNOT = [-0.68, 0.445, 0.1];
const THREAD = 0.08;
const RING = 0.1098;

/** How much of the arrow's movement the ball feels. With all of it, a fast scroll would whip it about. */
const FELT = 0.25;

/* ───────────────────────── snow ───────────────────────── */

/** Two layers of it, one behind the words and the arrow, a few flakes in front. */
function letItSnow(stage) {
  const layers = [...stage.querySelectorAll("[data-snow]")]
    .filter((canvas) => canvas.clientWidth)
    .map((canvas) => createSnow(canvas, canvas.dataset.snow === "near" ? { range: [1.1, 3], share: 12, most: 20, sharp: 1 } : { range: [0, 1], share: 190, most: 360, sharp: 2 }))
    .filter(Boolean);
  if (!layers.length) return () => {};

  const words = stage.querySelector("[data-words]");
  const heading = [...words.querySelectorAll("h1 .word-mask")];
  const hand = { x: 0, y: 0, near: 0 };
  const sky = { time: Math.random() * 600, wind: 0, fallen: 0 };
  let box = [0, 0, 0, 0];
  let inView = true;
  // Both are kept, because asking for them in every frame has the page laid out once more each time.
  let climb = 0;
  let half = 1;

  const fit = () => {
    layers.forEach((layer) => layer.fit());
    half = window.innerHeight / 2;
    const s = stage.getBoundingClientRect();
    const w = words.getBoundingClientRect();
    const right = Math.max(...heading.map((el) => el.getBoundingClientRect().right));
    box = [(w.left + right) / 2 - s.left, words.offsetTop + w.height / 2, (right - w.left) / 2, w.height / 2];
  };
  const tick = (_, delta) => {
    if (!inView) return;
    const dt = Math.min(delta, 50) / 1000;
    sky.time += dt;
    sky.wind += (9 + 10 * Math.sin(sky.time * 0.17) + 6 * Math.sin(sky.time * 0.41 + 2)) * dt;
    // The words leave as the page scrolls, and with them the calm around them.
    const gone = Math.min(1, climb / half);
    const calm = [box[0], box[1], box[2] - gone * (box[2] + 120), box[3] - gone * (box[3] + 120)];
    layers.forEach((layer) => layer.draw({ ...sky, climb, hand, words: calm }));
  };

  const scrolled = () => {
    climb = Math.max(0, window.scrollY);
  };

  const size = new ResizeObserver(fit);
  const seen = new IntersectionObserver((entries) => (inView = entries.at(-1).isIntersecting));
  size.observe(stage);
  seen.observe(stage);
  window.addEventListener("scroll", scrolled, { passive: true });
  scrolled();
  fit();
  gsap.to(sky, { fallen: 1, duration: 6, ease: "sine.inOut" });
  gsap.ticker.add(tick);

  const [x, y] = ["x", "y"].map((axis) => gsap.quickTo(hand, axis, { duration: 0.5, ease: "power2" }));
  const near = gsap.quickTo(hand, "near", { duration: 0.8, ease: "power2" });
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const s = stage.getBoundingClientRect();
    const [px, py] = [e.clientX - s.left, e.clientY - s.top];
    // It appears where the pointer comes in, instead of rushing there.
    if (hand.near < 0.02) {
      x(px, px);
      y(py, py);
    }
    x(px);
    y(py);
    near(1);
  };
  const leave = () => near(0);
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerleave", leave);

  return () => {
    gsap.ticker.remove(tick);
    size.disconnect();
    seen.disconnect();
    window.removeEventListener("scroll", scrolled);
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerleave", leave);
    layers.forEach((layer) => layer.free());
  };
}

/* ───────────────────────── the bauble ───────────────────────── */

/**
 * A ball on a thread under the arrow's wing. It really hangs there: the knot goes
 * wherever the arrow takes it, and the ball follows by its own weight. The page
 * has two of them, one behind the arrow and one in front, and shows the one that
 * is on the knot's side.
 */
function hangBauble(stage, arrow, at, ctx) {
  const square = arrow.querySelector("[data-hover]");
  const lean = arrow.querySelector("[data-lean]");
  const [behind, front] = ["behind", "front"].map((side) => square.querySelector(`[data-bauble="${side}"]`));
  const get = (el, name) => Number(gsap.getProperty(el, name)) || 0;
  const rest = project(pose(0), KNOT);

  // It starts out small and out of sight behind the wing.
  const cord = { length: -0.07, size: 0.35 };
  let width = square.clientWidth;
  let knot = null;
  let ball = null;
  let shown = null;
  let inView = true;

  /** The knot in the arrow's square (`x`, `y`), and the way it travels on the page (`px`, `py`), as far as the ball feels it. */
  const find = () => {
    const p = project(at.drawn === undefined ? pose(0) : pose(at.drawn, at.x, at.y), KNOT);
    const x = ((1 + p.x) * width) / 2;
    const y = ((1 - p.y) * width) / 2;
    return { x, y, near: p.near, px: FELT * (x + get(arrow, "x") + get(lean, "x")), py: FELT * (y + get(arrow, "y") + get(lean, "y") + get(square, "y")) };
  };

  /** One step of a pendulum with a beat of two seconds, in parts too short to see. */
  const swing = (now, length, time, seconds) => {
    const parts = Math.ceil(seconds * 240);
    const h = seconds / parts;
    const [kvx, kvy] = [(now.px - knot.px) / seconds, (now.py - knot.py) / seconds];
    const pull = 9.9 * (THREAD + RING) * width;
    const breeze = 0.034 * pull * Math.sin(time * 0.9) + 0.022 * pull * Math.sin(time * 1.7 + 1);
    for (let i = 1; i <= parts; i += 1) {
      const kx = knot.px + ((now.px - knot.px) * i) / parts;
      const ky = knot.py + ((now.py - knot.py) * i) / parts;
      const x = ball.x + (ball.vx + breeze * h) * h - kx;
      const y = ball.y + (ball.vy + pull * h) * h - ky;
      // However hard the page is scrolled, it never swings over the arrow.
      const angle = gsap.utils.clamp(-1.05, 1.05, Math.atan2(x, y));
      const nx = kx + Math.sin(angle) * length;
      const ny = ky + Math.cos(angle) * length;
      // How fast it swings, apart from what it travels along with the knot. The air
      // holds a fast swing back much more than a slow one.
      const [vx, vy] = [(nx - ball.x) / h - kvx, (ny - ball.y) / h - kvy];
      const slow = Math.exp(-(0.45 + (0.4 * Math.hypot(vx, vy)) / length) * h);
      ball = { x: nx, y: ny, vx: kvx + vx * slow, vy: kvy + vy * slow };
    }
  };

  /** Lets it down on its thread. */
  const lower = () => {
    const [thread, picture] = shown.children;
    thread.style.transform = `scaleY(${Math.max(0, cord.length / THREAD).toFixed(4)})`;
    picture.style.transform = `translateY(${((cord.length - THREAD) * width).toFixed(2)}px) scale(${cord.size.toFixed(4)})`;
  };

  const tick = (time, delta) => {
    if (!inView || !shown) return;
    const now = find();
    const length = Math.max(0.03, cord.length + RING * cord.size) * width;
    // After a pause it hangs still.
    if (!ball || delta > 400) ball = { x: now.px, y: now.py + length, vx: 0, vy: 0 };
    else if (delta > 0) swing(now, length, time, Math.min(delta, 60) / 1000);
    knot = now;

    // It changes sides where it hangs clear of the arrow, left and right of it.
    const side = now.near > 1 ? front : behind;
    if (side !== shown) {
      side.style.visibility = "visible";
      shown.style.visibility = "hidden";
      shown = side;
      lower();
    }
    const angle = Math.atan2(now.px - ball.x, ball.y - now.py) - (get(square, "rotation") * Math.PI) / 180;
    const [x, y] = [now.x - ((1 + rest.x) * width) / 2, now.y - ((1 - rest.y) * width) / 2];
    shown.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${angle.toFixed(5)}rad) scale(${(now.near / rest.near).toFixed(4)})`;
  };

  /** The pointer gives it a push as it passes. */
  const push = (e) => {
    if (!ball || e.pointerType !== "mouse") return;
    const box = square.getBoundingClientRect();
    const x = box.left + knot.x + ball.x - knot.px - e.clientX;
    const y = box.top + knot.y + ball.y - knot.py - e.clientY;
    if (Math.hypot(x, y) < width * 0.1) ball.vx += gsap.utils.clamp(-60, 60, e.movementX) * 1.6;
  };

  const size = new ResizeObserver(() => {
    if (width === square.clientWidth) return;
    width = square.clientWidth;
    ball = null;
    if (shown) lower();
  });
  const seen = new IntersectionObserver((entries) => (inView = entries.at(-1).isIntersecting));
  size.observe(square);
  seen.observe(stage);
  stage.addEventListener("pointermove", push);
  gsap.ticker.add(tick);

  let stopped = false;
  const start = () => {
    if (stopped) return;
    shown = behind;
    lower();
    shown.style.visibility = "visible";
    ctx.add(() => {
      gsap.to(cord, { length: THREAD, duration: 2.2, ease: "back.out(1.3)", onUpdate: lower });
      gsap.to(cord, { size: 1, duration: 1.3, ease: "power2.out" });
    });
  };
  Promise.all([behind, front].map((el) => el.querySelector("img").decode())).then(start, () => {});

  return () => {
    stopped = true;
    gsap.ticker.remove(tick);
    size.disconnect();
    seen.disconnect();
    stage.removeEventListener("pointermove", push);
    for (const el of [behind, front, ...behind.children, ...front.children]) el.removeAttribute("style");
  };
}

/* ───────────────────────── the wish ───────────────────────── */

const PLAIN = /^[\x20-\x7e]+$/;

/** Rolls the line through the languages of Europe, for as long as the opening is there. */
function rollWishes(line, name, ctx) {
  const box = line.querySelector("[data-wish-box]");
  const wishes = [["en", WISHES[name].first.join(" ")], ...WISHES[name].others];
  const written = box.querySelector(`[data-for="${name}"]`);
  const own = [document.createElement("span"), document.createElement("span")];
  let now = written;
  let turns = 0;
  gsap.set(own, { yPercent: 115 });
  box.append(...own);

  const turn = () => {
    // Out of sight it can wait.
    if (window.scrollY > window.innerHeight * 0.4) return wait(1);
    turns += 1;
    const [lang, text] = wishes[turns % wishes.length];
    const next = own[turns % 2];
    next.lang = lang;
    next.textContent = text;
    next.className = PLAIN.test(text) ? "" : "wish-plain";
    gsap
      .timeline()
      .to(now, { yPercent: -115, duration: 1, ease: "power3.inOut" })
      .fromTo(next, { yPercent: 115 }, { yPercent: 0, duration: 1, ease: "power3.inOut" }, 0);
    now = next;
    return wait(HOLD + 1);
  };
  const wait = (seconds) => gsap.delayedCall(seconds, () => ctx.add(turn));
  wait(HOLD);

  return () => own.forEach((el) => el.remove());
}

/**
 * Takes the two large words of the wish from the heading's place up into the line
 * above it, where they stay. The heading rises meanwhile, which the styles see to.
 */
function sendUp(stage, line, name, done) {
  const large = stage.querySelector(`[data-wish-first] [data-for="${name}"]`);
  const small = line.querySelectorAll(`[data-for="${name}"] [data-unit]`);
  const { color } = getComputedStyle(line);
  document.documentElement.dataset.wish = "flying";

  const flights = [...large.querySelectorAll("[data-unit]")].map((unit, i) => {
    const word = unit.closest("[data-word]");
    const [w, from, to] = [word, unit, small[i]].map((el) => el.getBoundingClientRect());
    const scale = to.height / from.height;
    return { word, scale, x: to.left - w.left - (from.left - w.left) * scale, y: to.top - w.top - (from.top - w.top) * scale };
  });
  const words = flights.map(({ word }) => word);
  // The window each word rose through would cut it off on its way.
  words.forEach((word) => (word.parentElement.style.clipPath = "none"));

  const tl = gsap.timeline();
  tl.to(large.querySelector("[data-dot]"), { opacity: 0, duration: 0.3, ease: "none" }, 0);
  flights.forEach(({ word, x, y, scale }, i) => {
    tl.to(word, { x, y, scale, color, transformOrigin: "0 0", force3D: true, duration: 1.5, ease: "power3.inOut" }, i * 0.07);
  });
  // As they settle, the line's own words take over. The two fades overlap, so that
  // the letters grow neither thin nor heavy in between.
  tl.set(line, { visibility: "visible", opacity: 0 }, 1.32)
    .to(line, { opacity: 1, duration: 0.25, ease: "none" }, 1.32)
    .to(words, { opacity: 0, duration: 0.25, ease: "none" }, 1.42)
    // Until the last word of the heading has arrived.
    .call(done, null, 2.7);
}

function wishWell(stage, ctx) {
  const root = document.documentElement;
  const name = root.dataset.season;
  const line = [...stage.querySelectorAll("[data-wish-line]")].find((el) => el.clientWidth);
  const later = (seconds, fn) => gsap.delayedCall(seconds, () => ctx.add(fn));
  let stopRolling = () => {};
  const roll = () => {
    stopRolling = rollWishes(line, name, ctx);
  };
  let rough = 0;
  const watch = (time, delta) => {
    if (delta > 40) rough = time;
  };

  if (root.dataset.wish === "first") {
    sessionStorage.setItem(WISH_SEEN, "1");
    gsap.ticker.add(watch);
    // The wish came with the first paint: its entrance knows when that was.
    const clock = document.timeline;
    const began = stage.querySelector(`[data-wish-first] [data-for="${name}"] [data-word]`).getAnimations()[0]?.startTime ?? clock.currentTime;
    const finish = () => {
      root.dataset.wish = "done";
      gsap.set(line, { clearProps: "visibility,opacity" });
      roll();
    };
    const next = () => {
      const since = (clock.currentTime - began) / 1000;
      if (since < FIRST - 0.02) return later(FIRST - since, next);
      // A slow phone may still be busy setting up the page. The flight waits for a quiet moment.
      if (since < TOO_LATE - 0.2 && gsap.ticker.time - rough < 0.25) return later(0.05, next);
      gsap.ticker.remove(watch);
      if (since < TOO_LATE) return sendUp(stage, line, name, finish);
      return later(Math.max(0, ALL_DONE - since), finish);
    };
    next();
  } else {
    later(1.5, roll);
  }

  return () => {
    stopRolling();
    gsap.ticker.remove(watch);
    stage.querySelectorAll("[data-wish-first] .word-mask").forEach((el) => el.removeAttribute("style"));
    delete root.dataset.wish;
  };
}

/* ───────────────────────── all together ───────────────────────── */

/**
 * Dresses the home page's opening for the season: falling snow, some of which
 * settles on the arrow, a bauble under its wing, and a wish. `at` is the arrow's
 * pose, which the scroll sets; its `snow` is how much of it lies there. Returns how
 * to undo it all.
 */
export function celebrate(stage, arrow, at) {
  const stops = [];
  const ctx = gsap.context(() => {}, stage);
  const wait = (seconds, fn) => gsap.delayedCall(seconds, () => ctx.add(fn));
  // The still picture of the arrow has no snow on it, so none settles before the live one is there.
  const settle = () => (at.drawn === undefined ? wait(0.2, settle) : gsap.to(at, { snow: 1, duration: 16, ease: "sine.out" }));
  // And that one does not come in while the words are flying, unless the page is scrolled and needs it.
  at.hold = () => document.documentElement.dataset.wish === "flying" && window.scrollY < 40;
  ctx.add(() => {
    stops.push(letItSnow(stage), hangBauble(stage, arrow, at, ctx), wishWell(stage, ctx));
    wait(2, settle);
  });
  return () => {
    stops.forEach((stop) => stop());
    ctx.revert();
  };
}
