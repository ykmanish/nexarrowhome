import { deliveryPath } from "@/content/company";
import { Section, SectionHead, cx } from "@/components/site/ui";

/**
 * The delivery path as a numbered timeline: six stages in a clear grid, each
 * ending in something concrete you can review. A gold rule marks the stage
 * that keeps going after launch.
 */
export default function DeliveryTrail({
  label = "How we deliver",
  lead = "From first call",
  tail = "to production.",
  intro = "Every engagement moves through the same six stages, each ending in something concrete you can review. You always know what is happening and what comes next.",
  steps = deliveryPath,
  tone = "paper",
}) {
  return (
    <Section id="process" tone={tone}>
      <SectionHead label={label} lead={lead} tail={tail} intro={intro} />

      <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={step.title} data-anim="rise" className="relative flex flex-col bg-paper p-7 md:p-8">
              <span aria-hidden="true" className={cx("absolute inset-x-0 top-0 h-[3px]", last ? "bg-gold" : "bg-accent dark:bg-eu/60")} />
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-[44px] leading-none tracking-[-0.03em] text-accent dark:text-eu">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="rounded-[4px] border border-line-strong px-2.5 py-1 text-[12.5px] text-ink-soft">{step.artifact}</span>
              </div>
              <h3 className="mt-8 font-display text-[24px] leading-tight tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{step.copy}</p>
              {last && (
                <p className="mt-5 inline-flex items-center gap-2 text-[13.5px] text-ink-soft">
                  <span aria-hidden="true" className="pulse-dot size-2 rounded-full bg-ok" /> Live &amp; supported
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
