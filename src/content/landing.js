import { company } from "@/content/company";

/**
 * Copy for the two campaign pages. Like the rest of src/content, every line
 * is a commitment or an honest description: no invented client numbers, logos
 * or quotes. Figures on /automate come from the visitor's own inputs and are
 * labelled as an estimate.
 */

/* ───────────── /automate: AI automation for busy teams ───────────── */

export const automate = {
  seo: {
    title: "AI Automation for Busy Teams, Fixed-Price Pilot",
    description:
      "AI that sorts the inbox, checks documents and writes the weekly report, connected to the tools you already use. Fixed-price pilot from an EU company.",
    keywords: [
      "AI automation agency Europe",
      "AI workflow automation",
      "document data extraction",
      "invoice automation",
      "AI assistant for business",
      "email automation with AI",
      "AI automation Estonia",
      "GDPR compliant AI automation",
    ],
  },
  hero: {
    eyebrow: "AI automation for busy teams",
    lead: "Let software do the",
    tail: "copying and pasting.",
    intro:
      "Every week someone reads the inbox, types a PDF into another system, chases an approval and builds the same report. We build the automation that does it for them, connected to the tools you already use.",
    primary: "Book a free call",
    secondary: "Estimate your hours",
  },
  flow: {
    label: "One ordinary morning",
    lead: "Four things arrive. {spark}",
    tail: "Nobody types a word.",
    intro: "Whatever is unclear goes to a person, with a suggestion attached. The rest is done by the time you sit down.",
    rows: [
      { kind: "Email", from: "A customer changes an order", step: "Read", to: "Order updated, reply drafted" },
      { kind: "PDF", from: "An invoice from a supplier", step: "Check", to: "Fields verified, ready to approve" },
      { kind: "Form", from: "A new customer signs up", step: "Sort", to: "Account created, welcome sent" },
      { kind: "Sheet", from: "Numbers for the weekly report", step: "Write", to: "Dashboard fresh, summary sent" },
    ],
    note: "An example of how such a setup works, not a client's system.",
  },
  jobs: {
    label: "What we automate",
    lead: "The work nobody {dash}",
    tail: "was hired to do.",
    intro: "Pick one to begin with. The best first candidate is the task your team likes least.",
    items: [
      { icon: "inbox", title: "Shared inboxes", copy: "Messages are read, sorted and sent to the right person, with a draft reply ready to check." },
      { icon: "file", title: "Documents", copy: "Invoices, orders, contracts and forms become clean, checked data in the place where you need it." },
      { icon: "check", title: "Approvals", copy: "Requests follow your rules by amount, team or supplier. Reminders go out by themselves and every decision is recorded." },
      { icon: "chart", title: "Reports", copy: "The Monday spreadsheet becomes a live dashboard with a short written summary, sent before work starts." },
      { icon: "bot", title: "Internal answers", copy: "An assistant that answers from your own documents, shows its sources and says when it does not know." },
      { icon: "plug", title: "Connections", copy: "Email, calendar, accounting, shop and customer lists kept in step, so nobody copies between tabs." },
    ],
  },
  calculator: {
    label: "Estimate it yourself",
    lead: "What does all that",
    tail: "copying cost a year.",
    copy: "Move the sliders to match your team. It is simple arithmetic with your own numbers, not a promise. We check it properly on the call.",
    people: { label: "People doing manual admin", min: 1, max: 50, start: 6 },
    hours: { label: "Hours each spends on it per week", min: 1, max: 30, start: 8 },
    rate: { label: "Cost of one hour", min: 10, max: 120, start: 35 },
    /** Share of that time we would aim to take away; conservative on purpose. */
    share: 0.6,
    shareNote: "Assumes 60% of that time can be automated. Some work always stays human.",
  },
  pilot: {
    label: "How it starts",
    lead: "Small, paid for,",
    tail: "and useful on its own.",
    steps: [
      { when: "Day 1", title: "A free call", copy: "You show us the process that hurts most. We tell you honestly whether automation is the right fix." },
      { when: "Week 1", title: "A written plan", copy: "One workflow, a fixed price and a clear description of what done means, measured on your real data." },
      { when: "Weeks 2–3", title: "A working pilot", copy: "Built in your own accounts and shown to you every week, with a person checking anything uncertain." },
      { when: "After that", title: "Your decision", copy: "Keep it, grow it or stop there. If you continue, the pilot fee is credited in full." },
    ],
  },
  guardrails: {
    label: "Safe by design",
    lead: "AI you can explain",
    tail: "to your auditor.",
    items: [
      ["A person stays in charge", "Anything the system is unsure about waits for someone to decide. Nothing is pushed through."],
      ["Every step is recorded", "What was read, decided and changed is kept and easy to search."],
      ["Privacy from the start", "A data processing agreement comes first, and your data can stay in the EU or the UK."],
      ["No lock-in", "Code and instructions live in your repository and run in your own cloud account. You own all of it."],
    ],
  },
  faqs: [
    ["Do we have to replace our current tools?", "No. We connect to what you already use. If a tool has an API or an export, we can usually work with it."],
    ["Which AI models do you use?", "The one that fits the job and your data rules: a hosted model from one of the major providers, or a model running in your own cloud. We explain the difference on the call."],
    ["What happens when the AI gets it wrong?", "Every automation has a limit for how sure it must be. Below that limit the item goes to a person, with the suggestion attached, so mistakes are caught before they cost anything."],
    ["How much does it cost?", "The pilot has a fixed price, agreed after the first call and credited in full if you continue. Running costs such as hosting and model use are shown up front and billed at cost."],
    ["Is our data used to train AI models?", "No. We use providers and settings that do not train on your data, and we sign a data processing agreement before we handle anything personal."],
  ],
  cta: {
    lead: "Pick one process.",
    tail: "We automate it first.",
    copy: "Bring the task your team likes least. In 30 minutes you know whether it can be automated, roughly how, and what a pilot would cost.",
  },
};

/* ───────────── /launch: a first product version for founders ───────────── */

export const launch = {
  seo: {
    title: "SaaS MVP Development for Founders, Fixed Price",
    description:
      "From a validated idea to a product people sign up for and pay for. Lean SaaS MVPs with accounts, payments and weekly demos, at a fixed price.",
    keywords: [
      "SaaS MVP development",
      "MVP development company Europe",
      "build a SaaS product",
      "startup app development",
      "MVP for founders",
      "Stripe subscription app",
      "Next.js SaaS development",
      "fixed price MVP",
    ],
  },
  hero: {
    eyebrow: "For founders with a validated idea",
    lead: "Launch the product.",
    tail: "Meet paying customers.",
    intro:
      "A lean first version with sign-up, payments and the one workflow people will pay for. A demo every week, a fixed price, and the code is yours from day one.",
    primary: "Book a founder call",
    secondary: "See the plan",
  },
  proof: ["Fixed price", "Weekly demos", "The code is yours", "EU company", `Answers ${company.reply}`],
  truths: {
    label: "What founders learn early",
    items: [
      { big: "Nobody pays for a roadmap.", small: "They pay for the one thing that already works." },
      { big: "A week without a demo", small: "is a week in which you learn nothing new." },
      { big: "Your code is your company.", small: "An agency that keeps it is renting you your own product." },
    ],
  },
  inBox: {
    label: "In the first version",
    lead: "Everything a first {shop}",
    tail: "customer needs.",
    intro: "And nothing they do not. What can wait goes on a list for later, in writing.",
    items: [
      ["Sign-up and login", "Email, Google or a magic link, with password reset, and teams if you need them."],
      ["Payments", "Subscriptions, trials, plans and invoices with Stripe, plus a page where customers manage them."],
      ["Your core workflow", "The one job your product does, built properly and not mocked up."],
      ["Onboarding", "A first run that takes a new user to something useful within minutes."],
      ["Admin panel", "See your users, plans and usage, and help customers without touching the database."],
      ["Analytics and emails", "You see what people use, and they get the emails that bring them back."],
      ["Production setup", "Hosting, releases, error reports and backups, live on your own domain."],
      ["Handover", "Documentation, a walkthrough and the repository, ready for your first hire or for us to carry on."],
    ],
  },
  plan: {
    label: "The plan",
    lead: "Roughly how",
    tail: "the weeks go.",
    steps: [
      { when: "Week 1", title: "Scope", copy: "Who it is for, what the core workflow is, what is in and what is out. One written page." },
      { when: "Weeks 2–3", title: "Foundations", copy: "Accounts, payments, design system and a private link. You can click around by the end." },
      { when: "Weeks 4–7", title: "The core", copy: "The workflow your customers will pay for, built and shown to you every week." },
      { when: "Week 8", title: "Launch", copy: "Onboarding, emails, analytics and testing. Live on your domain, taking real payments." },
    ],
  },
  promises: {
    label: "What you can hold us to",
    lead: "Four promises,",
    tail: "in the contract.",
    items: [
      ["A fixed price", "Scope and price are in a written contract before any work starts."],
      ["Pay as it is built", "A deposit, then milestones. You pay as working software arrives."],
      ["Your repository", "The code is in your GitHub from the first day, and 100% yours once it is paid for."],
      ["The founder on every call", "One person runs your project from the first call to the launch."],
    ],
  },
  faqs: [
    ["How much does an MVP cost?", "It depends on the workflow, so we do not publish a number that would be wrong for you. After a 30-minute call you get a price range, and then a fixed price in writing."],
    ["I do not have designs yet. Is that a problem?", "No. We design as we go with a clean component system, and you review real screens every week instead of static pictures."],
    ["Which technology do you use?", "Usually Next.js, TypeScript, PostgreSQL and Stripe, hosted on AWS or Vercel. They are popular and well documented, so your first hire already knows them."],
    ["Can you add AI features?", "Yes, when they serve the core workflow: summarising, extracting, drafting or searching. We tell you when AI is not worth it yet."],
    ["What happens after the launch?", "Your choice. Take the code in-house, or keep us on a monthly plan for fixes and the next features."],
  ],
  cta: {
    lead: "Your first customer",
    tail: "is waiting.",
    copy: "Tell us the idea and who it is for. In 30 minutes you get an honest view of the scope, the time it takes and a price range.",
  },
};
