"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "@/components/site/ui";
import { FEATURES } from "./data";
import { Phone } from "./Phone";
import { Button, Icon } from "./ui";

/**
 * The four service lines as tabs, after the reference's feature band: copy on
 * the left, a lime panel with the phone in the middle, a photo card on the
 * right. The header's service links switch the tab through an "n1:service"
 * event; a #service-<slug> hash on load does the same.
 */
export default function FeatureTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const [ink, setInk] = useState({ x: 0, w: 0 });

  useEffect(() => {
    const pick = (slug) => {
      const i = FEATURES.findIndex((f) => f.slug === slug);
      if (i >= 0) setActive(i);
    };
    const onPick = (e) => pick(e.detail);
    const fromHash = () => pick(window.location.hash.replace("#service-", ""));
    fromHash();
    window.addEventListener("n1:service", onPick);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener("n1:service", onPick);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const el = tabRefs.current[active];
      if (el) setInk({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const onKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + FEATURES.length) % FEATURES.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const f = FEATURES[active];

  return (
    <div>
      <div className="n1-rail relative -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" style={{ scrollSnapType: "none" }}>
        <div role="tablist" aria-label="Services" onKeyDown={onKey} className="relative mx-auto flex w-max min-w-full justify-center border-b border-(--n1-line)">
          {FEATURES.map((item, i) => (
            <button
              key={item.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`tab-${item.slug}`}
              aria-selected={i === active}
              aria-controls="feature-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={cx(
                "flex items-center gap-2 px-4 pt-2 pb-4 text-[15px] whitespace-nowrap transition-colors md:px-7",
                i === active ? "text-(--n1-ink)" : "text-(--n1-muted) hover:text-(--n1-ink)",
              )}
            >
              <Icon name={item.icon} size={16} className={i === active ? "text-(--n1-pine)" : ""} />
              {item.tab}
            </button>
          ))}
          <span
            aria-hidden="true"
            className="n1-tab-ink absolute bottom-[-1px] left-0 h-[2px] rounded-full bg-(--n1-ink)"
            style={{ width: ink.w, transform: `translateX(${ink.x}px)` }}
          />
        </div>
      </div>

      <div
        key={f.slug}
        id="feature-panel"
        role="tabpanel"
        aria-labelledby={`tab-${f.slug}`}
        className="n1-swap mt-12 grid items-center gap-8 md:mt-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-10"
      >
        {/* copy */}
        <div className="max-w-[440px]">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] tracking-[0.14em] text-(--n1-muted) uppercase">
            {f.eyebrow.map((e, i) => (
              <span key={e} className="flex items-center gap-2">
                {i > 0 && <span className="size-1 rounded-full bg-(--n1-muted)/60" />}
                {e}
              </span>
            ))}
          </p>
          <h3 className="mt-4 text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.08] tracking-[-0.03em] text-balance">{f.title}</h3>
          <p className="mt-4 text-[15.5px] leading-relaxed text-(--n1-soft)">{f.copy}</p>
          <ul className="mt-6 space-y-2.5">
            {f.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[14.5px]">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-(--n1-lime)">
                  <Icon name="check" size={11} strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Button href={f.href} tone="dark" className="mt-8" icon="arrow">
            {f.cta}
          </Button>
        </div>

        {/* lime panel with the phone */}
        <div className="relative">
          <div className="relative h-[460px] overflow-hidden rounded-[32px] bg-(--n1-lime) md:h-[500px]">
            <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_100%,rgba(255,255,255,.55),transparent_70%)]" />
            <div className="absolute top-10 left-1/2 -translate-x-1/2">
              <Phone screen={f.screen} scale={0.84} />
            </div>
          </div>
          <div className="absolute bottom-8 left-3 w-[250px] rounded-[18px] bg-white p-3.5 shadow-[0_24px_50px_-18px_rgba(0,0,0,.35)] ring-1 ring-black/5 md:-left-8">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-(--n1-forest) text-(--n1-lime)">
                <Icon name={f.toast.icon} size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px]">{f.toast.title}</span>
                <span className="block truncate text-[12.5px] text-(--n1-muted)">{f.toast.note}</span>
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-(--n1-line) pt-3">
              <span className="text-[12px] text-(--n1-muted)">Just now</span>
              <span className="rounded-full bg-(--n1-forest) px-3 py-1 text-[12px] text-white">{f.toast.action}</span>
            </div>
          </div>
        </div>

        {/* photo card */}
        <div className="relative mx-auto aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-[28px] lg:max-w-none">
          <Image src={f.photo.src} alt={f.photo.alt} fill sizes="(min-width: 1024px) 26vw, 340px" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,23,15,.15)_0%,rgba(7,23,15,.55)_100%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center text-white">
            <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] ring-1 ring-white/25 backdrop-blur">{f.overlay.chip}</span>
            <p className="mt-3 text-[34px] leading-none tracking-[-0.035em]">{f.overlay.value}</p>
            <span className="mt-4 rounded-full bg-white px-4 py-1.5 text-[13px] text-(--n1-ink)">{f.overlay.pill}</span>
          </div>
          <div className="absolute right-3 bottom-3 left-3 flex items-center gap-2.5 rounded-[16px] bg-white/92 px-3.5 py-3 text-[12.5px] text-(--n1-ink) backdrop-blur">
            <Icon name="shield" size={16} className="shrink-0 text-(--n1-pine)" />
            {f.overlay.foot}
          </div>
        </div>
      </div>
    </div>
  );
}
