import Link from "next/link";
import { X } from "lucide-react";
import { bookingHref, company } from "@/content/company";
import { isWithin, paths } from "@/lib/routes";
import EmailLink from "./EmailLink";
import ThemeToggle from "./ThemeToggle";
import { ArrowSwap, Logo, cx } from "./ui";

const external = company.booking ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** The menu on phones and tablets: one full-screen sheet with everything in it. */
export default function MenuSheet({ items, services, pathname, open, onClose, closeRef }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      className={cx(
        "fixed inset-0 z-[70] flex flex-col bg-[#0b0c10] text-white duration-700 ease-[var(--ease)] lg:hidden",
        // Shown at once when it opens, so the close button can take the focus.
        open ? "visible transition-[clip-path] [clip-path:inset(0_0_0_0)]" : "invisible transition-[clip-path,visibility] [clip-path:inset(0_0_100%_0)]",
      )}
    >
      <div className="gutter flex h-[68px] shrink-0 items-center justify-between">
        <Logo compact onDark />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid size-10 place-items-center rounded-full border border-white/30"
        >
          <X size={17} strokeWidth={1.7} />
        </button>
      </div>

      <div data-lenis-prevent className="gutter flex flex-1 flex-col overflow-y-auto pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-4">
        <nav aria-label="Mobile">
          <ul>
            {[...items, { href: paths.contact, label: "Contact" }].map((item, i) => (
              <li
                key={item.href}
                className={cx(
                  "border-b border-white/12 transition-[transform,opacity] duration-700 ease-[var(--ease)]",
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                )}
                style={{ transitionDelay: open ? `${140 + i * 50}ms` : "0ms" }}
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
  );
}
