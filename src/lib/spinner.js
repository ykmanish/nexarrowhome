/** Frames in one full turn of the 3D arrow, in /public/art/spin. */
export const FRAMES = 48;

/**
 * Loads the frames of the turning arrow once the page has settled, and draws
 * the closest one it has. Phones take every other frame at a smaller size;
 * with data saver on, the still picture simply stays.
 */
export function createSpinner(canvas, still) {
  const ctx = canvas.getContext("2d");
  const small = window.matchMedia("(max-width: 767px)").matches;
  const step = small ? 2 : 1;
  const frames = new Array(FRAMES);
  let shown = -1;
  let stopped = false;

  const nearest = (i) => {
    for (let d = 0; d < FRAMES / 2; d += 1) {
      if (frames[(i + d) % FRAMES]) return (i + d) % FRAMES;
      if (frames[(i - d + FRAMES) % FRAMES]) return (i - d + FRAMES) % FRAMES;
    }
    return -1;
  };

  const draw = (turn) => {
    const want = ((Math.round(turn) % FRAMES) + FRAMES) % FRAMES;
    // At rest the still is sharper than any frame, so it takes over again.
    const i = want === 0 ? -1 : nearest(want);
    if (i === shown) return;
    shown = i;
    canvas.style.opacity = i < 0 ? 0 : 1;
    still.style.opacity = i < 0 ? 1 : 0;
    if (i < 0) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(frames[i], 0, 0, canvas.width, canvas.height);
  };

  const load = async () => {
    const queue = [];
    // Coarse to fine: a full turn is usable after the first six frames.
    for (const stride of [8, 4, 2, 1]) {
      for (let i = 0; i < FRAMES; i += stride) if (i % step === 0 && !queue.includes(i)) queue.push(i);
    }
    const worker = async () => {
      while (queue.length && !stopped) {
        const i = queue.shift();
        const img = new Image();
        img.decoding = "async";
        img.src = `/art/spin/${small ? "m" : ""}${String(i).padStart(2, "0")}.webp`;
        try {
          await img.decode();
          frames[i] = img;
        } catch {
          // A missing frame is covered by its neighbour.
        }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
  };

  let timer;
  const start = () => {
    timer = window.setTimeout(load, 300);
  };
  if (!navigator.connection?.saveData) {
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
  }

  return {
    draw,
    stop() {
      stopped = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
    },
  };
}
