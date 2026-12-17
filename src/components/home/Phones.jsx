import { Bell, Check, ChevronRight, FileText, Search, Sparkles, TrendingUp } from "lucide-react";
import { BrandMark, cx } from "@/components/site/ui";

/**
 * Phone mockups of the kind of software we build. Illustrative interface
 * only: example names and figures, not client data.
 */
export function Phone({ children, className = "" }) {
  return (
    <div
      className={cx(
        "relative rounded-[46px] bg-[#111] p-[9px] shadow-[0_50px_100px_-30px_rgba(13,13,13,.45),inset_0_0_0_1.5px_#3a3a3a]",
        className,
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[38px] bg-[#fafaf7] text-[#0d0d0d]">
        <div className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-[#111]" />
        <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-medium">
          <span>9:41</span>
          <span className="flex gap-1">
            <span className="h-2.5 w-4 rounded-[3px] border border-current" />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Centre phone: an operations app greeting the user with what needs them. */
export function ApprovalsScreen() {
  const rows = [
    ["Laptops for new hires", "€4,820", "Finance"],
    ["Warehouse shelving", "€2,150", "Ops"],
    ["Annual CRM licence", "€9,600", "You"],
  ];
  return (
    <div className="px-4 pb-6 pt-5">
      <div className="rounded-[24px] bg-gradient-to-b from-[#e9f8c4] to-[#fafaf7] px-4 pb-4 pt-5 text-center">
        <p className="text-[12px] text-black/50">Good morning, Anna</p>
        <p className="mt-1 text-[21px] leading-tight tracking-[-0.02em]">
          3 approvals
          <br />
          <span className="text-[25px]">waiting on you</span>
        </p>
        <div className="mt-4 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[11px] text-black/40 shadow-sm">
          <Search size={12} /> Search requests, suppliers…
        </div>
      </div>
      <p className="mt-4 px-1 text-[12px] font-medium">Today</p>
      <ul className="mt-2 space-y-2">
        {rows.map(([t, v, who], i) => (
          <li key={t} className="flex items-center gap-2.5 rounded-[16px] bg-white p-2.5 shadow-[0_1px_0_rgba(0,0,0,.04)]">
            <span className={cx("grid size-8 place-items-center rounded-[10px]", i === 2 ? "bg-[#cff27f]" : "bg-black/[.05]")}>
              <FileText size={14} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11.5px]">{t}</span>
              <span className="block text-[10px] text-black/45">{who}</span>
            </span>
            <span className="text-[11.5px]">{v}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between rounded-full bg-[#0d0d0d] px-4 py-2.5 text-[11.5px] text-white">
        Approve all within budget
        <span className="grid size-6 place-items-center rounded-full bg-[#cff27f] text-[#0d0d0d]">
          <Check size={12} strokeWidth={2.5} />
        </span>
      </div>
    </div>
  );
}

/** Left phone: an AI assistant answering from the company's own documents. */
export function AssistantScreen() {
  return (
    <div className="flex h-full flex-col px-4 pb-6 pt-5">
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-full bg-[#0d0d0d]">
          <BrandMark className="size-5" />
        </span>
        <span>
          <span className="block text-[12px]">Clinic assistant</span>
          <span className="flex items-center gap-1 text-[10px] text-black/45">
            <span className="size-1.5 rounded-full bg-[#3ccf6e]" /> Online
          </span>
        </span>
      </div>
      <div className="mt-5 space-y-2.5 text-[11.5px] leading-snug">
        <p className="ml-auto w-[80%] rounded-[16px] rounded-br-[4px] bg-[#0d0d0d] px-3 py-2 text-white">
          Can I move my Thursday appointment?
        </p>
        <p className="w-[86%] rounded-[16px] rounded-bl-[4px] bg-white px-3 py-2 shadow-sm">
          Of course. Friday 10:30 or Monday 9:00 are free with Dr. Kask.
        </p>
        <p className="ml-auto w-[52%] rounded-[16px] rounded-br-[4px] bg-[#0d0d0d] px-3 py-2 text-white">Friday works</p>
        <p className="w-[86%] rounded-[16px] rounded-bl-[4px] bg-[#e9f8c4] px-3 py-2">
          <span className="mb-1 flex items-center gap-1 text-[10px] text-black/50">
            <Sparkles size={10} /> Booked and confirmed
          </span>
          Friday, 10:30. A reminder goes out the day before.
        </p>
      </div>
    </div>
  );
}

/** Right phone: a live dashboard. */
export function DashboardScreen() {
  const bars = [38, 52, 44, 68, 60, 82, 74];
  return (
    <div className="px-4 pb-6 pt-5">
      <div className="flex items-center justify-between">
        <p className="text-[13px]">This week</p>
        <span className="grid size-7 place-items-center rounded-full bg-white shadow-sm">
          <Bell size={12} />
        </span>
      </div>
      <div className="mt-3 rounded-[20px] bg-[#0d0d0d] p-4 text-white">
        <p className="text-[10px] text-white/50">Orders processed</p>
        <p className="mt-1 flex items-end gap-2 text-[26px] leading-none tracking-[-0.03em]">
          1,284
          <span className="mb-0.5 flex items-center gap-0.5 text-[10px] text-[#cff27f]">
            <TrendingUp size={10} /> 18%
          </span>
        </p>
        <div className="mt-4 flex h-16 items-end gap-1.5">
          {bars.map((h, i) => (
            <span key={i} className={cx("flex-1 rounded-full", i === 5 ? "bg-[#cff27f]" : "bg-white/20")} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          ["Orders re-typed", "0"],
          ["Avg. handling", "6 min"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] bg-white p-3 shadow-sm">
            <p className="text-[10px] text-black/45">{k}</p>
            <p className="mt-1 text-[17px] tracking-[-0.02em]">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between rounded-[16px] bg-white p-3 text-[11px] shadow-sm">
        Synced with your ERP
        <ChevronRight size={12} />
      </div>
    </div>
  );
}
