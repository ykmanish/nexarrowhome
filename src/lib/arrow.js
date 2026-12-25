import { gsap } from "@/lib/motion";

/** Milliseconds a late start takes to catch up with where the scroll already is. */
const CATCH_UP = 900;

/**
 * Swaps the still picture of the arrow for the live one as soon as the page has
 * settled, and keeps it at the pose in `at`: `turn` in full circles, `x` and `y`
 * the lean towards the pointer, from -1 to 1. It draws only when that changes.
 * Where the live arrow cannot run, the picture simply stays.
 *
 * In the season `at` also has `snow`, how much of it lies on the arrow, from 0 to
 * 1, and the styles make the canvas a little larger than the picture, to have room
 * for it. `at.drawn` tells in return which turn is on screen. While `at.hold` says
 * so, the still picture stays: the first live drawing stops the page for a moment.
 */
export function createArrow(canvas, still, at) {
  let view = null;
  let pose = null;
  let stopped = false;
  let timer = 0;
  let since = 0;
  let last = "";
  let lies = 0;
  let room = 1;
  let rested = true;
  let detail = 1;
  let busy = 0;
  let inView = true;

  const show = (live) => {
    canvas.style.opacity = live ? 1 : 0;
    still.style.opacity = live ? 0 : 1;
  };

  /** Matches the canvas to its size on the page. That empties it, so a drawing has to follow at once. */
  const fit = () => {
    room = canvas.getBoundingClientRect().width / still.getBoundingClientRect().width || 1;
    const side = Math.max(64, Math.round(Math.min(1300 * room, canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2) * detail)));
    if (canvas.width === side) return;
    canvas.width = side;
    canvas.height = side;
    last = "";
  };

  const frame = (time, delta) => {
    if (!view || !inView) return;
    const k = Math.min(1, (performance.now() - since) / CATCH_UP);
    const whole = Math.round(at.turn);
    const turn = k < 1 ? whole + (at.turn - whole) * k * k * (3 - 2 * k) : at.turn;
    const key = `${turn.toFixed(5)} ${at.x.toFixed(4)} ${at.y.toFixed(4)}`;
    // Snow grows so slowly that these steps cannot be seen.
    const snow = Math.round((at.snow ?? 0) * 200) / 200;
    if (key === last && snow === lies) {
      if (snow > 0 && snow < 1) return;
      // Standing still: draw it once more, finer.
      if (!rested) view.draw(pose(turn, at.x, at.y), 2, snow, room);
      rested = true;
      busy = 0;
      return;
    }
    // A device that cannot keep up gets fewer pixels, not fewer frames.
    if (key !== last) busy = delta > 24 ? busy + 1 : Math.max(0, busy - 0.5);
    if (busy > 10 && detail > 0.5) {
      detail *= 0.75;
      busy = 0;
      fit();
    }
    last = key;
    lies = snow;
    at.drawn = turn;
    view.draw(pose(turn, at.x, at.y), rested && !snow ? 2 : 1, snow, room);
    rested = false;
  };

  /** Some browsers drop the drawing of a tab that was in the background. */
  const again = () => {
    last = "";
  };

  const lost = () => {
    view = null;
    at.drawn = undefined;
    show(false);
  };

  const load = async () => {
    try {
      const [{ createRenderer, pose: toMatrix }, field] = await Promise.all([
        import("@/lib/arrow3d"),
        fetch("/pictures/arrow.bin").then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status)))),
      ]);
      if (stopped) return;
      const renderer = createRenderer(canvas, field, "snow" in at);
      if (!renderer) return;
      while (at.hold?.() || !renderer.ready()) {
        await new Promise((next) => setTimeout(next, 40));
        if (stopped) return;
      }
      view = renderer;
      pose = toMatrix;
      since = performance.now();
      fit();
      frame(0, 0);
      show(true);
    } catch {
      // The still picture stays.
    }
  };

  const start = () => {
    timer = window.setTimeout(load, 200);
  };
  const seen = new IntersectionObserver((entries) => {
    inView = entries.at(-1).isIntersecting;
  });
  const resized = new ResizeObserver(() => {
    if (!view) return;
    fit();
    frame(0, 0);
  });

  seen.observe(canvas);
  resized.observe(canvas);
  canvas.addEventListener("webglcontextlost", lost);
  document.addEventListener("visibilitychange", again);
  gsap.ticker.add(frame);
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });

  return function stop() {
    stopped = true;
    window.clearTimeout(timer);
    window.removeEventListener("load", start);
    canvas.removeEventListener("webglcontextlost", lost);
    document.removeEventListener("visibilitychange", again);
    gsap.ticker.remove(frame);
    seen.disconnect();
    resized.disconnect();
    view?.free();
    view = null;
    show(false);
  };
}
