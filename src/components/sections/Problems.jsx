import { problems } from "@/content/company";
import { GROUND_TEXT, Ground, SectionHead, Section, Sprite, cx } from "@/components/site/ui";

const LOOK = [
  { ground: "sky", sprite: "bars" },
  { ground: "orange", sprite: "clock" },
  { ground: "ink", sprite: "key" },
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
          const { ground, sprite } = LOOK[i];
          return (
            <li
              key={p.title}
              data-anim="rise"
              data-anim-delay={i * 0.08 || undefined}
              className={cx("group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-[1.75rem] p-6 md:min-h-[560px] md:rounded-4xl md:p-8", GROUND_TEXT[ground])}
            >
              <Ground name={ground} tall veil="bottom" />
              <Sprite
                name={sprite}
                className="absolute left-1/2 top-[31%] w-[68%] max-w-[330px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-1000 ease-[var(--ease)] group-hover:-translate-y-[55%] group-hover:rotate-[4deg]"
              />
              <h3 className="relative font-display text-[clamp(1.5rem,2vw,2.4rem)] leading-[1.08] tracking-[-0.035em]">{p.title}</h3>
              <p className="relative mt-3.5 text-[15.5px] leading-relaxed">{p.note}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
