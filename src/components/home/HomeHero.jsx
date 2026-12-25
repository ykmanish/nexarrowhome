/* eslint-disable @next/next/no-img-element -- Pre-sized artwork, served as plain files so it is cached at the edge. */
"use client";

import { useRef } from "react";
import Link from "next/link";
import { bookingHref, company } from "@/content/company";
import { createArrow } from "@/lib/arrow";
import { repaintBars } from "@/lib/bars";
import { COURT } from "@/lib/brand";
import { SIDES_OPEN, gsap, prefersReducedMotion, useIsomorphicLayoutEffect, whenIdle } from "@/lib/motion";
import { paths } from "@/lib/routes";
import { Bauble, Snow, WishFirst, WishLine, WishSpoken } from "@/components/home/Season";
import { ArrowSwap, FoldSides, Words, cx } from "@/components/site/ui";

/** What goes in on the left of the arrow, and what comes out on the right. */
const PAIRS = [
  { from: "Idea", to: "Product", note: "Planning, design and development" },
  { from: "Visitor", to: "Customer", note: "Design, speed and search" },
  { from: "Launch", to: "Growth", note: "Hosting, support and new features" },
];

/**
 * Opens a court as a growing circle, for `p` from 0 to 1. Only the circle and
 * its content are scaled, against each other, so nothing is painted again while
 * it moves. At 0 the court lies there full size but unseen, ready to be used.
 */
function openCourt(court, p) {
  const s = p > 0 ? 0.02 + 0.98 * p : 1;
  court.style.opacity = p > 0 ? 1 : 0.001;
  court.style.transform = `scale(${s})`;
  court.firstElementChild.style.transform = `scale(${1 / s})`;
}

/** The courts of the opening in their order: one at rest, then one with each turn. */
const GROUNDS = ["blue", "green", "ink"];

/** The type of the heading's two parts, which the wish of the season borrows. */
const LARGE = "block text-[clamp(2.9rem,min(17.9vw,22svh),7rem)] leading-[0.92] tracking-[-0.05em] lg:text-[min(9.2vw,20svh)]";
const SMALL = "mt-[0.5em] block text-[clamp(1rem,min(5.3vw,7svh),2.6rem)] leading-[1.12] tracking-[-0.035em] text-lime lg:text-[min(2.3vw,5svh)]";

const external = company.booking ? { target: "_blank", rel: "noopener noreferrer" } : {};

/**
 * The opening. At rest it is a poster: the painted court, what we do in large
 * letters and the arrow beside it. As the page scrolls the words lift away, the
 * arrow turns into the middle, and the court changes colour with every turn
 * while the arrow connects what a client brings to what they get.
 */
export default function HomeHero() {
  const track = useRef(null);
  const stage = useRef(null);
  const arrow = useRef(null);
  const canvas = useRef(null);
  const still = useRef(null);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    // At rest the poster needs no script, so the scene can wait for a pause.
    return whenIdle(() => {
      const root = stage.current;
      const scene = track.current;
      scene.setAttribute("data-held", "");
      const season = document.documentElement.dataset.season;
      const at = { turn: 0, x: 0, y: 0, ...(season && { snow: 0 }) };
      const stopArrow = createArrow(canvas.current, still.current, at);
      const $ = gsap.utils.selector(root);
      let removePointer = () => {};
      let undress = () => {};
      let left = false;

      const ctx = gsap.context(() => {
        const hover = gsap.to($("[data-hover]"), { y: -14, rotation: 1.6, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.6 });

        /* Scroll: ten beats, scrubbed over the length of the track. */
        const centre = {
          x: () => root.clientWidth / 2 - (arrow.current.offsetLeft + arrow.current.offsetWidth / 2),
          y: () => arrow.current.offsetParent.clientHeight / 2 - (arrow.current.offsetTop + arrow.current.offsetHeight / 2),
        };
        const pairs = PAIRS.map((_, i) => ({
          words: $(`[data-pair="${i}"] [data-roll]`),
          court: $(`[data-court="${i}"]`)[0],
          open: { p: 0 },
        }));

        // The browser's bars take the colour of a new court once it has reached the upper edge.
        const turnCourt = (court, p) => {
          openCourt(court, p);
          const name = GROUNDS.findLast((_, i) => i === 0 || pairs[i].open.p > 0.9);
          if (scene.dataset.now === name) return;
          scene.dataset.now = name;
          repaintBars();
        };

        // Everything the scene needs is painted now, while nothing moves: a layer
        // that is painted when it first shows costs a frame in mid-scroll. The
        // words wait below their masks, the sides of the card beside the stage.
        const sides = $("[data-fold]");
        gsap.set($("[data-out]"), { willChange: "transform, opacity" });
        gsap.set($("[data-roll]"), { yPercent: 120, willChange: "transform" });
        gsap.set($("[data-pair]"), { autoAlpha: 1 });
        gsap.set(sides, SIDES_OPEN);

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: scene,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
            invalidateOnRefresh: true,
            onLeave: () => hover.pause(),
            onEnterBack: () => hover.resume(),
          },
        });

        // The first of them is the header's second line, which has to stay clear of the first.
        tl.to($("[data-out]"), { y: (i) => (i ? -70 : 0), autoAlpha: 0, duration: 1.3, ease: "power1.in" }, 0)
          .to(arrow.current, { x: centre.x, y: centre.y, duration: 2.9 }, 0)
          .to(at, { turn: 1, duration: 3.6, ease: "sine.inOut" }, 0)
          // The veils are never quite gone, since a layer at 0 is not kept ready.
          .to($("[data-veil=out]"), { opacity: 0.001, duration: 1.5, ease: "power1.inOut" }, 0)
          .fromTo($("[data-veil=in]"), { opacity: 0.001 }, { opacity: 1, duration: 1.2 }, 1.4);

        pairs.forEach(({ words, court, open }, i) => {
          const from = 2.3 + i * 3;
          if (i > 0) {
            tl.to(pairs[i - 1].words, { yPercent: -120, duration: 0.8, stagger: 0.06, ease: "power2.in" }, from - 0.5)
              .to(at, { turn: i + 1, duration: 2.7, ease: "sine.inOut" }, from - 1.1)
              .to(open, { p: 1, duration: 1.7, ease: "power1.inOut", onUpdate: () => turnCourt(court, open.p) }, from - 0.5);
          }
          tl.fromTo(words, { yPercent: 120 }, { yPercent: 0, duration: 0.9, stagger: 0.07, ease: "power2.out", immediateRender: false }, from);
        });

        // Fold into a card before letting go.
        tl.to(sides, { xPercent: 0, duration: 1, ease: "power1.inOut" }, 10);

        /* The arrow drifts and turns a little towards the pointer. */
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          const slow = { duration: 1.1, ease: "power3" };
          const [ax, ay] = ["x", "y"].map((axis) => gsap.quickTo($("[data-lean]"), axis, slow));
          const [tx, ty] = ["x", "y"].map((axis) => gsap.quickTo(at, axis, slow));
          const move = (e) => {
            const x = e.clientX / window.innerWidth - 0.5;
            const y = e.clientY / window.innerHeight - 0.5;
            ax(x * 34);
            ay(y * 26);
            tx(x * 2);
            ty(y * 2);
          };
          root.addEventListener("pointermove", move);
          removePointer = () => root.removeEventListener("pointermove", move);
        }
      }, root);

      // Have the other courts painted before their turn, not in the middle of it.
      $("[data-court]").forEach((court) => {
        const ready = () => court.style.opacity === "" && openCourt(court, 0);
        court.querySelector("img").decode().then(ready, ready);
      });

      // At Christmas time it snows, and the page opens with a wish.
      if (season) {
        import("@/lib/christmas").then(
          ({ celebrate }) => {
            if (!left) undress = celebrate(root, arrow.current, at);
          },
          () => {},
        );
      }

      return () => {
        left = true;
        undress();
        removePointer();
        stopArrow();
        ctx.revert();
        scene.removeAttribute("data-held");
        delete scene.dataset.now;
      };
    });
  }, []);

  return (
    <section ref={track} data-hero="dark" data-ground={GROUNDS[0]} className="hero-track relative">
      <meta name="theme-color" content={COURT.blue} />
      <link rel="preload" as="image" href="/pictures/ground-blue-tall.webp" media="(max-width: 767px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/pictures/ground-blue.webp" media="(min-width: 768px)" fetchPriority="high" />

      <div ref={stage} className="sticky top-0 h-[100lvh] min-h-[600px] text-white">
        <div className="absolute inset-0 overflow-clip bg-[#1c7694]">
          {/* The courts: blue at rest, then green and ink with the turns */}
          <div aria-hidden="true" className="in-ground absolute inset-x-0 -inset-y-0.5" style={{ "--court": COURT.blue }}>
            <picture>
              <source media="(max-width: 767px)" srcSet="/pictures/ground-blue-tall.webp" />
              <img src="/pictures/ground-blue.webp" alt="" width={2400} height={1500} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
            </picture>
            <span data-veil="out" className="veil-hero absolute inset-0 will-change-[opacity]" />
            <span data-veil="in" className="veil-pair absolute inset-0 opacity-[0.001] will-change-[opacity]" />
          </div>
          {GROUNDS.slice(1).map((name, i) => (
            <div key={name} data-court={i + 1} aria-hidden="true" className="hero-court" style={{ "--court": COURT[name] }}>
              <div>
                <picture>
                  <source media="(max-width: 767px)" srcSet={`/pictures/ground-${name}-tall.webp`} />
                  <img src={`/pictures/ground-${name}.webp`} alt="" width={2000} height={1182} loading="lazy" fetchPriority="low" decoding="async" className="absolute inset-0 size-full object-cover" />
                </picture>
                <span className="veil-pair absolute inset-0" />
              </div>
            </div>
          ))}
          <Snow />

          <div className="absolute inset-x-0 top-0 h-[100svh] min-h-[600px]">
            {/* Second line of the header, above the calm ground behind the words */}
            <div data-out className="gutter absolute inset-x-0 top-[74px] z-[1]">
              <div style={{ "--d": "0.8s" }} className="in-lift flex items-center justify-between text-[12.5px] uppercase tracking-[0.03em]">
                <p className="wish-instead">Design, development, support</p>
                <WishLine className="text-[clamp(19px,2.8vw,27px)] lg:hidden" />
                <Link href={paths.contact} className="link-line max-[359px]:hidden">
                  Get in touch
                </Link>
              </div>
            </div>

            <div data-out data-words className="gutter absolute inset-x-0 isolate top-[calc(74px+6svh)] lg:bottom-[max(2.25rem,6.5svh)] lg:top-auto">
              <div className="relative">
                <WishLine className="in-lift absolute bottom-full left-0 mb-[0.75em] text-[min(2.3vw,5svh)] max-lg:hidden" />
                <WishFirst large={LARGE} small={SMALL} />
                <h1 className="hero-title in-words font-display">
                  <span className={cx("hero-words", LARGE)} style={{ "--court": COURT.blue }}>
                    <span className="block" style={{ "--d": "0.35s" }}>
                      <Words text="You name it," />
                    </span>{" "}
                    <span className="block lg:pl-[1.3em]" style={{ "--d": "0.5s" }}>
                      <Words text="we build it." />
                    </span>
                  </span>{" "}
                  <span className={SMALL}>
                    <span className="block" style={{ "--d": "0.66s" }}>
                      <Words text="Websites, apps, stores, software and AI," />
                    </span>{" "}
                    <span className="block" style={{ "--d": "0.78s" }}>
                      <Words text="from Tallinn for all of Europe." />
                    </span>
                  </span>
                </h1>
              </div>
              <WishSpoken />
              <p style={{ "--d": "0.95s" }} className="in-lift mt-5 flex items-center gap-2.5 text-[15px] leading-snug lg:mt-6 lg:text-[clamp(16px,0.92vw,22px)]">
                <span aria-hidden="true" className="grid size-[22px] shrink-0 place-items-center rounded-full bg-accent text-[#0b0c10]">
                  <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M2.4 6.3 5 8.8l4.7-5.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>One fixed price, a demo every week, and the code is yours</span>
              </p>
              <div style={{ "--d": "1.05s" }} className="in-lift mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={bookingHref} {...external} className="btn btn-white group justify-between">
                  <span className="relative">Book a free call</span>
                  <ArrowSwap className="relative" />
                </a>
                <Link href={paths.services} className="link-line hidden text-[15px] sm:inline lg:text-[clamp(15px,0.88vw,21px)]">
                  See what we build
                </Link>
              </div>
            </div>

            {/* The arrow, beside them */}
            <div ref={arrow} className="hero-arrow pointer-events-none absolute">
              <div data-lean>
                <div className="in-toss">
                  <div data-hover className="relative aspect-square">
                    <Bauble />
                    <img
                      ref={still}
                      src="/pictures/arrow.webp"
                      srcSet="/pictures/arrow-640.webp 640w, /pictures/arrow.webp 1200w"
                      sizes="(max-width: 1023px) 80vw, 43vw"
                      alt=""
                      width={1200}
                      height={1200}
                      fetchPriority="high"
                      className="absolute inset-0 size-full"
                    />
                    <canvas ref={canvas} width={64} height={64} aria-hidden="true" className="arrow-live absolute inset-0 size-full opacity-0" />
                    <Bauble front />
                  </div>
                </div>
              </div>
            </div>

            {/* Second act */}
            <p className="sr-only">We turn an idea into a product, a visitor into a customer, and a launch into growth.</p>
            <div aria-hidden="true" className="hero-act pointer-events-none absolute inset-x-0 top-0 h-[100svh] min-h-[600px]">
              {PAIRS.map((pair, i) => (
                <div key={pair.from} data-pair={i} className="hero-pair absolute inset-0 font-display text-[clamp(3.4rem,16vw,6rem)] leading-none tracking-[-0.045em] md:text-[6vw]">
                  <span className={cx("roll-mask absolute left-1/2 top-[16%] -translate-x-1/2", "md:left-auto md:right-[calc(50%+min(22vw,40svh))] md:top-1/2 md:-translate-y-1/2 md:translate-x-0")}>
                    <span data-roll className="block">
                      {pair.from}
                    </span>
                  </span>
                  <span className={cx("roll-mask absolute bottom-[18%] left-1/2 -translate-x-1/2", "md:bottom-auto md:left-[calc(50%+min(22vw,40svh))] md:top-1/2 md:-translate-y-1/2 md:translate-x-0")}>
                    <span data-roll className="block">
                      {pair.to}
                    </span>
                  </span>
                  <span className="roll-mask absolute bottom-[7%] left-1/2 w-max max-w-[90vw] -translate-x-1/2 text-center font-sans text-[15px] leading-normal tracking-normal md:bottom-[8%] md:text-[17px]">
                    <span data-roll className="block">
                      {pair.note}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <Snow near />
        </div>
        <FoldSides />
      </div>
    </section>
  );
}
