import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { services } from "@/content/services";
import { servicePhotos } from "@/content/visuals";
import { paths } from "@/lib/routes";
import { SectionHead, cx } from "@/components/site/ui";

/**
 * The four services as tall photo cards. On wide screens the row behaves like
 * an accordion: the first card is open until the pointer picks another, and
 * the open card shows its tags. The cards rise in one after another.
 */
export default function ServiceCards() {
  return (
    <section id="services" className="gutter scroll-mt-28 py-20 lg:py-28">
      <SectionHead
        label="Services"
        lead="Four disciplines,"
        tail="one accountable team."
        intro="Strategy, build, AI and cloud under one roof, so a decision in one layer never quietly breaks another."
      />

      <div
        data-anim="card"
        data-stagger
        className="group/row mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:flex lg:h-[560px]"
      >
        {services.map((s, i) => (
          <Link
            key={s.slug}
            href={paths.service(s.slug)}
            className={cx(
              "group relative flex h-[460px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-5 text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] lg:h-full lg:min-w-0 lg:flex-1",
              i === 0 ? "lg:flex-[1.9] lg:group-hover/row:flex-1 lg:hover:!flex-[1.9]" : "lg:hover:!flex-[1.9]",
            )}
          >
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <Image
                src={servicePhotos[s.slug].src}
                alt={servicePhotos[s.slug].alt}
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
              />
            </div>
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/20 to-black/5" />

            <div className="flex items-start justify-between gap-3">
              <div
                className={cx(
                  "flex flex-wrap gap-1.5 transition-opacity duration-500",
                  i === 0 ? "lg:opacity-100 lg:group-hover/row:opacity-0 lg:group-hover:!opacity-100" : "lg:opacity-0 lg:group-hover:opacity-100",
                )}
              >
                {s.tags.slice(0, 3).map((t) => (
                  <span key={t} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-lime/80 px-2.5 py-0.5 text-[12.5px] text-lime">
                    <span className="size-1.5 rounded-full bg-lime" />
                    {t}
                  </span>
                ))}
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#0d0d0d] transition-colors duration-500 group-hover:bg-lime">
                <ArrowUpRight size={16} strokeWidth={1.8} className="transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </div>

            <div>
              <p className="font-display text-[clamp(1.9rem,2.6vw,2.6rem)] leading-[1] tracking-[-0.03em]">{s.name}</p>
              <p className="mt-3 line-clamp-2 max-w-[38ch] text-[13.5px] leading-relaxed text-white/75">{s.copy}</p>
              <span className="mt-5 flex items-center justify-between rounded-full bg-white px-5 py-3 text-[12.5px] uppercase tracking-[0.08em] text-[#0d0d0d] transition-colors duration-500 group-hover:bg-lime">
                Explore service
                <ChevronRight size={15} strokeWidth={1.8} className="transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
