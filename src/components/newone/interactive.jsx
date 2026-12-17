"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { cx } from "@/components/site/ui";

/**
 * The use-case rail, after the reference's card row: photo cards with a
 * coloured panel at the foot, scrolling sideways, the last one cut off by
 * the edge so it reads as "more this way". Arrows page through it.
 */
export function UseCaseRail({ items }) {
  const rail = useRef(null);
  const page = (dir) => {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="mb-6 flex justify-end gap-2">
        {[
          [-1, ArrowLeft, "Previous"],
          [1, ArrowRight, "Next"],
        ].map(([dir, A, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => page(dir)}
            aria-label={label}
            className="grid size-11 place-items-center rounded-full bg-(--n1-sage) text-(--n1-ink) ring-1 ring-(--n1-line) transition-colors hover:bg-(--n1-lime)"
          >
            <A size={18} />
          </button>
        ))}
      </div>
      <div ref={rail} className="n1-rail -mr-5 flex gap-4 overflow-x-auto pr-5 md:-mr-10 md:pr-10">
        {items.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group relative flex w-[78vw] max-w-[320px] shrink-0 flex-col overflow-hidden rounded-[24px] sm:w-[300px]"
          >
            <div className="relative aspect-[4/3.4] overflow-hidden">
              <Image
                src={c.photo.src}
                alt={c.photo.alt}
                fill
                sizes="320px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[12px] text-(--n1-ink) backdrop-blur">
                {c.sector}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5" style={{ background: c.panel.bg, color: c.panel.fg }}>
              <p className="text-[20px] leading-[1.15] tracking-[-0.02em]">{c.title}</p>
              <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: c.panel.sub }}>
                {c.summary}
              </p>
              <span className="mt-auto flex items-center gap-1.5 pt-5 text-[13.5px]">
                Read the playbook
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Questions as an accordion; one open at a time. */
export function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-(--n1-line) rounded-[28px] bg-white px-6 ring-1 ring-(--n1-line) md:px-8">
      {items.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div key={q} data-open={isOpen}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-[17px] tracking-[-0.01em]"
              >
                {q}
                <span
                  className={cx(
                    "grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300",
                    isOpen ? "rotate-45 bg-(--n1-forest) text-(--n1-lime)" : "bg-(--n1-sage) text-(--n1-ink)",
                  )}
                >
                  <Plus size={17} />
                </span>
              </button>
            </h3>
            <div className="n1-faq-body">
              <div>
                <p className="max-w-[640px] pb-6 text-[15px] leading-relaxed text-(--n1-soft)">{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
