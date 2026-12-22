import Link from "next/link";
import { audiences } from "@/content/company";
import { ArrowSwap, Chip, GROUND_TEXT, Ground, SectionHead, Section, Sprite, cx } from "@/components/site/ui";

const LOOK = [
  { ground: "orange", sprite: "web" },
  { ground: "green", sprite: "phone" },
  { ground: "lime", sprite: "shop" },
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
          const { ground, sprite } = LOOK[i % LOOK.length];
          const dark = GROUND_TEXT[ground] === "text-white";
          return (
            <li
              key={a.label}
              data-anim="rise"
              data-anim-delay={i * 0.08 || undefined}
              className="min-w-0 transition-[flex-grow] duration-1000 ease-[var(--ease)] lg:flex-1 lg:hover:grow-[1.45] lg:focus-within:grow-[1.45]"
            >
              <Link
                href={a.link.href}
                className={cx(
                  "group relative flex h-full min-h-[540px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 md:rounded-4xl md:p-8",
                  GROUND_TEXT[ground],
                )}
              >
                <Ground name={ground} tall="phone" veil="bottom" />
                <Sprite
                  name={sprite}
                  className="absolute left-1/2 top-[29%] w-[54%] max-w-[330px] md:top-[33%] md:w-[64%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-1000 ease-[var(--ease)] group-hover:-translate-y-[56%] group-hover:rotate-[-4deg]"
                />
                <Chip tone="white" className="relative w-fit">
                  {a.label}
                </Chip>
                <span className="relative block lg:w-[min(26rem,100%)]">
                  <span className="block font-display text-[clamp(1.45rem,1.75vw,2.1rem)] leading-[1.12] tracking-[-0.03em]">{a.situation}</span>
                  <span className={cx("mt-3.5 block text-[15.5px] leading-relaxed", dark ? "text-white" : "text-[#0b0c10]")}>{a.help}</span>
                  <span className="mt-5 inline-flex items-center gap-2.5 text-[15px]">
                    <span className="link-line">{a.link.label}</span>
                    <ArrowSwap up size={15} />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
