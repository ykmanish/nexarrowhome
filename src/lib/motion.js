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
 */

import { useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // The address bar sliding away on phones must not re-measure every pin.
  ScrollTrigger.config({ ignoreMobileResize: true });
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
const inView = (el, share = 0.94) => el.getBoundingClientRect().top < window.innerHeight * share;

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

/* ───────────────────────── reveals ───────────────────────── */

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
 * open and push the words apart.
 */
export function revealWords(el, { delay = 0, scrollTrigger } = {}) {
  gsap.set(el, { autoAlpha: 1 });
  const words = el.querySelectorAll("[data-word]");
  const pics = el.querySelectorAll("[data-pic]");
  const tl = gsap.timeline({ delay, scrollTrigger });
  tl.fromTo(words, { yPercent: 125 }, { yPercent: 0, duration: 1.15, ease: "power3.out", stagger: 0.04 }, 0);
  if (pics.length) {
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

function buildReveals() {
  all("[data-anim]").forEach((el) => {
    const delay = parseFloat(el.dataset.animDelay || "0");
    // Content already on screen plays as a load-in sequence instead of waiting
    // on a ScrollTrigger whose start clamps to scroll 0.
    const onScreen = inView(el);

    if (el.dataset.anim === "words") {
      revealWords(el, { delay, scrollTrigger: onScreen ? undefined : { trigger: el, start: "top 88%", once: true } });
      return;
    }

    const kind = FROM[el.dataset.anim] ? el.dataset.anim : "rise";
    const stagger = el.hasAttribute("data-stagger");
    // A staggered parent is itself shown at once; its children carry the motion.
    if (stagger) gsap.set(el, { autoAlpha: 1 });
    const targets = stagger ? Array.from(el.children) : el;

    gsap.fromTo(targets, FROM[kind], {
      ...TO[kind],
      duration: kind === "clip" ? 1.3 : 1,
      delay,
      ease: EASE,
      stagger: stagger ? 0.08 : 0,
      ...(onScreen ? {} : { scrollTrigger: { trigger: el, start: "top 90%", once: true } }),
    });
  });
}

/* ───────────────────────── scroll-linked ───────────────────────── */

function buildScrubbed() {
  // A picture that eases from close-up to rest while it crosses the view.
  all('[data-scrub="zoom"]').forEach((el) => {
    gsap.fromTo(
      el,
      { scale: 1.22 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: 0.8 } },
    );
  });

  all('[data-scrub="line"]').forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0, transformOrigin: "0% 50%" },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 92%", end: "top 55%", scrub: 0.5 } },
    );
  });

  // A statement whose words light up one by one, and whose pictures open as
  // the light reaches them.
  all('[data-scrub="words"]').forEach((el) => {
    const parts = el.querySelectorAll("[data-word], [data-pic]");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 } });
    parts.forEach((part, i) => {
      if (part.hasAttribute("data-pic")) {
        tl.fromTo(part, { width: 0, marginLeft: 0, marginRight: 0 }, { width: "1.62em", marginLeft: "0.04em", marginRight: "0.04em", duration: 4, ease: "power2.inOut" }, i);
      } else {
        tl.fromTo(part, { opacity: 0.16 }, { opacity: 1, duration: 3, ease: "none" }, i);
      }
    });
  });

  // A list read line by line: each line is lit while it crosses the middle.
  all('[data-scrub="lines"]').forEach((list) => {
    Array.from(list.children).forEach((line) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: line, start: "top 74%", end: "bottom 30%", scrub: 0.4 } });
      tl.fromTo(line, { opacity: 0.22 }, { opacity: 1, duration: 1, ease: "none" }).to(line, { opacity: 0.22, duration: 1, ease: "none" }, "+=1.2");
    });
  });

  // Bars that grow to their share while they come into view. They are uncovered
  // rather than stretched, so the figures inside keep their shape.
  all('[data-scrub="grow"]').forEach((el) => {
    gsap.fromTo(
      el.children,
      { clipPath: "inset(0% 100% 0% 0% round 24px)" },
      { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "power1.out", stagger: 0.5, scrollTrigger: { trigger: el, start: "top 88%", end: "top 45%", scrub: 0.6 } },
    );
  });

  all("[data-parallax]").forEach((el) => {
    gsap.to(el, {
      yPercent: parseFloat(el.dataset.parallax || "0.15") * 100,
      ease: "none",
      scrollTrigger: { trigger: el.closest("[data-parallax-scope]") || el, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  // An opening that fills the window folds into a rounded card as it leaves.
  all("[data-leave]").forEach((el) => {
    const edge = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--edge")) * 16;
    gsap.fromTo(
      el,
      { clipPath: "inset(0px 0px 0px 0px round 0px)" },
      {
        clipPath: () => `inset(0px ${edge()}px 0px ${edge()}px round 32px)`,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom 45%", scrub: 0.4, invalidateOnRefresh: true },
      },
    );
  });

  // The footer's wordmark climbs out of the floor as the page ends.
  all("[data-wordmark]").forEach((el) => {
    gsap.fromTo(
      el.querySelectorAll("[data-letter]"),
      { yPercent: 105 },
      { yPercent: 0, ease: "power2.out", stagger: 0.06, scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.8 } },
    );
  });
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

function buildFloats() {
  all("[data-float]").forEach((el, i) => {
    gsap.to(el, { y: -14, rotation: i % 2 ? -1.6 : 1.6, duration: 3.6 + (i % 3) * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
  });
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

/* ───────────────────────── counters ───────────────────────── */

function buildCounters() {
  all("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count || "0");
    const pad = parseInt(el.dataset.countPad || "0", 10);
    const suffix = el.dataset.countSuffix || "";
    const format = (v) => String(Math.round(v)).padStart(pad, "0") + suffix;
    const counter = { v: 0 };

    // The markup already holds the final figure, so it is correct without
    // motion; rewind to zero only now that the count-up is certain to run.
    el.textContent = format(0);

    gsap.to(counter, {
      v: end,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = format(counter.v);
      },
    });
  });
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
 * Builds the whole declarative layer for the current page. Keyed on the
 * pathname so a navigation tears down the old page's triggers before the new
 * page's are measured. Pins come first: everything below a pinned section has
 * to be measured with the pin's extra length already in place.
 */
export function usePageMotion(key) {
  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia();
    let releaseMagnets = () => {};
    const ctx = gsap.context(() => {
      buildHorizontal(mm);
      buildScrubbed();
      buildStacks(mm);
      buildReveals();
      buildCounters();
      buildFloats();
      releaseMagnets = buildMagnets();
    });

    // Fonts and images settle after mount and move things; re-measure then.
    const settle = setTimeout(() => ScrollTrigger.refresh(), 250);
    let live = true;
    document.fonts?.ready.then(() => live && ScrollTrigger.refresh());

    return () => {
      live = false;
      clearTimeout(settle);
      releaseMagnets();
      mm.revert();
      ctx.revert();
    };
  }, [key]);
}

export { gsap, ScrollTrigger };
