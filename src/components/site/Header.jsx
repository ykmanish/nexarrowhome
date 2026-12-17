"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { servicePhotos } from "@/content/visuals";
import { isWithin, paths } from "@/lib/routes";
import { getLenis } from "@/lib/motion";
import ThemeToggle from "./ThemeToggle";
import { ArrowChip, Button, Logo, cx } from "./ui";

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
 * Full-width bar: the logo, one soft capsule of text links in the middle,
 * and the contact pill with the theme switch on the right. Transparent at
 * the top of the page, frosted with a hairline once it scrolls.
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
      <header
        ref={headerRef}
        onMouseLeave={() => setPanel(false)}
        onBlur={(e) => {
          if (!headerRef.current?.contains(e.relatedTarget)) setPanel(false);
        }}
        className={cx(
          "sticky top-0 z-50 transition-[background-color,box-shadow] duration-500",
          scrolled || panel ? "bg-paper/85 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : "bg-paper",
        )}
      >
        <div className="gutter flex h-[76px] items-center justify-between gap-6">
          <Link href={paths.home} aria-label={`${company.short} home`} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 rounded-full bg-mist p-1 lg:flex">
            {NAV.map((item) => {
              const active = isWithin(pathname, item.href);
              const common = cx(
                "inline-flex h-9 items-center gap-1 rounded-full px-4 text-[14.5px] transition-colors duration-300",
                active ? "bg-paper text-ink shadow-[0_1px_3px_rgba(13,13,13,.08)]" : "text-ink-soft hover:text-ink",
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
                    className={cx(common, panel && !active && "text-ink")}
                  >
                    {item.label}
                    <ChevronDown size={13} strokeWidth={1.8} className={cx("transition-transform duration-300", panel && "rotate-180")} />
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
              className="group hidden h-11 items-center gap-1.5 rounded-full bg-mist pl-5 pr-4 text-[14.5px] text-ink transition-colors hover:bg-ink hover:text-paper sm:inline-flex"
            >
              Contact us
              <ChevronRight size={15} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <span className="hidden sm:block">
              <ThemeToggle />
            </span>
            <button
              type="button"
              onClick={() => setSheet(true)}
              aria-label="Open menu"
              aria-expanded={sheet}
              className="grid size-11 place-items-center rounded-full bg-mist text-ink transition-colors hover:bg-stone lg:hidden"
            >
              <Menu size={17} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Services panel: four photo tiles beside a lime introduction. */}
        <div
          className={cx(
            "gutter absolute inset-x-0 top-full hidden pb-4 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:block",
            panel ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0",
          )}
        >
          <div className="grid grid-cols-[1fr_3fr] gap-3 rounded-[24px] bg-paper p-3 shadow-[0_40px_90px_-40px_rgba(13,13,13,.5)] ring-1 ring-line">
            <div className="flex flex-col justify-between rounded-[18px] bg-lime p-6 text-lime-ink">
              <div>
                <p className="text-[13.5px] text-lime-ink/65">What we do</p>
                <p className="mt-4 font-display text-[30px] leading-[1.02] tracking-[-0.03em]">Four disciplines, one team.</p>
              </div>
              <Link href={paths.services} className="group mt-8 inline-flex items-center gap-3 text-[15px]">
                All services
                <ArrowChip className="bg-lime-ink text-lime" size="size-8" />
              </Link>
            </div>
            <ul className="grid grid-cols-4 gap-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={paths.service(s.slug)}
                    className="group relative flex h-[230px] flex-col justify-between overflow-hidden rounded-[18px] p-4 text-white"
                  >
                    <Image
                      src={servicePhotos[s.slug].src}
                      alt=""
                      fill
                      sizes="280px"
                      className="-z-10 object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                    />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="flex justify-end">
                      <span className="grid size-8 place-items-center rounded-full bg-white text-[#0d0d0d] transition-all duration-500 group-hover:rotate-45 group-hover:bg-lime">
                        <ArrowUpRight size={14} strokeWidth={1.8} />
                      </span>
                    </span>
                    <span>
                      <span className="block font-display text-[21px] leading-tight tracking-[-0.02em]">{s.name}</span>
                      <span className="mt-1 block text-[13.5px] opacity-80">{s.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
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
        <div className="gutter flex h-[76px] shrink-0 items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={() => setSheet(false)}
            aria-label="Close menu"
            className="grid size-11 place-items-center rounded-full bg-mist text-ink"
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
                    {isWithin(pathname, item.href) && <span className="size-2 rounded-full bg-lime-deep" />}
                    {item.label}
                  </span>
                  <ArrowUpRight size={18} strokeWidth={1.6} className="text-muted" />
                </Link>
                {item.panel && (
                  <ul className="-mt-1 grid grid-cols-2 gap-2 pb-4">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link href={paths.service(s.slug)} className="block rounded-full bg-mist px-4 py-2.5 text-[14px] text-ink-soft">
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
