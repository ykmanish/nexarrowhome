"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { company } from "@/content/company";
import { getLenis } from "@/lib/motion";
import { isWithin, v2 } from "@/lib/routes";
import { THEME_KEY } from "@/components/site/ThemeToggle";
import { Logo, cx } from "@/components/site/ui";

const NAV = [
  { href: v2.services, label: "Services" },
  { href: v2.work, label: "Playbooks" },
  { href: v2.approach, label: "Approach" },
  { href: v2.about, label: "About" },
  { href: v2.insights, label: "Insights" },
  { href: v2.contact, label: "Contact" },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.classList.contains("dark") ? "light" : "dark";
  root.classList.toggle("dark", next === "dark");
  root.style.colorScheme = next;
  try {
    window.localStorage.setItem(THEME_KEY, next);
  } catch {
    // Best-effort; private modes may refuse storage.
  }
}

/**
 * A quiet bar, as in the reference: the logo, small centred links, and a soft
 * pill with a dark arrow. It sits on the canvas and gains a blur and a
 * hairline once the page moves.
 */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 px-5 transition-[background-color,box-shadow] duration-500 md:px-8 lg:px-12 xl:px-16",
          scrolled ? "bg-canvas/80 shadow-[0_1px_0_var(--line)] backdrop-blur-md" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1920px] items-center justify-between gap-6">
          <Link href={v2.home} aria-label={`${company.short} home`} className="shrink-0">
            <Logo className="[&_img]:h-[14px] [&_img]:w-auto [&_svg]:size-7" />
          </Link>

          <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex">
            {NAV.map((item) => {
              const active = isWithin(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cx("relative text-[13px] transition-colors xl:text-[14px]", active ? "text-ink" : "text-ink-soft hover:text-ink")}
                >
                  {item.label}
                  {active && <span aria-hidden="true" className="absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-signal" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light and dark theme"
              className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-ink/[.06]"
            >
              <Moon size={16} strokeWidth={1.8} className="dark:hidden" />
              <Sun size={16} strokeWidth={1.8} className="hidden dark:block" />
            </button>
            <a
              href={company.booking || v2.contact}
              target={company.booking ? "_blank" : undefined}
              rel={company.booking ? "noopener noreferrer" : undefined}
              className="group hidden items-center gap-2.5 rounded-full bg-ink/[.07] py-1 pl-4 pr-1 text-[12.5px] text-ink transition-colors hover:bg-ink/[.11] sm:inline-flex dark:bg-white/10 dark:hover:bg-white/15"
            >
              Book a call
              <span className="grid size-7 place-items-center rounded-full bg-ink text-paper">
                <ArrowUpRight size={13} strokeWidth={2} className="transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid size-9 place-items-center rounded-full bg-ink/[.07] text-ink lg:hidden dark:bg-white/10"
            >
              <Menu size={17} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-canvas px-5 pb-8 pt-4">
          <div className="flex h-[52px] items-center justify-between">
            <Logo />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-10 place-items-center rounded-full bg-card text-ink ring-1 ring-line">
              <X size={18} strokeWidth={1.8} />
            </button>
          </div>
          <nav aria-label="Menu" className="mt-10 flex flex-col">
            {[{ href: v2.home, label: "Home" }, ...NAV].map((item, i) => (
              <Link key={item.href} href={item.href} className="flex items-baseline justify-between border-b border-line py-4 font-display text-[30px] leading-none tracking-[-0.03em] text-ink">
                {item.label}
                <span className="text-[12px] tabular-nums text-muted">({String(i + 1).padStart(2, "0")})</span>
              </Link>
            ))}
          </nav>
          <a
            href={company.booking || v2.contact}
            target={company.booking ? "_blank" : undefined}
            rel={company.booking ? "noopener noreferrer" : undefined}
            className="mt-auto flex items-center justify-between rounded-full bg-signal py-2 pl-6 pr-2 text-[15px] text-white"
          >
            Book a call
            <span className="grid size-11 place-items-center rounded-full bg-white text-[#111]">
              <ArrowUpRight size={18} strokeWidth={2} />
            </span>
          </a>
        </div>
      )}
    </>
  );
}
