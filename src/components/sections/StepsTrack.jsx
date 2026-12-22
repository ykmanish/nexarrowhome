import { Button, Heading, Label, cx } from "@/components/site/ui";

/**
 * Steps on a black band that is held still while the cards walk sideways.
 * On touch screens the same row is swiped. `steps` are { title, copy, when?,
 * tag? }; the last one is the arrival, in orange.
 */
export default function StepsTrack({ label = "Step by step", lead, tail, steps, action }) {
  return (
    <section data-hscroll className="edge py-1.5 md:py-2.5">
      <div data-hscroll-band className="flex flex-col justify-between gap-12 overflow-hidden rounded-[1.75rem] bg-night py-12 text-white md:rounded-4xl md:py-16 lg:min-h-[calc(100svh-1.25rem)] lg:pb-10 lg:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-8 px-5 md:px-8 lg:px-12">
          <div>
            <div data-anim="fade">
              <Label dot="bg-lime">{label}</Label>
            </div>
            <Heading className="mt-6" lead={lead} tail={tail} />
          </div>
          {action && (
            <Button href={action.href} variant="ghost">
              {action.label}
            </Button>
          )}
        </div>
        <div>
          <div data-hscroll-viewport className="track-viewport scroll-px-5 px-5 md:scroll-px-8 md:px-8 lg:px-12">
            <ol data-hscroll-track className="flex w-max gap-3 md:gap-4">
              {steps.map((step, i) => {
                const last = i === steps.length - 1;
                return (
                  <li
                    key={step.title}
                    className={cx(
                      "flex min-h-[320px] w-[min(78vw,27rem)] shrink-0 snap-start flex-col justify-between rounded-3xl p-6 md:p-8 lg:min-h-[min(46vh,430px)]",
                      last ? "bg-accent text-[#0b0c10]" : "bg-white/[.08]",
                    )}
                  >
                    <span className="flex items-start justify-between gap-4">
                      <span className="font-display text-[clamp(3rem,5vw,5.5rem)] leading-[0.8] tracking-[-0.055em]">0{i + 1}</span>
                      {step.when && (
                        <span className={cx("rounded-full px-3.5 py-2 text-[13px] leading-none", last ? "bg-[#0b0c10] text-white" : "bg-white/12")}>{step.when}</span>
                      )}
                    </span>
                    <span>
                      <h3 className="font-display text-[clamp(1.5rem,2vw,2.3rem)] leading-[1.06] tracking-[-0.03em]">{step.title}</h3>
                      <p className={cx("mt-3 text-[15.5px] leading-relaxed", !last && "text-white/75")}>{step.copy}</p>
                      {step.tag && (
                        <span className="mt-5 inline-flex rounded-full bg-lime px-3.5 py-2 text-[13px] leading-none text-[#0b0c10]">{step.tag}</span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="mx-5 mt-8 hidden h-1 overflow-hidden rounded-full bg-white/15 md:mx-8 lg:mx-12 lg:block">
            <div data-hscroll-bar className="h-full origin-left rounded-full bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
