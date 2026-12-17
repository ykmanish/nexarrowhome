import { FileSpreadsheet, Inbox, Puzzle, Repeat, TrendingDown } from "lucide-react";
import { paths } from "@/lib/routes";
import { Button, Section, SectionHead } from "@/components/site/ui";

const PAINS = [
  {
    Icon: FileSpreadsheet,
    title: "The spreadsheet nobody dares to touch",
    note: "Half the business runs on one file, and only one person knows how it works.",
    artifact: "orders_final_v7.xlsx",
  },
  {
    Icon: Inbox,
    title: "Approvals lost in inboxes",
    note: "Urgent requests get chased by phone, and nobody can say who signed off on what.",
    artifact: "Re: Fwd: who approved this?",
  },
  {
    Icon: Repeat,
    title: "The same data, typed twice",
    note: "From email to CRM to ERP, by hand, every single day. Mistakes included.",
    artifact: "Re-typing into the CRM",
  },
  {
    Icon: Puzzle,
    title: "Tools bent around your work",
    note: "Off-the-shelf software forces the workflow to fit it, instead of the other way round.",
    artifact: "7 tabs, 4 logins",
  },
  {
    Icon: TrendingDown,
    title: "It breaks as you grow",
    note: "What held together at ten records a day stops holding at a thousand.",
    artifact: "Monday: 214 unread",
  },
];

/** "Sound familiar?": the everyday pains we are usually called in to fix. */
export default function Problems() {
  return (
    <Section id="problems">
      <SectionHead
        label="Sound familiar?"
        lead="If this is your Monday,"
        tail="we should talk."
        intro="We replace the spreadsheets, inboxes and copy-paste your team fights every day with one system that is simple to run and yours to keep."
        action={<Button href={paths.contact}>Tell us what is broken</Button>}
      />

      <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {PAINS.map(({ Icon, title, note, artifact }, i) => (
          <li key={title} data-anim="rise" className="flex flex-col bg-paper p-6 md:p-7">
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-accent dark:text-eu">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <span className="text-[13px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-8 font-display text-[21px] leading-tight tracking-[-0.015em]">{title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{note}</p>
            <p className="mt-auto pt-6">
              <span className="inline-block rounded-[4px] bg-mist px-2 py-1 font-mono text-[12px] text-ink-soft">{artifact}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
