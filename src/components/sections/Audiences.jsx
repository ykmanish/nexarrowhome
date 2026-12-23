import Link from "next/link";
import { audiences } from "@/content/company";
import { ArrowSwap, CardDevice, Chip, GROUND_TEXT, Ground, SectionHead, Section, cx } from "@/components/site/ui";

const LOOK = [
  { ground: "orange", sprite: "web", size: "w-[99%]" },
  { ground: "green", sprite: "mobile", size: "w-[96%]" },
  { ground: "lime", sprite: "shop", size: "w-[99%]" },
];

/**
 * Who we usually work for, in their own words. Three tall cards side by side;
 * the one under the pointer takes more room and the others give way.
 */
export default function Audiences({ label = "Who we help" }) {
  return (
    <Section className="pb-10 md:pb-14 lg:pb-16">
      <SectionHead
        label={label}
        lead="Does one of {phone} these"
        tail="sound like you."
        intro="Most projects begin with one of three sentences. If yours is different, tell us anyway."
      />
      <ul className="-mx-2.5 mt-10 flex flex-col gap-3 md:-mx-5 md:gap-5 lg:mt-16 lg:h-[min(80vh,720px)] lg:flex-row">
        {audiences.map((a, i) => {
          const { ground, sprite, size } = LOOK[i % LOOK.length];
          const dark = GROUND_TEXT[ground] === "text-white";
          return (
            <li
              key={a.label}
              data-anim="rise"
              data-anim-delay={i * 0.08 || undefined}
              className="min-w-0 transition-[flex-grow] duration-1000 ease-[var(--ease)] lg:flex-1 xl:hover:grow-[1.4] xl:focus-within:grow-[1.4]"
            >
              <Link
                href={a.link.href}
                className={cx(
                  "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 md:rounded-4xl md:p-8",
                  GROUND_TEXT[ground],
                )}
              >
                <Ground name={ground} tall="phone" veil="upper" />
                <Chip tone="white" className="relative w-fit">
                  {a.label}
                </Chip>
                {/* As wide as the narrowest state of the card, so no line breaks anew while it grows. */}
                <span className="relative mt-6 block xl:w-[calc((100vw-8rem)/3.4-4rem)] xl:max-w-[27rem]">
                  <span className="block font-display text-[clamp(1.45rem,1.75vw,2.1rem)] leading-[1.12] tracking-[-0.03em]">{a.situation}</span>
                  <span className={cx("mt-3.5 block text-[15.5px] leading-relaxed", dark ? "text-white" : "text-[#0b0c10]")}>{a.help}</span>
                  <span className="mt-5 inline-flex items-center gap-2.5 text-[15px]">
                    <span className="link-line">{a.link.label}</span>
                    <ArrowSwap up size={15} />
                  </span>
                </span>
                <CardDevice
                  name={sprite}
                  sizes="(min-width: 1024px) 40vw, 62vw"
                  className="-mx-6 -mb-6 mt-7 min-h-[300px] md:-mx-8 md:-mb-8 md:min-h-[420px] lg:min-h-[250px]"
                  imgClassName={size}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
