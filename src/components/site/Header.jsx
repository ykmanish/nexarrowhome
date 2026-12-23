"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { bookingHref, company } from "@/content/company";
import { coverBars, pageRunsUnder } from "@/lib/bars";
import { getLenis } from "@/lib/motion";
import { isWithin, paths } from "@/lib/routes";
import MenuSheet from "./MenuSheet";
import ServicesPanel from "./ServicesPanel";
import ThemeToggle from "./ThemeToggle";
import { ArrowSwap, Logo, cx } from "./ui";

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
 * scrolls, and out of the way while reading down. On small screens it takes
 * the colour of the browser's bar instead, which is the opening's own while
 * the opening is there (`data-over`; lib/bars.js looks after both).
 * "Services" opens a panel with all service lines; on phones everything sits
 * in one full-screen sheet.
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
  const [ready, setReady] = useState(false);
  const timer = useRef(0);
  const onButton = useRef(false);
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

  // The closed menus join once the page stands. Written into the page itself
  // they come before its heading, which then takes one more round trip to
  // reach a reader far from the server. The footer carries the same links.
  useEffect(() => {
    const join = () => setReady(true);
    if (!window.requestIdleCallback) {
      const wait = window.setTimeout(join, 500);
      return () => window.clearTimeout(wait);
    }
    const idle = window.requestIdleCallback(join, { timeout: 2000 });
    return () => window.cancelIdleCallback(idle);
  }, []);

  /** Opens or closes the panel a moment later, so a pointer that only passes by changes nothing. */
  const turnPanel = (open, after) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPanel(open), after);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(pageRunsUnder());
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
    coverBars(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const behind = document.querySelectorAll(".site-head, #main, footer");
    behind.forEach((el) => (el.inert = true));
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      lenis?.start();
      coverBars(false);
      document.body.style.overflow = prev;
      behind.forEach((el) => (el.inert = false));
      opener?.focus({ preventScroll: true });
    };
  }, [sheet]);

  return (
    <>
      <header
        ref={headRef}
        data-over=""
        data-solid={solid || panel || undefined}
        data-away={(away && !panel) || undefined}
        onMouseLeave={() => turnPanel(false, 240)}
        onFocus={() => setAway(false)}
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
                        onPointerEnter={(e) => {
                          onButton.current = e.pointerType === "mouse";
                          if (onButton.current) turnPanel(true, 60);
                        }}
                        onPointerLeave={() => {
                          onButton.current = false;
                        }}
                        onClick={() => {
                          // A mouse has opened it already by getting here: a click must not shut it again.
                          const keep = onButton.current;
                          window.clearTimeout(timer.current);
                          setPanel((p) => keep || !p);
                        }}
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
                      onMouseEnter={() => turnPanel(false, 200)}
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

            <div className="flex shrink-0 items-center gap-2.5" onMouseEnter={() => turnPanel(false, 200)}>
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

        {(ready || panel) && (
          <ServicesPanel services={services} pathname={pathname} open={panel} onEnter={() => window.clearTimeout(timer.current)} />
        )}
      </header>

      {(ready || sheet) && (
        <MenuSheet items={NAV} services={services} pathname={pathname} open={sheet} onClose={() => setSheet(false)} closeRef={closeRef} />
      )}
    </>
  );
}
