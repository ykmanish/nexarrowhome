import Image from "next/image";
import { orbitPhotos } from "@/content/visuals";
import { paths } from "@/lib/routes";
import { Button, TextLink, Words, cx } from "@/components/site/ui";

/** Where each round photo sits and how fast it drifts against the scroll. */
const PLACES = [
  { place: "left-[6%] top-[14%] size-16 lg:size-20", speed: -1.8 },
  { place: "left-[15%] bottom-[16%] size-14 lg:size-[72px]", speed: 1.4 },
  { place: "right-[7%] top-[10%] size-16 lg:size-20", speed: 1.6 },
  { place: "right-[16%] bottom-[20%] size-14 lg:size-[72px]", speed: -1.2 },
];

/**
 * The home statement, centred, with four round photographs drifting around
 * it at their own speeds. The headline rises word by word.
 */
export default function Orbit() {
  return (
    <section data-parallax-scope className="gutter relative overflow-hidden py-24 lg:py-36">
      {orbitPhotos.map((p, i) => (
        <div
          key={p.src}
          aria-hidden="true"
          data-parallax={PLACES[i].speed}
          className={cx("absolute hidden md:block", PLACES[i].place)}
        >
          <div data-anim="scale" data-anim-delay={i * 0.08} className="relative size-full overflow-hidden rounded-full ring-4 ring-lime/70 ring-offset-2 ring-offset-paper">
            <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
          </div>
        </div>
      ))}

      <div className="relative mx-auto max-w-3xl text-center">
        <h2
          data-anim="words"
          className="font-display text-[clamp(2.2rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.035em] text-ink"
        >
          <Words text="Let’s turn scattered work into" />{" "}
          <span className="hl" data-hl>
            <Words text="one clean system." />
          </span>
        </h2>
        <p data-anim="rise" data-anim-delay="0.2" className="mx-auto mt-6 max-w-[46ch] text-[16.5px] leading-relaxed text-ink-soft">
          We work with <span className="text-ink">founders and operations teams</span> to replace spreadsheets, inboxes
          and copy-paste with <span className="text-ink">software that fits how the business runs.</span>
        </p>
        <div data-anim="rise" data-anim-delay="0.3" className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Button href={paths.work} variant="outline">
            View playbooks
          </Button>
          <TextLink href={paths.approach}>How we work</TextLink>
        </div>
      </div>
    </section>
  );
}
