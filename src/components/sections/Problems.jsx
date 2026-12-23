import { problems } from "@/content/company";
import { CardDevice, GROUND_TEXT, Ground, SectionHead, Section, cx } from "@/components/site/ui";

const LOOK = [
  { ground: "sky", sprite: "bars", size: "w-[122%]" },
  { ground: "orange", sprite: "split", size: "w-[62%] max-w-[300px]" },
  { ground: "ink", sprite: "key", size: "w-[62%] max-w-[300px]" },
];

/** Why people come to us: three situations, each with the thing that is missing. */
export default function Problems() {
  return (
    <Section className="pb-10 md:pb-14 lg:pb-16">
      <SectionHead
        label="Why people call us"
        lead="Three problems {spark} we"
        tail="hear almost every time."
        intro="If one of them sounds familiar, the way we work was made for you."
      />
      <ul className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:grid-cols-3 md:gap-5 lg:mt-16">
        {problems.map((p, i) => {
          const { ground, sprite, size } = LOOK[i];
          return (
            <li
              key={p.title}
              data-anim="rise"
              data-anim-delay={i * 0.08 || undefined}
              className={cx("group relative flex flex-col overflow-hidden rounded-[1.75rem] p-6 md:rounded-4xl md:p-8", GROUND_TEXT[ground])}
            >
              <Ground name={ground} tall veil="upper" />
              <h3 className="relative font-display text-[clamp(1.5rem,2vw,2.4rem)] leading-[1.08] tracking-[-0.035em]">{p.title}</h3>
              <p className="relative mt-3.5 text-[15.5px] leading-relaxed">{p.note}</p>
              <CardDevice name={sprite} sizes="(min-width: 768px) 38vw, 62vw" className="-mx-6 -mb-6 mt-8 min-h-[300px] md:-mx-8 md:-mb-8 md:min-h-[340px] lg:min-h-[390px]" imgClassName={size} />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
