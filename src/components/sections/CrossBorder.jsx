import { crossBorder } from "@/content/company";
import { SectionHead, Section } from "@/components/site/ui";
import OfficeHours from "./OfficeHours";

/** Working with an EU company from another country: hours, law, data and money. */
export default function CrossBorder() {
  return (
    <Section tone="card">
      <SectionHead
        label="Across borders"
        lead="Far apart {cloud} on the map,"
        tail="close every day."
        intro="You do not have to be in Tallinn to work with us. This is how we keep the distance simple."
      />
      <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-20">
        <div data-anim="rise" className="lg:sticky lg:top-28 lg:self-start">
          <OfficeHours />
        </div>
        <ul data-anim="rise" data-stagger>
          {crossBorder.map((c) => (
            <li key={c.title} className="border-t border-line py-6 last:border-b md:py-7">
              <h3 className="font-display text-[clamp(1.3rem,1.7vw,2rem)] leading-[1.1] tracking-[-0.03em]">{c.title}</h3>
              <p className="mt-2.5 max-w-[36rem] text-[16px] leading-relaxed text-ink-soft">{c.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
