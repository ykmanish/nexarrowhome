"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, ChevronRight, Code2, Menu, X } from "lucide-react";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { isWithin, paths } from "@/lib/routes";
import { getLenis } from "@/lib/motion";
import ThemeToggle from "./ThemeToggle";
import { SERVICE_ICONS } from "./serviceIcons";
import { ArrowChip, Button, Logo, StarRing, cx } from "./ui";

const NAV = [
  { href: paths.home, label: "Home" },
  { href: paths.services, label: "Services", panel: true },
  { href: paths.work, label: "Playbooks" },
  { href: paths.approach, label: "Approach" },
  { href: paths.about, label: "About" },
  { href: paths.insights, label: "Insights" },
];

const MOBILE_NAV = [...NAV, { href: paths.partners, label: "Partners" }, { href: paths.contact, label: "Contact" }];

/**
 * A slim navy utility bar with the company facts, then the main bar: the
 * logo, plain text links with an EU-blue underline for the current page, and
 * the contact button with the theme switch. The bar sticks and frosts once
 * the page scrolls.
 */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState(false);
  const [sheet, setSheet] = useState(false);
  const headerRef = useRef(null);

  // Close both menus when the route changes, during render, so a navigation
  // never paints a frame with the menu still open.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setPanel(false);
    setSheet(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setPanel(false);
      setSheet(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Freeze the page behind the mobile sheet.
  useEffect(() => {
    if (!sheet) return undefined;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = prev;
    };
  }, [sheet]);

  return (
    <>
      {/* Utility bar: the facts a European buyer checks first. */}
      <div className="gutter hidden h-9 items-center justify-between bg-night text-[12.5px] text-white/75 md:flex">
        <p className="flex items-center gap-2.5">
          <StarRing className="size-4 text-gold" strokeWidth={2.4} />
          <span>
            EU-registered software company · {company.city} · Reg.{" "}
            <a href={company.registerUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-2 hover:text-white">
              {company.registry}
            </a>
          </span>
        </p>
        <p className="flex items-center gap-5">
          <span>Replies {company.reply}</span>
          <a href={`mailto:${company.email}`} className="hover:text-white">
            {company.email}
          </a>
        </p>
      </div>

      <header
        ref={headerRef}
        onMouseLeave={() => setPanel(false)}
        onBlur={(e) => {
          if (!headerRef.current?.contains(e.relatedTarget)) setPanel(false);
        }}
        className={cx(
          "sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-500",
          scrolled || panel
            ? "border-line bg-paper/95 shadow-[0_8px_24px_-20px_rgba(7,29,82,.45)] backdrop-blur-xl"
            : "border-line bg-paper",
        )}
      >
        <div className="gutter flex h-[72px] items-center justify-between gap-6">
          <Link href={paths.home} aria-label={`${company.short} home`} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden h-full items-stretch gap-1 lg:flex">
            {NAV.map((item) => {
              const active = isWithin(pathname, item.href);
              const common = cx(
                "relative inline-flex items-center gap-1 px-3.5 text-[15px] transition-colors duration-300",
                "after:absolute after:inset-x-3.5 after:bottom-0 after:h-[3px] after:origin-left after:bg-accent after:transition-transform after:duration-300 dark:after:bg-gold",
                active ? "text-ink after:scale-x-100" : "text-ink-soft after:scale-x-0 hover:text-ink hover:after:scale-x-100",
              );
              if (item.panel) {
                return (
                  <button
                    key={item.href}
                    type="button"
                    onMouseEnter={() => setPanel(true)}
                    onFocus={() => setPanel(true)}
                    onClick={() => setPanel((p) => !p)}
                    aria-expanded={panel}
                    className={cx(common, panel && "text-ink after:scale-x-100")}
                  >
                    {item.label}
                    <ChevronDown size={14} strokeWidth={1.8} className={cx("transition-transform duration-300", panel && "rotate-180")} />
                  </button>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setPanel(false)}
                  aria-current={active ? "page" : undefined}
                  className={common}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2" onMouseEnter={() => setPanel(false)}>
            <Link
              href={paths.contact}
              className="group hidden h-11 items-center gap-2 rounded-md bg-accent px-5 text-[15px] font-medium text-accent-ink transition-colors hover:bg-accent-deep sm:inline-flex"
            >
              Contact us
              <ChevronRight size={15} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <span className="hidden sm:block">
              <ThemeToggle />
            </span>
            <button
              type="button"
              onClick={() => setSheet(true)}
              aria-label="Open menu"
              aria-expanded={sheet}
              className="grid size-11 place-items-center rounded-md border border-line-strong text-ink transition-colors hover:border-accent lg:hidden"
            >
              <Menu size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Services panel: an introduction on EU blue beside the four service lines. */}
        <div
          className={cx(
            "absolute inset-x-0 top-full hidden border-b border-line bg-paper shadow-[0_30px_60px_-30px_rgba(7,29,82,.35)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] lg:block",
            panel ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
          )}
        >
          <div className="gutter grid grid-cols-[1fr_3fr] gap-8 py-8">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-lg bg-accent p-7 text-accent-ink dark:bg-night-2 dark:text-white">
              <StarRing className="pointer-events-none absolute -bottom-16 -right-16 size-56 text-white/15" />
              <div className="relative">
                <p className="text-[12.5px] uppercase tracking-[0.18em] text-white/70">What we do</p>
                <p className="mt-4 font-display text-[28px] leading-[1.08] tracking-[-0.02em]">Four disciplines, one team.</p>
              </div>
              <Link href={paths.services} className="group relative mt-8 inline-flex items-center gap-3 text-[15px] font-medium">
                All services
                <ArrowChip className="bg-white text-[#003399]" size="size-8" />
              </Link>
            </div>
            <ul className="grid grid-cols-4 gap-4">
              {services.map((s) => {
                const Icon = SERVICE_ICONS[s.slug] || Code2;
                return (
                  <li key={s.slug}>
                    <Link
                      href={paths.service(s.slug)}
                      className="group flex h-full flex-col rounded-lg border border-line p-5 transition-colors duration-300 hover:border-accent hover:bg-mist dark:hover:border-eu"
                    >
                      <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-accent dark:text-eu">
                        <Icon size={18} strokeWidth={1.7} />
                      </span>
                      <span className="mt-6 block font-display text-[19px] leading-tight tracking-[-0.015em] text-ink">{s.name}</span>
                      <span className="mt-1.5 block text-[14px] leading-snug text-muted">{s.short}</span>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-medium text-accent dark:text-eu">
                        Learn more
                        <ArrowUpRight size={14} strokeWidth={2} className="transition-transform duration-300 group-hover:rotate-45" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!sheet}
        className={cx(
          "fixed inset-0 z-[70] flex flex-col bg-paper transition-[opacity,visibility] duration-300 lg:hidden",
          sheet ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="gutter flex h-[72px] shrink-0 items-center justify-between border-b border-line">
          <Logo />
          <button
            type="button"
            onClick={() => setSheet(false)}
            aria-label="Close menu"
            className="grid size-11 place-items-center rounded-md border border-line-strong text-ink"
          >
            <X size={17} strokeWidth={1.8} />
          </button>
        </div>

        <div data-lenis-prevent className="gutter flex flex-1 flex-col overflow-y-auto pb-8">
          <nav aria-label="Mobile" className="mt-2 border-t border-line">
            {MOBILE_NAV.map((item, i) => (
              <div
                key={item.href}
                className={cx("border-b border-line transition-all duration-500", sheet ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}
                style={{ transitionDelay: sheet ? `${60 + i * 40}ms` : "0ms" }}
              >
                <Link href={item.href} className="flex items-center justify-between py-4">
                  <span
                    className={cx(
                      "flex items-center gap-3 font-display text-[28px] leading-none tracking-[-0.02em]",
                      isWithin(pathname, item.href) ? "text-ink" : "text-ink-soft",
                    )}
                  >
                    {isWithin(pathname, item.href) && <span className="gold-rule" />}
                    {item.label}
                  </span>
                  <ArrowUpRight size={18} strokeWidth={1.6} className="text-muted" />
                </Link>
                {item.panel && (
                  <ul className="-mt-1 grid grid-cols-2 gap-2 pb-4">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link href={paths.service(s.slug)} className="block rounded-md bg-mist px-4 py-2.5 text-[14px] text-ink-soft">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-auto space-y-4 pt-10">
            <Button href={`${paths.contact}#book`} variant="ink" className="w-full justify-between">
              Book a call
            </Button>
            <div className="flex items-center justify-between gap-4">
              <a href={`mailto:${company.email}`} className="text-[15px] text-ink-soft">
                {company.email}
              </a>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
