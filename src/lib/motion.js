"use client";

/**
 * Nexarrow motion layer.
 *
 * Every scroll-driven effect is declared in markup with a data attribute and
 * wired here, so pages stay server-rendered and there is one place to tune
 * easing, thresholds and reduced-motion behaviour. The two or three scenes
 * with a story of their own (the home opening, the process stack) live in
 * their components and use the same GSAP instance.
 *
 *   data-anim="rise|fade|scale|clip|words"   reveal once on enter
 *   data-anim-delay="0.2"              extra delay in seconds
 *   data-stagger                       reveal direct children in sequence
 *   data-pic                           picture inside a heading, opens after the words
 *   data-scrub="zoom|line|words|lines|grow"  continuous scroll-linked effect
 *   data-parallax="-0.2"               scroll parallax, fraction of own height
 *   data-float                         slow idle drift, for 3D objects
 *   data-leave                         a full-bleed opening that becomes a card as it leaves
 *   data-stack / data-stack-card       cards that pile up while scrolling
 *   data-count="12" data-count-suffix  animated number
 *   data-hscroll                       pinned horizontal track (desktop only)
 *   data-magnetic                      leans towards the pointer
 *   data-wordmark                      giant wordmark that rises with the scroll
 *
 * Reveal targets are hidden by CSS before first paint (see globals.css), so
 * every reveal here animates *to* a visible state rather than from one.
 *
 * Nothing is prepared before it is needed. A reveal is created when it plays,
 * a scene when it is a screen away, and the scroll-linked effects below the
 * first screen in the pauses between frames. Setting up everything at once
 * froze a mid-range phone for most of a second as the page started.
 */

import { useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // The address bar sliding away on phones must not re-measure every pin.
  // Measuring again once the page has settled is done here, once, not on every
  // load event.
  ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: "visibilitychange,resize" });
  // Starting states are written at once instead of at the end of the frame:
  // a lazy one is lost when a neighbouring effect is torn down in between.
  gsap.defaults({ lazy: false });
}

/** Runs before paint in the browser, and quietly not at all on the server. */
export const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const EASE = "power3.out";

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const all = (selector, scope) => gsap.utils.toArray(selector, scope);

/* ───────────────────────── timing ───────────────────────── */

const whenFree = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 300 }) : window.setTimeout(fn, 24));
const forget = (id) => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : window.clearTimeout(id));

/** Works through `jobs` between frames, a few milliseconds at a time. Returns how to stop. */
function inPauses(jobs, done) {
  let id;
  const work = () => {
    const until = performance.now() + 8;
    while (jobs.length && performance.now() < until) jobs.shift()();
    if (jobs.length) id = whenFree(work);
    else done?.();
  };
  id = whenFree(work);
  return () => forget(id);
}

/** Builds something in the browser's next free moment. Returns how to undo it. */
export function whenIdle(build) {
  let undo;
  const cancel = inPauses([() => (undo = build())]);
  return () => {
    cancel();
    undo?.();
  };
}

/** Builds a component's own scene once `el` is within a screen of the window. Returns how to undo it. */
export function whenNear(el, build) {
  let undo;
  const watch = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      watch.disconnect();
      undo = build();
    },
    { rootMargin: "100% 0px" },
  );
  watch.observe(el);
  return () => {
    watch.disconnect();
    undo?.();
  };
}

/* ───────────────────────── smooth scroll ───────────────────────── */

let lenis = null;

export function getLenis() {
  return lenis;
}

/**
 * Lenis, driven by the GSAP ticker only: driving it from requestAnimationFrame
 * as well advances it twice per frame and desyncs ScrollTrigger.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
      anchors: { offset: -96 },
    });
    lenis = instance;

    const tick = (time) => instance.raf(time * 1000);
    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);
}

/** Where the two sides of a card wait while its opening still fills the window. */
export const SIDES_OPEN = { visibility: "visible", xPercent: (i) => (i ? 100 : -100) };

/* ───────────────────────── entrances ───────────────────────── */

const FROM = {
  rise: { y: 36, autoAlpha: 0 },
  fade: { autoAlpha: 0 },
  scale: { scale: 0.96, autoAlpha: 0, transformOrigin: "50% 80%" },
  clip: { clipPath: "inset(14% 6% 14% 6% round 32px)", autoAlpha: 1 },
};

const TO = {
  rise: { y: 0, autoAlpha: 1 },
  fade: { autoAlpha: 1 },
  scale: { scale: 1, autoAlpha: 1 },
  clip: { clipPath: "inset(0% 0% 0% 0% round 32px)", autoAlpha: 1 },
};

/**
 * One heading: words rise out of their masks, then the pictures between them
 * open and push the words apart. The heading keeps the height it ends with
 * meanwhile, so a line that breaks later never moves the text below it.
 */
function revealWords(el, delay) {
  gsap.set(el, { autoAlpha: 1 });
  const words = el.querySelectorAll("[data-word]");
  const pics = el.querySelectorAll("[data-pic]");
  const tl = gsap.timeline({ delay });
  tl.fromTo(words, { yPercent: 125 }, { yPercent: 0, duration: 1.15, ease: "power3.out", stagger: 0.04 }, 0);
  if (pics.length) {
    gsap.set(el, { minHeight: el.offsetHeight });
    tl.eventCallback("onComplete", () => gsap.set(el, { clearProps: "minHeight" }));
    tl.fromTo(
      pics,
      { width: 0, marginLeft: 0, marginRight: 0 },
      { width: "1.62em", marginLeft: "0.04em", marginRight: "0.04em", duration: 1.2, ease: "power3.inOut", stagger: 0.1, clearProps: "width,margin" },
      0.3,
    );
    tl.fromTo(
      [...pics].map((p) => p.querySelector("img")),
      { scale: 1.7 },
      { scale: 1, duration: 1.6, ease: "power3.out", stagger: 0.1 },
      0.35,
    );
  }
  return tl;
}

function revealBlock(el, delay) {
  const kind = FROM[el.dataset.anim] ? el.dataset.anim : "rise";
  const stagger = el.hasAttribute("data-stagger");
  // A staggered parent is itself shown at once; its children carry the motion.
  if (stagger) gsap.set(el, { autoAlpha: 1 });
  return gsap.fromTo(stagger ? Array.from(el.children) : el, FROM[kind], {
    ...TO[kind],
    duration: kind === "clip" ? 1.3 : 1,
    delay,
    ease: EASE,
    stagger: stagger ? 0.08 : 0,
  });
}

const figure = (el, v) => String(Math.round(v)).padStart(parseInt(el.dataset.countPad || "0", 10), "0") + (el.dataset.countSuffix || "");

function countUp(el) {
  const counter = { v: 0 };
  return gsap.to(counter, {
    v: parseFloat(el.dataset.count || "0"),
    duration: 1.8,
    ease: "power2.out",
    onUpdate: () => {
      el.textContent = figure(el, counter.v);
    },
  });
}

/** Plays the entrance of one element, or with `at` 1 puts it straight at its end. */
function enter(el, at = 0) {
  const delay = parseFloat(el.dataset.animDelay || "0");
  const motion = el.hasAttribute("data-count") ? countUp(el) : el.dataset.anim === "words" ? revealWords(el, delay) : revealBlock(el, delay);
  if (at) motion.progress(at);
}

/**
 * One observer for everything that plays once, on entering. Its area reaches
 * far above the window, so what a jump down the page skips counts as entered
 * too, and is simply there when the reader scrolls back up.
 */
function watchEntrances(ctx) {
  const root = document.documentElement;
  const targets = all("[data-anim], [data-count]");

  // On a slow connection the CSS fallback may have shown the page before this
  // ran. What the visitor is already reading then stays as it is.
  const first = targets.find((el) => el.hasAttribute("data-anim"));
  const shown = first && !root.hasAttribute("data-live") && getComputedStyle(first).visibility === "visible";
  const seen = shown ? targets.filter((el) => el.getBoundingClientRect().top < window.innerHeight) : [];
  ctx.add(() => seen.forEach((el) => enter(el, 1)));
  root.setAttribute("data-live", "");

  const watch = new IntersectionObserver(
    (entries) => {
      const now = entries.filter((e) => e.isIntersecting);
      now.forEach((e) => watch.unobserve(e.target));
      if (now.length) ctx.add(() => now.forEach((e) => enter(e.target, e.boundingClientRect.bottom < 0 ? 1 : 0)));
    },
    { rootMargin: "100000px 0px -10% 0px" },
  );
  targets.forEach((el) => {
    if (seen.includes(el)) return;
    // The markup holds the final figure, so it is right without scripts too.
    if (el.hasAttribute("data-count")) el.textContent = figure(el, 0);
    watch.observe(el);
  });
  return () => watch.disconnect();
}

/* ───────────────────────── scroll-linked ───────────────────────── */

/**
 * Gives a statement the height it has with all its pictures open, so the text
 * below stays where it is while they open. Done again when the page is
 * measured again, since another width breaks the lines elsewhere.
 */
function holdHeight(el, pics) {
  const hold = () => {
    const styles = pics.map((pic) => pic.style.cssText);
    pics.forEach((pic) => (pic.style.cssText = ""));
    el.style.minHeight = "";
    const height = el.offsetHeight;
    pics.forEach((pic, i) => (pic.style.cssText = styles[i]));
    el.style.minHeight = `${height}px`;
  };
  hold();
  ScrollTrigger.addEventListener("refreshInit", hold);
  return () => {
    ScrollTrigger.removeEventListener("refreshInit", hold);
    el.style.minHeight = "";
  };
}

/**
 * Every scroll-linked effect on the page as a job: `on` is the element whose
 * place on the page decides how soon it is needed, `run` builds it.
 */
function scrubbed() {
  const jobs = [];
  // What a job returns, GSAP's context calls when the page is left.
  const each = (selector, run, on = (el) => el) => all(selector).forEach((el) => jobs.push({ on: on(el), run: () => run(el) }));

  // A picture that eases from close-up to rest while it crosses the view.
  each(
    '[data-scrub="zoom"]',
    (el) => {
      gsap.fromTo(
        el,
        { scale: 1.22 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: 0.8 } },
      );
    },
    (el) => el.parentElement || el,
  );

  each('[data-scrub="line"]', (el) => {
    gsap.fromTo(
      el,
      { scaleX: 0, transformOrigin: "0% 50%" },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 92%", end: "top 55%", scrub: 0.5 } },
    );
  });

  // A statement whose words light up one by one, and whose pictures open as
  // the light reaches them.
  each('[data-scrub="words"]', (el) => {
    const parts = el.querySelectorAll("[data-word], [data-pic]");
    const release = holdHeight(el, [...el.querySelectorAll("[data-pic]")]);
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 } });
    parts.forEach((part, i) => {
      if (part.hasAttribute("data-pic")) {
        tl.fromTo(part, { width: 0, marginLeft: 0, marginRight: 0 }, { width: "1.62em", marginLeft: "0.04em", marginRight: "0.04em", duration: 4, ease: "power2.inOut" }, i);
      } else {
        tl.fromTo(part, { opacity: 0.16 }, { opacity: 1, duration: 3, ease: "none" }, i);
      }
    });
    return release;
  });

  // A list read line by line: each line is lit while it crosses the middle.
  each('[data-scrub="lines"] > *', (line) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: line, start: "top 74%", end: "bottom 30%", scrub: 0.4 } });
    tl.fromTo(line, { opacity: 0.22 }, { opacity: 1, duration: 1, ease: "none" }).to(line, { opacity: 0.22, duration: 1, ease: "none" }, "+=1.2");
  });

  // Bars that grow to their share while they come into view. They are uncovered
  // rather than stretched, so the figures inside keep their shape.
  each('[data-scrub="grow"]', (el) => {
    gsap.fromTo(
      el.children,
      { clipPath: "inset(0% 100% 0% 0% round 24px)" },
      { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "power1.out", stagger: 0.5, scrollTrigger: { trigger: el, start: "top 88%", end: "top 45%", scrub: 0.6 } },
    );
  });

  const scope = (el) => el.closest("[data-parallax-scope]") || el;
  each(
    "[data-parallax]",
    (el) => {
      gsap.to(el, {
        yPercent: parseFloat(el.dataset.parallax || "0.15") * 100,
        ease: "none",
        scrollTrigger: { trigger: scope(el), start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    scope,
  );

  // An opening that fills the window folds into a rounded card as it leaves.
  each("[data-leave]", (el) => {
    const sides = el.querySelectorAll("[data-fold]");
    gsap.set(sides, SIDES_OPEN);
    gsap.to(sides, { xPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom 45%", scrub: 0.4 } });
  });

  // The footer's wordmark climbs out of the floor as the page ends.
  each("[data-wordmark]", (el) => {
    gsap.fromTo(
      el.querySelectorAll("[data-letter]"),
      { yPercent: 105 },
      { yPercent: 0, ease: "power2.out", stagger: 0.06, scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.8 } },
    );
  });

  return jobs;
}

/**
 * Cards that pile up: each one sticks (CSS), and as the next slides over it
 * the card underneath steps back.
 */
function buildStacks(mm) {
  mm.add("(min-width: 768px)", () => {
    all("[data-stack]").forEach((stack) => {
      const cards = all("[data-stack-card]", stack);
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const face = card.firstElementChild;
        const depth = cards.length - 1 - i;
        gsap.fromTo(
          face,
          { scale: 1 },
          {
            scale: 1 - Math.min(depth, 3) * 0.022,
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
          },
        );
      });
    });
  });
}

/* ───────────────────────── idle and pointer ───────────────────────── */

/** 3D objects drift slowly, and rest while they are out of sight. */
function buildFloats() {
  const drifts = new Map();
  const watch = new IntersectionObserver((entries) => entries.forEach((e) => drifts.get(e.target)?.paused(!e.isIntersecting)));
  all("[data-float]").forEach((el, i) => {
    drifts.set(el, gsap.to(el, { y: -14, rotation: i % 2 ? -1.6 : 1.6, duration: 3.6 + (i % 3) * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }));
    watch.observe(el);
  });
  return () => watch.disconnect();
}

function buildMagnets() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const offs = all("[data-magnetic]").map((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.28);
      y((e.clientY - r.top - r.height / 2) * 0.28);
    };
    const rest = () => {
      x(0);
      y(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", rest);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", rest);
    };
  });
  return () => offs.forEach((off) => off());
}

/* ───────────────────────── pinned horizontal track ───────────────────────── */

/**
 * Holds a band still and walks its track sideways as the page scrolls. Desktop
 * only: on touch widths the same track is a native swipeable row.
 *
 * What gets pinned is the band inside the section, never the section itself.
 * GSAP moves whatever it pins into a box of its own, and React takes a page
 * down by removing its sections from where it put them: with the section
 * boxed in, leaving the page by a link crashed the site.
 */
function buildHorizontal(mm) {
  mm.add("(min-width: 1024px)", () => {
    all("[data-hscroll]").forEach((section) => {
      const band = section.querySelector("[data-hscroll-band]");
      const viewport = section.querySelector("[data-hscroll-viewport]");
      const track = section.querySelector("[data-hscroll-track]");
      if (!band || !viewport || !track) return;

      // Travel until the last card meets the viewport's right padding edge.
      const distance = () => {
        const s = getComputedStyle(viewport);
        const inner = viewport.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
        return Math.max(0, track.scrollWidth - inner);
      };
      if (distance() < 8) return;

      section.setAttribute("data-pinned", "");
      const bar = section.querySelector("[data-hscroll-bar]");

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: band,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      tl.to(track, { x: () => -distance() }, 0);
      if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, transformOrigin: "0% 50%" }, 0);

      return () => section.removeAttribute("data-pinned");
    });
  });
}

/* ───────────────────────── page wiring ───────────────────────── */

/**
 * Keeps the reader's place when the window crosses a breakpoint, as an iPad
 * does when it is turned. GSAP goes to the top to measure the page again, and
 * forgets the way back if the new width brings effects of its own.
 */
function keepPlace() {
  let place = 0;
  const note = () => (place = lenis?.scroll ?? window.scrollY);
  const restore = () => place && !window.scrollY && window.scrollTo(0, place);
  gsap.addEventListener("matchMediaInit", note);
  ScrollTrigger.addEventListener("matchMedia", restore);
  return () => {
    gsap.removeEventListener("matchMediaInit", note);
    ScrollTrigger.removeEventListener("matchMedia", restore);
  };
}

/**
 * Wires the whole declarative layer for the current page. Keyed on the
 * pathname, so a navigation tears down the old page's effects before the new
 * page's are measured. Pins come first and at once: everything below a held
 * band has to be measured with the band's extra length already in place. What
 * the first screen needs follows, and the rest is built in the pauses.
 */
export function usePageMotion(key) {
  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {});
    const undo = [];
    let live = true;

    undo.push(keepPlace());
    buildHorizontal(mm);
    undo.push(watchEntrances(ctx));

    // Read every position first, then write: one layout instead of dozens.
    const jobs = scrubbed().map((job) => ({ ...job, top: job.on.getBoundingClientRect().top }));
    jobs.sort((a, b) => a.top - b.top);
    const near = window.innerHeight * 1.2;
    jobs.filter((job) => job.top < near).forEach((job) => ctx.add(job.run));

    const later = jobs.filter((job) => job.top >= near).map((job) => () => ctx.add(job.run));
    later.push(
      () => buildStacks(mm),
      () => ctx.add(() => undo.push(buildFloats())),
      () => undo.push(buildMagnets()),
    );
    // Fonts settle after the first paint and move things; measure again then.
    const settle = () => document.fonts.ready.then(() => live && undo.push(whenIdle(() => ScrollTrigger.refresh())));
    undo.push(inPauses(later, settle));

    return () => {
      live = false;
      undo.forEach((fn) => fn());
      mm.revert();
      ctx.revert();
    };
  }, [key]);
}

export { gsap, ScrollTrigger };
