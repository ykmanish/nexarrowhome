import { FileCheck2 } from "lucide-react";
import { deliveryPath } from "@/content/company";
import { paths } from "@/lib/routes";
import { Button, GROUND_TEXT, Ground, SectionHead, Section, Sprite, cx } from "@/components/site/ui";

/** The court and the object for each step, in the order of `deliveryPath`. */
const LOOK = [
  { ground: "blue", sprite: "search" },
  { ground: "lime", sprite: "doc" },
  { ground: "orange", sprite: "shapes" },
  { ground: "sky", sprite: "code" },
  { ground: "green", sprite: "care" },
  { ground: "ink", sprite: "arrow" },
];

/**
 * The six steps from first call to care, as cards that pile up while the page
 * scrolls: each one slides over the last, which steps back a little.
 */
export default function ProcessStack({ action = true }) {
  return (
    <>
      <Section className="pb-10 md:pb-14 lg:pb-16">
        <SectionHead
          label="How it works"
          lead="Six calm {arrow} steps"
          tail="from idea to online."
          intro="You know what happens next, what it costs and what you will hold in your hands at the end of every step."
          action={
            action && (
              <Button href={paths.approach} variant="outline">
                The process in detail
              </Button>
            )
          }
        />
      </Section>
      <ol data-stack className="edge space-y-3 pb-1.5 md:space-y-5 md:pb-2.5">
        {deliveryPath.map((step, i) => {
          const { ground, sprite } = LOOK[i];
          const dark = GROUND_TEXT[ground] === "text-white";
          return (
            <li key={step.title} data-stack-card className="md:sticky" style={{ top: `calc(5.25rem + ${i * 0.7}rem)` }}>
              <div
                className={cx(
                  "relative flex min-h-[500px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 md:min-h-[min(72vh,640px)] md:rounded-4xl md:p-9 lg:p-12",
                  GROUND_TEXT[ground],
                )}
              >
                <Ground name={ground} tall="phone" veil="corner" imgClassName="md:origin-top-right md:scale-[1.32]" />
                <Sprite
                  name={sprite}
                  className="absolute right-[-6%] top-[2%] w-[62%] max-w-[300px] md:right-[6%] md:top-1/2 md:w-[min(38vw,68vh)] md:max-w-[560px] md:-translate-y-1/2"
                />
                <p className="relative font-display text-[clamp(3.4rem,7.4vw,9rem)] leading-[0.8] tracking-[-0.055em]">
                  0{i + 1}
                </p>
                <div className="relative max-w-[34rem]">
                  <h3 className="font-display text-[clamp(2rem,4.25vw,5.25rem)] leading-[1.02] tracking-[-0.04em]">{step.title}</h3>
                  <p className={cx("mt-4 max-w-[29rem] text-[16.5px] leading-relaxed md:text-[17.5px]", dark ? "text-white" : "text-[#0b0c10]")}>
                    {step.copy}
                  </p>
                  <p className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white py-2.5 pl-3.5 pr-4 text-[14px] leading-none text-[#0b0c10]">
                    <FileCheck2 size={15} strokeWidth={1.6} aria-hidden="true" />
                    You get: {step.artifact}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
