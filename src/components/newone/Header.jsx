"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cx } from "@/components/site/ui";
import { BOOK_HREF, MAIL_HREF, NAV } from "./data";
import { BrandMark, Button, Icon } from "./ui";

/** Tells the feature tabs which service to show (see FeatureTabs). */
function pickService(slug) {
  window.dispatchEvent(new CustomEvent("n1:service", { detail: slug }));
}

function Brand() {
  return (
    <Link href="/newone" className="flex items-center gap-2.5" aria-label="Nexarrow, back to top">
      <BrandMark className="size-[30px]" />
      <Image src="/brand/wordmark-white.png" alt="" width={108} height={15} priority />
    </Link>
  );
}

/** A hover / focus dropdown for the desktop bar. */
function Dropdown({ label, children, wide = false }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);
  const show = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };
  return (
    <div
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && hide()}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={show}
        className="flex items-center gap-1 rounded-full px-3.5 py-2 text-[14.5px] text-white/80 transition-colors hover:text-white"
      >
        {label}
        <ChevronDown size={15} className={cx("transition-transform duration-300", open && "rotate-180")} />
      </button>
      <div
        className={cx(
          "absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3 transition-all duration-300",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div
          className={cx(
            "rounded-[22px] bg-white p-2.5 text-(--n1-ink) shadow-[0_30px_60px_-20px_rgba(0,0,0,.45)] ring-1 ring-black/5",
            wide ? "grid w-[560px] grid-cols-2 gap-1" : "w-[300px]",
          )}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function MenuItem({ href, onClick, icon, name, note }) {
  return (
    <Link href={href} onClick={onClick} className="flex items-start gap-3 rounded-[16px] p-3 transition-colors hover:bg-(--n1-sage)">
      {icon && (
        <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-(--n1-lime)">
          <Icon name={icon} size={18} />
        </span>
      )}
      <span>
        <span className="block text-[14.5px]">{name}</span>
        <span className="mt-0.5 block text-[13px] leading-snug text-(--n1-muted)">{note}</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
      <div
        className={cx(
          "mx-auto flex h-[64px] max-w-[1240px] items-center justify-between rounded-full pr-2.5 pl-5 transition-all duration-500",
          scrolled || open
            ? "bg-(--n1-forest)/85 shadow-[0_18px_40px_-18px_rgba(0,0,0,.55)] ring-1 ring-white/10 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <Brand />

        <nav className="hidden items-center lg:flex" aria-label="Main">
          <Dropdown label="Services" wide>
            {NAV.services.map((s) => (
              <MenuItem key={s.slug} href="#services" onClick={() => pickService(s.slug)} icon={s.icon} name={s.name} note={s.note} />
            ))}
          </Dropdown>
          <Link href="#use-cases" className="rounded-full px-3.5 py-2 text-[14.5px] text-white/80 transition-colors hover:text-white">
            Use cases
          </Link>
          <Dropdown label="Resources">
            {NAV.resources.map((r) => (
              <MenuItem key={r.href} href={r.href} name={r.name} note={r.note} />
            ))}
          </Dropdown>
          <Link href="#pricing" className="rounded-full px-3.5 py-2 text-[14.5px] text-white/80 transition-colors hover:text-white">
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button href={MAIL_HREF} tone="ghost" size="sm" className="max-sm:hidden">
            Email us
          </Button>
          <Button href={BOOK_HREF} tone="lime" size="sm" className="max-[360px]:hidden">
            Book a call
          </Button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cx(
          "mx-auto mt-2 max-w-[1240px] origin-top overflow-hidden rounded-[28px] bg-(--n1-forest) text-white ring-1 ring-white/10 transition-all duration-500 lg:hidden",
          open ? "visible max-h-[80vh] opacity-100" : "invisible max-h-0 opacity-0",
        )}
      >
        <div className="max-h-[80vh] overflow-y-auto p-5" data-lenis-prevent>
          <p className="px-1 text-[12px] tracking-[0.12em] text-white/45 uppercase">Services</p>
          <div className="mt-2 grid gap-1 sm:grid-cols-2">
            {NAV.services.map((s) => (
              <Link
                key={s.slug}
                href="#services"
                onClick={() => {
                  pickService(s.slug);
                  setOpen(false);
                }}
                className="flex items-center gap-3 rounded-[16px] p-2.5 hover:bg-white/8"
              >
                <span className="grid size-9 place-items-center rounded-[11px] bg-(--n1-lime) text-(--n1-ink)">
                  <Icon name={s.icon} size={17} />
                </span>
                <span className="text-[15px]">{s.name}</span>
              </Link>
            ))}
          </div>
          <div className="mt-4 grid gap-1 border-t border-white/10 pt-4">
            {[["#use-cases", "Use cases"], ["#pricing", "Pricing"], ["#faq", "Questions"], ...NAV.resources.map((r) => [r.href, r.name])].map(
              ([href, label]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-[14px] px-2.5 py-2.5 text-[16px] hover:bg-white/8">
                  {label}
                </Link>
              ),
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-5">
            <Button href={BOOK_HREF} tone="lime" className="flex-1">
              Book a call
            </Button>
            <Button href={MAIL_HREF} tone="ghost" className="flex-1">
              Email us
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
