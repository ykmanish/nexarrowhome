"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { ScrollTrigger } from "@/lib/motion";
import { cx } from "./ui";

/**
 * Disclosure list: plain rows, where the open one turns into a white card, as
 * in the reference. `on="card"` is for a list that already sits on a white
 * card, where the open row takes the page colour instead.
 *
 * `items` are { title, body } where body may be any server-rendered node.
 */
export default function Accordion({ items, defaultOpen = 0, on = "page", className = "" }) {
  const [open, setOpen] = useState(defaultOpen);
  const uid = useId();

  const toggle = (i) => {
    setOpen((cur) => (cur === i ? -1 : i));
    // Content below moves once the height transition ends; re-measure then.
    window.setTimeout(() => ScrollTrigger.refresh(), 620);
  };

  return (
    <div className={className}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `${uid}-${i}`;
        return (
          <div
            key={item.title}
            data-open={isOpen}
            className={cx(
              "rounded-3xl transition-colors duration-500 ease-[var(--ease)]",
              isOpen ? (on === "card" ? "bg-mist" : "bg-paper") : "bg-transparent",
            )}
          >
            <h3>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={id}
                className="group flex w-full items-center justify-between gap-6 px-5 py-5 text-left md:px-6"
              >
                <span className="font-display text-[clamp(1.12rem,1.35vw,1.5rem)] leading-snug tracking-[-0.02em]">{item.title}</span>
                <Plus
                  size={19}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={cx("shrink-0 transition-transform duration-500 ease-[var(--ease)]", isOpen ? "rotate-[135deg]" : "group-hover:rotate-90")}
                />
              </button>
            </h3>
            <div id={id} role="region" aria-label={item.title} className="disclosure" inert={!isOpen}>
              <div>
                <div className="max-w-[46rem] px-5 pb-6 text-[16px] leading-relaxed text-ink-soft md:px-6">{item.body}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
