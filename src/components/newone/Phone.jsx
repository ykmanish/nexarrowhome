import { cx } from "@/components/site/ui";
import { BrandMark, Icon } from "./ui";

/**
 * A phone mock-up and the app screens it shows. All sizes inside are in em
 * (1em = 10px at scale 1), so `scale` resizes the whole device evenly.
 * The figures on the screens are illustrative UI, not client results.
 */
export function Phone({ scale = 1, screen = "home", className = "", style }) {
  const Screen = SCREENS[screen] || HomeScreen;
  return (
    <div className={cx("n1-phone", className)} style={{ "--ps": scale, ...style }} aria-hidden="true">
      <div className="n1-phone__screen">
        <span className="n1-phone__island" />
        <StatusBar />
        <Screen />
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between pt-[1.55em] pr-[2.2em] pb-[1em] pl-[2.6em] text-[1.25em] leading-none">
      <span className="tracking-[-0.01em]">9:41</span>
      <span className="flex items-center gap-[0.3em] text-[0.9em]">
        <svg viewBox="0 0 18 12" className="h-[0.8em] w-auto" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[0.8em] w-auto" fill="currentColor">
          <path d="M8 2.2c2.4 0 4.6.9 6.2 2.5l1.3-1.4C13.5 1.3 10.9.2 8 .2S2.5 1.3.5 3.3l1.3 1.4C3.4 3.1 5.6 2.2 8 2.2Zm0 3.8c1.4 0 2.6.5 3.6 1.4l1.3-1.4C11.6 4.8 9.9 4 8 4s-3.6.8-4.9 2l1.3 1.4c1-.9 2.2-1.4 3.6-1.4Zm0 3.7c.6 0 1.1.2 1.5.6L8 12l-1.5-1.7c.4-.4.9-.6 1.5-.6Z" />
        </svg>
        <span className="relative ml-[0.1em] h-[0.95em] w-[2em] rounded-[0.3em] border border-current/40 p-[0.12em]">
          <span className="block h-full w-[78%] rounded-[0.15em] bg-current" />
        </span>
      </span>
    </div>
  );
}

function ScreenHead({ title, right }) {
  return (
    <div className="flex items-center justify-between px-[2em] pb-[1.2em]">
      {title}
      {right}
    </div>
  );
}

function Avatar({ label = "AL", className = "" }) {
  return (
    <span
      className={cx(
        "grid size-[3.2em] place-items-center rounded-full bg-[linear-gradient(135deg,#f7c59f,#e98a6b)] text-[1em] text-white",
        className,
      )}
    >
      <span className="text-[1.15em]">{label}</span>
    </span>
  );
}

function Spark({ points, color = "#22a45d", className = "" }) {
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className={cx("h-[3em] w-full", className)}>
      <polyline className="n1-spark" stroke={color} points={points} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* ─────────── hero: the project home ─────────── */

function HomeScreen() {
  const actions = [
    ["demo", "Demo"],
    ["rocket", "Deploy"],
    ["file", "Scope"],
    ["chat", "Chat"],
  ];
  return (
    <div>
      <ScreenHead
        title={
          <span className="flex items-center gap-[0.7em]">
            <BrandMark className="size-[2.6em]" />
            <span className="text-[1.6em] tracking-[-0.02em]">nexarrow</span>
          </span>
        }
        right={
          <span className="flex items-center gap-[0.8em]">
            <span className="grid size-[3.2em] place-items-center rounded-full bg-(--n1-sage)">
              <Icon name="bell" size="1.5em" />
            </span>
            <Avatar />
          </span>
        }
      />

      <div className="mx-[1.4em] overflow-hidden rounded-[2.2em] bg-[radial-gradient(120%_90%_at_100%_0%,#2f8a5d_0%,#14432f_45%,#0b241b_100%)] p-[1.8em] text-white">
        <div className="flex items-center justify-between text-[1.15em] text-white/70">
          <span>Project progress</span>
          <span className="rounded-full bg-white/12 px-[0.7em] py-[0.25em] text-[0.9em]">Approvals portal</span>
        </div>
        <p className="mt-[0.35em] text-[4.2em] leading-none tracking-[-0.04em]">68%</p>
        <p className="mt-[0.5em] text-[1.1em] text-white/65">Milestone 3 of 5</p>
        <div className="mt-[1em] h-[0.6em] rounded-full bg-white/12">
          <div className="h-full w-[68%] rounded-full bg-(--n1-lime)" />
        </div>
        <div className="mt-[1.7em] grid grid-cols-4 gap-[0.6em] text-center">
          {actions.map(([icon, label]) => (
            <span key={label} className="flex flex-col items-center gap-[0.5em]">
              <span className="grid size-[3.6em] place-items-center rounded-full bg-white/12 ring-1 ring-white/15">
                <Icon name={icon} size="1.6em" />
              </span>
              <span className="text-[1em] text-white/75">{label}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-[2em] pt-[1.8em] pb-[1em] text-[1.25em]">
        <span>This sprint</span>
        <span className="text-[0.9em] text-[#3f8f2a]">View all</span>
      </div>

      <div className="mx-[1.4em] grid grid-cols-2 gap-[1em]">
        <div className="rounded-[1.6em] bg-(--n1-sage) p-[1.3em]">
          <span className="flex items-center gap-[0.5em] text-[1em] text-(--n1-muted)">
            <span className="size-[0.6em] rounded-full bg-[#22a45d]" /> Shipped
          </span>
          <p className="mt-[0.4em] text-[2.1em] leading-none tracking-[-0.03em]">14 tasks</p>
          <Spark points="0,26 14,22 28,24 42,16 56,18 70,10 84,12 100,4" className="mt-[0.6em]" />
        </div>
        <div className="rounded-[1.6em] bg-(--n1-sage) p-[1.3em]">
          <span className="flex items-center gap-[0.5em] text-[1em] text-(--n1-muted)">
            <span className="size-[0.6em] rounded-full bg-[#e0a43a]" /> Next demo
          </span>
          <p className="mt-[0.4em] text-[2.1em] leading-none tracking-[-0.03em]">Fri 16.00</p>
          <Spark points="0,20 14,24 28,14 42,18 56,8 70,14 84,6 100,10" color="#e0a43a" className="mt-[0.6em]" />
        </div>
      </div>

      <div className="mx-[1.4em] mt-[1em] flex items-center gap-[1em] rounded-[1.6em] border border-(--n1-line) p-[1.2em]">
        <span className="grid size-[3.4em] place-items-center rounded-[1em] bg-(--n1-lime)">
          <Icon name="branch" size="1.6em" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[1.2em]">Request form, v2</span>
          <span className="block text-[1em] text-(--n1-muted)">Merged to staging</span>
        </span>
        <span className="rounded-full bg-[#e3f6e8] px-[0.8em] py-[0.3em] text-[1em] text-[#1d7a43]">Live</span>
      </div>
    </div>
  );
}

/* ─────────── custom software: approvals ─────────── */

const REQUESTS = [
  { name: "Office chairs, 12", meta: "Facilities · 2h ago", amount: "2,340", state: "Approved" },
  { name: "Laptop refresh", meta: "IT · 5h ago", amount: "8,900", state: "Finance" },
  { name: "Warehouse racking", meta: "Site B · Yesterday", amount: "14,200", state: "Approved" },
  { name: "Printer toner", meta: "Office · Yesterday", amount: "180", state: "Auto" },
  { name: "Forklift service", meta: "Site A · Mon", amount: "1,150", state: "Approved" },
];

const STATE = {
  Approved: "bg-[#e3f6e8] text-[#1d7a43]",
  Finance: "bg-[#fff1d6] text-[#a26a06]",
  Auto: "bg-[#e6effc] text-[#2a5bb8]",
};

function ApprovalsScreen() {
  return (
    <div>
      <ScreenHead
        title={<span className="text-[2.3em] tracking-[-0.03em]">Requests</span>}
        right={
          <span className="grid size-[3.4em] place-items-center rounded-full bg-(--n1-lime)">
            <Icon name="plus" size="1.7em" strokeWidth={2.2} />
          </span>
        }
      />
      <div className="mx-[1.4em] grid grid-cols-2 rounded-full bg-(--n1-sage) p-[0.4em] text-center text-[1.15em]">
        <span className="rounded-full py-[0.55em] text-(--n1-muted)">Waiting, 3</span>
        <span className="rounded-full bg-white py-[0.55em] shadow-[0_0.1em_0.4em_rgba(0,0,0,.08)]">All requests</span>
      </div>
      <ul className="mt-[1.2em] space-y-[0.8em] px-[1.4em]">
        {REQUESTS.map((r) => (
          <li key={r.name} className="flex items-center gap-[1em] rounded-[1.5em] border border-(--n1-line) p-[1.1em]">
            <span className="grid size-[3.4em] shrink-0 place-items-center rounded-[1em] bg-(--n1-sage)">
              <Icon name="file" size="1.5em" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[1.2em]">{r.name}</span>
              <span className="block text-[0.95em] text-(--n1-muted)">{r.meta}</span>
            </span>
            <span className="text-right">
              <span className="block text-[1.2em]">€{r.amount}</span>
              <span className={cx("mt-[0.3em] inline-block rounded-full px-[0.7em] py-[0.2em] text-[0.9em]", STATE[r.state])}>{r.state}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────── SaaS: the product dashboard ─────────── */

function SaasScreen() {
  const bars = [38, 46, 42, 55, 61, 58, 70, 82];
  return (
    <div>
      <ScreenHead
        title={<span className="text-[2.3em] tracking-[-0.03em]">Dashboard</span>}
        right={<Avatar label="MS" />}
      />
      <div className="mx-[1.4em] rounded-[2em] bg-(--n1-forest) p-[1.6em] text-white">
        <div className="flex items-center justify-between text-[1.1em] text-white/65">
          <span>Monthly revenue</span>
          <span className="rounded-full bg-(--n1-lime) px-[0.7em] py-[0.2em] text-[0.95em] text-(--n1-ink)">+12.4%</span>
        </div>
        <p className="mt-[0.3em] text-[3.4em] leading-none tracking-[-0.04em]">€18,420</p>
        <div className="mt-[1.4em] flex h-[8em] items-end gap-[0.7em]">
          {bars.map((h, i) => (
            <span
              key={i}
              className={cx("flex-1 rounded-[0.5em]", i === bars.length - 1 ? "bg-(--n1-lime)" : "bg-white/18")}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      <div className="mx-[1.4em] mt-[1em] grid grid-cols-2 gap-[1em]">
        {[
          ["Active studios", "42", "users"],
          ["On trial", "9", "spark"],
        ].map(([label, value, icon]) => (
          <div key={label} className="rounded-[1.6em] bg-(--n1-sage) p-[1.3em]">
            <Icon name={icon === "users" ? "layers" : "spark"} size="1.5em" className="text-(--n1-pine)" />
            <p className="mt-[0.6em] text-[2.4em] leading-none tracking-[-0.03em]">{value}</p>
            <p className="mt-[0.3em] text-[1em] text-(--n1-muted)">{label}</p>
          </div>
        ))}
      </div>
      <div className="mx-[1.4em] mt-[1em] space-y-[0.9em] rounded-[1.6em] border border-(--n1-line) p-[1.3em]">
        {[
          ["Pro", 64],
          ["Team", 24],
          ["Starter", 12],
        ].map(([plan, pct]) => (
          <div key={plan}>
            <div className="flex justify-between text-[1.05em]">
              <span>{plan}</span>
              <span className="text-(--n1-muted)">{pct}%</span>
            </div>
            <div className="mt-[0.35em] h-[0.5em] rounded-full bg-(--n1-sage)">
              <div className="h-full rounded-full bg-(--n1-pine)" style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────── cloud: deployments ─────────── */

function DeploysScreen() {
  const steps = [
    ["Build", "48 s"],
    ["Tests", "312 passed"],
    ["Security scan", "Clean"],
    ["Deploy, eu-west-2", "2 min 14 s"],
  ];
  return (
    <div>
      <ScreenHead
        title={<span className="text-[2.3em] tracking-[-0.03em]">Releases</span>}
        right={
          <span className="flex items-center gap-[0.4em] rounded-full bg-(--n1-sage) px-[0.9em] py-[0.45em] text-[1.05em]">
            <Icon name="branch" size="1.2em" /> main
          </span>
        }
      />
      <div className="mx-[1.4em] rounded-[2em] bg-(--n1-forest) p-[1.6em] text-white">
        <div className="flex items-center justify-between">
          <span className="text-[1.1em] text-white/65">v2.14.0 to production</span>
          <span className="flex items-center gap-[0.4em] text-[1em] text-(--n1-lime)">
            <span className="size-[0.6em] rounded-full bg-(--n1-lime)" /> Live
          </span>
        </div>
        <ul className="mt-[1.2em] space-y-[0.9em]">
          {steps.map(([label, meta]) => (
            <li key={label} className="flex items-center gap-[0.9em]">
              <span className="grid size-[2.4em] place-items-center rounded-full bg-(--n1-lime) text-(--n1-ink)">
                <Icon name="check" size="1.3em" strokeWidth={2.6} />
              </span>
              <span className="flex-1 text-[1.2em]">{label}</span>
              <span className="text-[1em] text-white/55">{meta}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-[1.4em] mt-[1em] rounded-[1.6em] bg-(--n1-sage) p-[1.4em]">
        <div className="flex items-center justify-between text-[1.05em] text-(--n1-muted)">
          <span>Uptime, last 30 days</span>
          <span className="text-[#1d7a43]">Healthy</span>
        </div>
        <p className="mt-[0.3em] text-[2.6em] leading-none tracking-[-0.03em]">99.98%</p>
        <div className="mt-[1em] flex gap-[0.25em]">
          {Array.from({ length: 30 }, (_, i) => (
            <span key={i} className={cx("h-[2.2em] flex-1 rounded-[0.25em]", i === 17 ? "bg-[#e0a43a]" : "bg-[#3cb371]")} />
          ))}
        </div>
      </div>
      <div className="mx-[1.4em] mt-[1em] flex items-center gap-[1em] rounded-[1.6em] border border-(--n1-line) p-[1.2em]">
        <span className="grid size-[3.4em] place-items-center rounded-[1em] bg-(--n1-lime)">
          <Icon name="shield" size="1.6em" />
        </span>
        <span className="flex-1">
          <span className="block text-[1.2em]">Backups</span>
          <span className="block text-[1em] text-(--n1-muted)">Nightly, kept for 30 days</span>
        </span>
      </div>
    </div>
  );
}

/* ─────────── AI: the front-desk assistant ─────────── */

function AssistantScreen() {
  return (
    <div className="flex h-[calc(100%-4.2em)] flex-col">
      <ScreenHead
        title={
          <span className="flex items-center gap-[0.8em]">
            <span className="grid size-[3.4em] place-items-center rounded-full bg-(--n1-lime)">
              <Icon name="spark" size="1.6em" />
            </span>
            <span>
              <span className="block text-[1.4em] leading-tight">Front desk</span>
              <span className="flex items-center gap-[0.4em] text-[1em] text-(--n1-muted)">
                <span className="size-[0.6em] rounded-full bg-[#22a45d]" /> Online
              </span>
            </span>
          </span>
        }
        right={null}
      />
      <div className="flex-1 space-y-[0.9em] border-t border-(--n1-line) bg-(--n1-sage) px-[1.4em] pt-[1.4em] text-[1.15em] leading-snug">
        <p className="ml-auto w-fit max-w-[78%] rounded-[1.2em] rounded-br-[0.3em] bg-(--n1-forest) px-[1em] py-[0.7em] text-white">
          Do you accept insurance for physio?
        </p>
        <div className="max-w-[86%]">
          <p className="rounded-[1.2em] rounded-bl-[0.3em] bg-white px-[1em] py-[0.7em]">
            Yes, we work with most private insurers. Bring your policy number to your first visit.
          </p>
          <span className="mt-[0.4em] inline-flex items-center gap-[0.4em] rounded-full bg-white px-[0.7em] py-[0.2em] text-[0.8em] text-(--n1-muted) ring-1 ring-(--n1-line)">
            <Icon name="file" size="1em" /> Prices and insurance.pdf
          </span>
        </div>
        <p className="ml-auto w-fit max-w-[78%] rounded-[1.2em] rounded-br-[0.3em] bg-(--n1-forest) px-[1em] py-[0.7em] text-white">
          Can I book Tuesday at 6 pm?
        </p>
        <p className="mx-auto w-fit rounded-full bg-(--n1-lime) px-[1em] py-[0.45em] text-[0.85em]">
          Passing you to reception with this chat
        </p>
      </div>
      <div className="flex items-center gap-[0.8em] bg-(--n1-sage) px-[1.4em] pt-[0.6em] pb-[1.6em]">
        <span className="flex-1 rounded-full bg-white px-[1.2em] py-[0.9em] text-[1.1em] text-(--n1-muted)">Type a message</span>
        <span className="grid size-[3.6em] place-items-center rounded-full bg-(--n1-forest) text-white">
          <Icon name="arrow" size="1.5em" className="-rotate-45" />
        </span>
      </div>
    </div>
  );
}

const SCREENS = {
  home: HomeScreen,
  approvals: ApprovalsScreen,
  saas: SaasScreen,
  deploys: DeploysScreen,
  assistant: AssistantScreen,
};
