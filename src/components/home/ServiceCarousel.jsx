"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Cloud, Code2, Handshake, Layers, LifeBuoy, SearchCheck, Sparkles } from "lucide-react";
import { audiences } from "@/content/company";
import { services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { servicePhotos } from "@/content/visuals";
import { paths } from "@/lib/routes";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { Label, cx } from "@/components/site/ui";

const ICONS = { "software-development": Code2, "saas-platforms": Layers, "cloud-infrastructure": Cloud, "ai-solutions": Sparkles };

/** Top colours, in turn: lime, then warm neutrals and soft tints. */
const TONES = [
  "bg-lime text-lime-ink",
  "bg-mist text-ink",
  "bg-[#ece7ff] text-[#1d1240] dark:bg-[#24203a] dark:text-[#ece7ff]",
  "bg-mist text-ink",
  "bg-[#e3f1ff] text-[#0b2a45] dark:bg-[#17283a] dark:text-[#e3f1ff]",
  "bg-mist text-ink",
  "bg-lime text-lime-ink",
];

const photoOf = (slug) => caseStudies.find((c) => c.slug === slug)?.photo;

const CARDS = [
  ...services.map((s) => ({
    href: paths.service(s.slug),
    tags: s.tags.slice(0, 2),
    title: s.name,
    copy: s.copy,
    Icon: ICONS[s.slug],
    photo: servicePhotos[s.slug],
  })),
  {
    href: paths.contact,
    tags: ["2 weeks", "Low risk"],
    title: "Audit & Pilot",
    copy: "A small paid audit or pilot to prove the direction, credited in full if you continue.",
    Icon: SearchCheck,
    photo: photoOf("approval-workflow") || audiences[0].photo,
  },
  {
    href: paths.partners,
    tags: ["Agencies", "NDA"],
    title: "White-label Build",
    copy: "Development under your brand, with an NDA by default. Your client never needs to know.",
    Icon: Handshake,
    photo: audiences[2].photo,
  },
  {
    href: paths.contact,
    tags: ["Monthly", "After launch"],
    title: "Ongoing Support",
    copy: "Fixes, monitoring, infrastructure and new features once the product is live.",
    Icon: LifeBuoy,
    photo: photoOf("saas-mvp") || audiences[1].photo,
  },
];

/**
 * The services as a row of cards: a coloured top with tags, the name and one
 * line, over a photograph with a "Read more" pill. Arrows walk the row a card
 * at a time; touch and trackpads swipe it. The cards sweep in from the right.
 */
export default function ServiceCarousel() {
  const root = useRef(null);
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const step = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.offsetWidth || 340) + 12), behavior: "smooth" });
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    // Snap cards to the gutter, not the viewport edge, so the first card
    // rests where the heading starts and the row reads as "at the start".
    el.style.scrollPaddingInline = getComputedStyle(el).paddingLeft;
    el.scrollLeft = 0;
    const onScroll = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-svc]"),
        { x: 160, autoAlpha: 0, rotate: 3 },
        {
          x: 0,
          autoAlpha: 1,
          rotate: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        },
      );
      gsap.utils.toArray("[data-svc-img]", el).forEach((img) => {
        gsap.fromTo(img, { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="services" className="scroll-mt-28 py-20 lg:py-28">
      <div className="gutter flex flex-wrap items-end justify-between gap-8">
        <div>
          <div data-anim="fade">
            <Label>What we build</Label>
          </div>
          <h2 data-anim="rise" className="mt-5 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.02] tracking-[-0.04em] text-ink">
            Software for every
            <br />
            stage of growth
          </h2>
        </div>
        <div className="flex gap-2">
          {[
            [-1, ArrowLeft, "Previous", edge.start],
            [1, ArrowRight, "Next", edge.end],
          ].map(([dir, Icon, label, off]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => step(dir)}
              disabled={off}
              className="grid size-12 place-items-center rounded-full bg-ink text-paper transition-all duration-300 hover:scale-105 disabled:bg-mist disabled:text-muted"
            >
              <Icon size={18} strokeWidth={1.8} />
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={track}
        data-lenis-prevent-wheel
        className="gutter mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 [scrollbar-width:none] lg:mt-14"
      >
        {CARDS.map((c, i) => (
          <li key={c.title} data-svc className="w-[82vw] max-w-[360px] shrink-0 snap-start sm:w-[340px]">
            <Link href={c.href} className="group flex h-full flex-col gap-2 rounded-[26px] bg-paper p-2 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(13,13,13,.35)]">
              <div className={cx("rounded-[20px] p-5 pb-6", TONES[i % TONES.length])}>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex flex-wrap gap-1.5">
                    {c.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/85 px-3 py-1 text-[12.5px] text-[#0d0d0d]">
                        {t}
                      </span>
                    ))}
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#0d0d0d] text-[#cff27f] transition-transform duration-500 group-hover:rotate-[20deg]">
                    <c.Icon size={15} strokeWidth={1.8} />
                  </span>
                </div>
                <h3 className="mt-6 max-w-[12ch] font-display text-[30px] leading-[1.02] tracking-[-0.03em]">{c.title}</h3>
                <p className="mt-3 line-clamp-2 text-[14.5px] leading-snug opacity-75">{c.copy}</p>
              </div>
              <div className="relative h-[250px] overflow-hidden rounded-[20px]">
                <Image
                  data-svc-img
                  src={c.photo.src}
                  alt={c.photo.alt || ""}
                  fill
                  sizes="360px"
                  className="object-cover transition-transform duration-700 group-hover:!scale-105"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/25 py-1 pl-4 pr-1 text-[13.5px] text-white ring-1 ring-white/40 backdrop-blur-md">
                  Read more
                  <span className="grid size-7 place-items-center rounded-full bg-white text-[#0d0d0d] transition-transform duration-500 group-hover:translate-x-0.5">
                    <ArrowRight size={13} strokeWidth={2} />
                  </span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
