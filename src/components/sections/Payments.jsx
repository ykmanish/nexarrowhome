import { paymentPlans } from "@/content/company";
import { SectionHead, Section, cx } from "@/components/site/ui";

const FILL = {
  3: ["bg-accent text-[#0b0c10]", "bg-lime text-[#0b0c10]", "bg-[#0b0c10] text-white dark:bg-line-strong"],
  2: ["bg-accent text-[#0b0c10]", "bg-[#0b0c10] text-white dark:bg-line-strong"],
};

/** When money moves: each plan drawn to scale, growing as it comes into view. */
export default function Payments() {
  return (
    <Section tone="card" id="payments">
      <SectionHead
        label="Payments"
        lead="You pay as things {ball}"
        tail="get finished."
        intro="One fixed price, split into parts. Every part is tied to something you can see and click, by bank transfer in euros, pounds or dollars."
      />
      <div className="mt-12 space-y-14 lg:mt-20 lg:space-y-20">
        {paymentPlans.map((plan) => (
          <div key={plan.name}>
            <h3 className="font-sans text-[15px] text-muted">{plan.name}</h3>
            <div data-scrub="grow" aria-hidden="true" className="mt-4 hidden gap-2 md:flex">
              {plan.parts.map((p, i) => (
                <div key={p.title} className={cx("flex h-28 items-end rounded-3xl p-5 lg:h-40 lg:p-7", FILL[plan.parts.length][i])} style={{ width: `${p.share}%` }}>
                  <span className="font-display text-[clamp(2.4rem,4.6vw,5.4rem)] leading-[0.8] tracking-[-0.055em]">{p.share}%</span>
                </div>
              ))}
            </div>
            <ol className="mt-4 grid gap-2 md:mt-5 md:flex">
              {plan.parts.map((p, i) => (
                <li key={p.title} className="flex items-start gap-4 md:block md:w-(--share) md:pr-6" style={{ "--share": `${p.share}%` }}>
                  <span className={cx("grid h-20 w-24 shrink-0 place-items-center rounded-2xl font-display text-[1.7rem] md:hidden", FILL[plan.parts.length][i])}>{p.share}%</span>
                  <span className="pt-2 md:block md:pt-0">
                    <span className="block text-[16.5px]">{p.title}</span>
                    <span className="mt-1.5 block max-w-[22rem] text-[15px] leading-relaxed text-ink-soft">{p.copy}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
