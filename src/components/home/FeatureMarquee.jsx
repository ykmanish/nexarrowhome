import { Bot, ChartNoAxesCombined, CloudCog, CreditCard, Database, FileCheck2, Gauge, KeyRound, LayoutDashboard, Plug, ShieldCheck, Workflow } from "lucide-react";
import { Marquee, cx } from "@/components/site/ui";

const ROW_A = [
  [Workflow, "Approval workflows"],
  [LayoutDashboard, "Admin dashboards"],
  [Bot, "AI assistants"],
  [Plug, "ERP & CRM integrations"],
  [CreditCard, "Subscription billing"],
  [ChartNoAxesCombined, "Live reporting"],
];
const ROW_B = [
  [FileCheck2, "Document automation"],
  [KeyRound, "Roles & permissions"],
  [CloudCog, "CI/CD & cloud"],
  [Database, "Data pipelines"],
  [ShieldCheck, "GDPR-ready hosting"],
  [Gauge, "Performance tuning"],
];

function Chip([Icon, label]) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full bg-paper px-5 py-3 text-[15px] text-ink shadow-[0_6px_24px_-14px_rgba(13,13,13,.3)] ring-1 ring-line">
      <Icon size={16} strokeWidth={1.7} className="text-ink-soft" />
      {label}
    </span>
  );
}

/** "What we build": two rows of feature chips drifting in opposite directions. */
export default function FeatureMarquee() {
  return (
    <section aria-label="What we build" className="relative py-8">
      <p data-anim="fade" className="mb-6 text-center text-[15px] text-muted">
        What we build, every week
      </p>
      {[ROW_A, ROW_B].map((row, i) => (
        <Marquee
          key={i}
          items={row.map((r) => r[1])}
          duration={i ? 46 : 38}
          className={cx("py-2", i && "marquee-reverse")}
          renderItem={(label) => Chip(row.find((r) => r[1] === label))}
        />
      ))}
    </section>
  );
}
