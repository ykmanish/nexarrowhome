/* eslint-disable @next/next/no-img-element -- Pre-sized artwork, served as plain files so it is cached at the edge. */
"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect, whenNear } from "@/lib/motion";
import { FRAMES, createSpinner } from "@/lib/spinner";
import { Label, Words } from "@/components/site/ui";

/**
 * The arrow from the name, held in front of a black stage. It makes one full
 * turn for each thing it stands for, and the sentence beside it changes with
 * every turn.
 */
export default function ArrowStory({ items }) {
  const track = useRef(null);
  const canvas = useRef(null);
  const still = useRef(null);
  const count = useRef(null);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const build = (spinner) => {
      const turn = { f: 0 };
      const slides = gsap.utils.toArray("[data-item]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: track.current, start: "top top", end: "bottom bottom", scrub: 0.7 },
        onUpdate: () => {
          spinner.draw(turn.f);
          count.current.textContent = Math.min(slides.length, 1 + Math.floor((tl.time() + 0.45) / 2));
        },
      });
      slides.forEach((slide, i) => {
        const words = slide.querySelectorAll("[data-word]");
        const copy = slide.querySelector("[data-copy]");
        const at = i * 2;
        if (i > 0) {
          tl.to(slide, { autoAlpha: 1, duration: 0.01 }, at)
            .fromTo(words, { yPercent: 125 }, { yPercent: 0, duration: 0.7, stagger: 0.06, ease: "power2.out", immediateRender: false }, at)
            .fromTo(copy, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out", immediateRender: false }, at + 0.25);
        }
        if (i < slides.length - 1) {
          tl.to(words, { yPercent: -125, duration: 0.5, stagger: 0.04, ease: "power2.in" }, at + 1.4)
            .to(copy, { y: -20, autoAlpha: 0, duration: 0.4, ease: "power1.in" }, at + 1.4)
            .to(slide, { autoAlpha: 0, duration: 0.01 }, at + 1.99)
            .to(turn, { f: FRAMES * (i + 1), duration: 1.5, ease: "power1.inOut" }, at + 1.1);
        }
      });
      tl.to({}, { duration: 0.9 }, (slides.length - 1) * 2 + 1);
      tl.fromTo("[data-line]", { scaleX: 0 }, { scaleX: 1, duration: tl.duration(), ease: "none" }, 0);
    };
    return whenNear(track.current, () => {
      const spinner = createSpinner(canvas.current, still.current);
      const ctx = gsap.context(() => build(spinner), track);
      return () => {
        spinner.stop();
        ctx.revert();
      };
    });
  }, []);

  return (
    <section ref={track} className="story-track edge py-1.5 md:py-2.5">
      <div className="story-stage py-2.5">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-night p-6 text-white md:rounded-4xl md:p-9 lg:p-12">
          <div className="flex items-center justify-between gap-6">
            <Label as="h2" dot="bg-accent">
              The arrow in our name
            </Label>
            <p className="font-display text-[1.5rem] leading-none">
              <span ref={count}>1</span>
              <span className="text-[0.62em] text-white/60">/{items.length}</span>
            </p>
          </div>

          <div className="grid flex-1 grid-rows-[minmax(0,1fr)_minmax(0,0.9fr)] items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-1 lg:gap-16">
            <div className="flex h-full items-center justify-center">
              <div className="relative aspect-square w-[min(80vw,38svh)] lg:w-[min(42vw,70svh)]">
                <img
                  ref={still}
                  src="/art/spin/still.webp"
                  srcSet="/art/spin/still-640.webp 640w, /art/spin/still.webp 1100w"
                  sizes="(max-width: 1023px) 80vw, 42vw"
                  alt="The Nexarrow arrow in orange, in three dimensions"
                  width={1100}
                  height={1100}
                  loading="lazy"
                  className="absolute inset-0 size-full"
                />
                <canvas ref={canvas} width={620} height={620} aria-hidden="true" className="absolute inset-0 size-full opacity-0" />
              </div>
            </div>
            <ul className="relative h-full space-y-12">
              {items.map((it) => (
                <li key={it.title} data-item className="story-item flex flex-col justify-start lg:justify-center">
                  <h3 className="font-display text-[clamp(2.1rem,4.9vw,6rem)] leading-[1] tracking-[-0.045em]">
                    <Words text={it.title} />
                  </h3>
                  <p data-copy className="mt-5 max-w-[32rem] text-[16.5px] leading-relaxed text-white/75 lg:mt-7 lg:text-[18.5px]">
                    {it.copy}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-white/15">
            <div data-line className="h-full origin-left rounded-full bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
