import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { paths } from "@/lib/routes";
import BookCall from "./BookCall";
import { Button, cx } from "./ui";

/**
 * The menu under "Services": an index in two columns, one line for each
 * service. The line under the pointer lets an arrow in and the others step
 * back. The columns carry the same titles as in the footer.
 */
export default function ServicesPanel({ services, pathname, open, onEnter }) {
  const half = Math.ceil(services.length / 2);
  const columns = [
    { title: "Build", items: services.slice(0, half) },
    { title: "Grow", items: services.slice(half) },
  ];

  return (
    <div
      id="services-panel"
      inert={!open}
      onMouseEnter={onEnter}
      data-open={open || undefined}
      className={cx(
        "edge absolute inset-x-0 top-full hidden pt-2 text-ink transition-[opacity,transform,visibility] duration-500 ease-[var(--ease)] lg:block",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0",
      )}
    >
      <div className="rounded-4xl border border-line bg-paper p-2">
        <div className="group/all grid grid-cols-2 gap-x-10 px-5 pb-4 pt-6 xl:gap-x-16 xl:px-6">
          {columns.map((column, c) => (
            <div key={column.title}>
              <p className="text-[13px] text-muted">{column.title}</p>
              <ul className="mt-3">
                {column.items.map((s, i) => {
                  const here = pathname === paths.service(s.slug);
                  return (
                    <li key={s.slug} className="menu-line border-t border-line" style={{ "--i": i + c * 2 }}>
                      <Link
                        href={paths.service(s.slug)}
                        aria-current={here ? "page" : undefined}
                        className="group relative flex items-center justify-between gap-6 py-[13px] transition-opacity duration-300 hover:opacity-100! group-hover/all:opacity-40"
                      >
                        <ArrowRight
                          size={19}
                          strokeWidth={1.6}
                          aria-hidden="true"
                          className={cx(
                            "absolute left-0 text-accent transition-[opacity,transform] duration-500 ease-[var(--ease)]",
                            !here && "-translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
                          )}
                        />
                        <span
                          className={cx(
                            "font-display text-[1.36rem] leading-[1.15] tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease)]",
                            here ? "translate-x-8" : "group-hover:translate-x-8 group-focus-visible:translate-x-8",
                          )}
                        >
                          {s.name}
                        </span>
                        <span className="text-right text-[13.5px] leading-snug text-muted max-xl:hidden">{s.short}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-8 rounded-3xl bg-mist py-3 pl-5 pr-3 xl:pl-6">
          <p className="font-display text-[1.36rem] leading-none tracking-[-0.03em]">Ten services, one team.</p>
          <div className="flex items-center gap-2.5">
            <p className="mr-3 text-[14px] text-muted max-xl:hidden">Not sure which one you need? Ask us on a free call.</p>
            <BookCall variant="outline">Book a free call</BookCall>
            <Button href={paths.services} variant="ink">
              See all services
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
