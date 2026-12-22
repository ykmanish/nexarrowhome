"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { bookingHref, company } from "@/content/company";
import { getLenis } from "@/lib/motion";
import { isWithin, paths } from "@/lib/routes";
import EmailLink from "./EmailLink";
import ThemeToggle from "./ThemeToggle";
import { Art, ArrowSwap, Logo, cx } from "./ui";

const NAV = [
  { href: paths.services, label: "Services", panel: true },
  { href: paths.work, label: "Playbooks" },
  { href: paths.approach, label: "Process" },
  { href: paths.about, label: "About" },
  { href: paths.insights, label: "Insights" },
];

const external = company.booking ? { target: "_blank", rel: "noopener noreferrer" } : {};

/**
 * The header: logo and pages on the left, theme and call to action on the
 * right, edge to edge. Transparent over a page's opening, glass once the page
 * scrolls, and out of the way while reading down. "Services" opens a panel
 * with all service lines; on phones everything sits in one full-screen sheet.
 * `services` carries only what the menus show, so the full service texts stay
 * out of the browser bundle.
 *
 * Every label sits in a span of its own. Browser translation swaps bare text
 * for elements React does not know, and the dot that comes and goes in front
 * of a label then has nothing left to stand before: the whole page crashed.
 */
export default function Header({ services }) {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [away, setAway] = useState(false);
  const [panel, setPanel] = useState(false);
  const [sheet, setSheet] = useState(false);
  // The panel's pictures are fetched once somebody reaches for the header.
  const [reached, setReached] = useState(false);
  const headRef = useRef(null);
  const closeRef = useRef(null);
  const menuRef = useRef(null);

  // Close both menus when the route changes, during render, so a navigation
  // never paints a frame with the menu still open.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setPanel(false);
    setSheet(false);
    setAway(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      // Ignore the few pixels a trackpad jitters by.
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > 320);
      last = y;
    };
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

  // Freeze the page behind the mobile sheet, and hand focus back afterwards.
  useEffect(() => {
    if (!sheet) return undefined;
    const lenis = getLenis();
    const opener = menuRef.current;
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const behind = document.querySelectorAll(".site-head, #main, footer");
    behind.forEach((el) => (el.inert = true));
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      lenis?.start();
      document.body.style.overflow = prev;
      behind.forEach((el) => (el.inert = false));
      opener?.focus({ preventScroll: true });
    };
  }, [sheet]);

  return (
    <>
      <header
        ref={headRef}
        data-solid={solid || panel || undefined}
        data-away={(away && !panel) || undefined}
        onPointerEnter={() => setReached(true)}
        onMouseLeave={() => setPanel(false)}
        onFocus={() => {
          setAway(false);
          setReached(true);
        }}
        onBlur={(e) => {
          if (!headRef.current?.contains(e.relatedTarget)) setPanel(false);
        }}
        className="site-head fixed inset-x-0 top-0 z-50"
      >
        <div className="site-head-bar">
          <div className="gutter flex h-[68px] items-center justify-between gap-6">
            <div className="flex items-center gap-10 xl:gap-14">
              <Link href={paths.home} aria-label={`${company.short}, home`} className="flex shrink-0 items-center">
                <Logo compact />
              </Link>

              <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
                {NAV.map((item) => {
                  const active = isWithin(pathname, item.href);
                  const common = cx(
                    "relative inline-flex h-[68px] items-center gap-2 text-[14.5px] transition-opacity duration-300",
                    active ? "opacity-100" : "opacity-75 hover:opacity-100",
                  );
                  const dot = active && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />;
                  if (item.panel) {
                    return (
                      <button
                        key={item.href}
                        type="button"
                        onMouseEnter={() => setPanel(true)}
                        onClick={() => setPanel((p) => !p)}
                        aria-expanded={panel}
                        aria-controls="services-panel"
                        className={cx(common, panel && "opacity-100")}
                      >
                        {dot}
                        <span>{item.label}</span>
                        <span className="rounded-full bg-accent px-1.5 py-[3px] text-[10.5px] leading-none text-accent-ink">{services.length}</span>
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
                      {dot}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex shrink-0 items-center gap-2.5" onMouseEnter={() => setPanel(false)}>
              <ThemeToggle className="hidden sm:grid" />
              <Link
                href={paths.contact}
                className="hidden h-9 items-center px-3 text-[14.5px] opacity-75 transition-opacity duration-300 hover:opacity-100 xl:inline-flex"
              >
                Contact
              </Link>
              <a
                href={bookingHref}
                {...external}
                className="group hidden h-9 items-center gap-3 rounded-full pl-4 pr-3.5 text-[14px] transition-colors duration-300 sm:inline-flex"
                style={{ background: "var(--h-fg)", color: "var(--h-bg)" }}
              >
                Book a call
                <ArrowSwap up size={14} />
              </a>
              <button
                ref={menuRef}
                type="button"
                onClick={() => setSheet(true)}
                aria-label="Open menu"
                aria-expanded={sheet}
                className="grid size-10 place-items-center rounded-full border lg:hidden"
                style={{ borderColor: "var(--h-line)" }}
              >
                <Menu size={18} strokeWidth={1.7} />
              </button>
            </div>
          </div>
        </div>

        {/* Services panel */}
        <div
          id="services-panel"
          inert={!panel}
          className={cx(
            "edge absolute inset-x-0 top-full hidden pt-2 text-ink transition-[opacity,transform,visibility] duration-500 ease-[var(--ease)] lg:block",
            panel ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0",
          )}
        >
          <div className="grid grid-cols-[17rem_1fr] gap-2 rounded-4xl border border-line bg-mist p-2">
            <Link
              href={paths.services}
              className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-[#0b0c10] p-6 text-white"
            >
              <span className="text-[13px] text-white/60">What we build</span>
              <span>
                <span className="block font-display text-[1.9rem] leading-[1.05]">Ten services, one team.</span>
                <span className="mt-5 inline-flex items-center gap-3 text-[14px]">
                  <span className="link-line">See all services</span>
                  <ArrowSwap up size={14} />
                </span>
              </span>
            </Link>
            <ul className="grid grid-cols-5 gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={paths.service(s.slug)}
                    aria-current={pathname === paths.service(s.slug) ? "page" : undefined}
                    className="group flex h-full flex-col gap-4 rounded-3xl bg-paper p-3 transition-colors duration-300 hover:bg-stone"
                  >
                    <span className="relative block aspect-[2.1] overflow-hidden rounded-2xl bg-stone">
                      {reached && <Art name={s.art} sizes="220px" className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.06]" />}
                    </span>
                    <span className="px-1.5 pb-1.5">
                      <span className="block text-[15px] leading-tight">{s.name}</span>
                      <span className="mt-1.5 block text-[12.5px] leading-snug text-muted">{s.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {/* Phone and tablet sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!sheet}
        className={cx(
          "fixed inset-0 z-[70] flex flex-col bg-[#0b0c10] text-white duration-700 ease-[var(--ease)] lg:hidden",
          // Shown at once when it opens, so the close button can take the focus.
          sheet ? "visible transition-[clip-path] [clip-path:inset(0_0_0_0)]" : "invisible transition-[clip-path,visibility] [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="gutter flex h-[68px] shrink-0 items-center justify-between">
          <Logo compact onDark />
          <button
            ref={closeRef}
            type="button"
            onClick={() => setSheet(false)}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-full border border-white/30"
          >
            <X size={17} strokeWidth={1.7} />
          </button>
        </div>

        <div data-lenis-prevent className="gutter flex flex-1 flex-col overflow-y-auto pb-8 pt-4">
          <nav aria-label="Mobile">
            <ul>
              {[...NAV, { href: paths.contact, label: "Contact" }].map((item, i) => (
                <li
                  key={item.href}
                  className={cx(
                    "border-b border-white/12 transition-[transform,opacity] duration-700 ease-[var(--ease)]",
                    sheet ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                  )}
                  style={{ transitionDelay: sheet ? `${140 + i * 50}ms` : "0ms" }}
                >
                  <Link href={item.href} className="group flex items-center justify-between py-3.5">
                    <span className="flex items-center gap-3 font-display text-[2.1rem] leading-none">
                      {isWithin(pathname, item.href) && <span aria-hidden="true" className="size-2 rounded-full bg-accent" />}
                      <span>{item.label}</span>
                    </span>
                    <ArrowSwap up size={20} className="text-white/60" />
                  </Link>
                  {item.panel && (
                    <ul className="flex flex-wrap gap-1.5 pb-4">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link href={paths.service(s.slug)} className="inline-flex rounded-full bg-white/10 px-3.5 py-2.5 text-[13.5px] leading-none text-white/85">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-5 pt-10">
            <a href={bookingHref} {...external} className="btn btn-accent group w-full justify-between">
              <span className="relative">Book a free call</span>
              <ArrowSwap className="relative" />
            </a>
            <div className="flex items-center justify-between gap-4 text-[14.5px] text-white/70">
              <EmailLink className="link-line" />
              <span style={{ "--h-fg": "#ffffff", "--h-bg": "#0b0c10", "--h-line": "rgb(255 255 255 / .38)" }}>
                <ThemeToggle />
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
