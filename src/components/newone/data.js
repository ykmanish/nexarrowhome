import { audiences, company, deliveryPath, faqs, safeguards } from "@/content/company";
import { insights } from "@/content/insights";
import { services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { paths } from "@/lib/routes";

/**
 * Content for /newone. Every fact comes from src/content, so the page says
 * nothing the main site does not; what is added here is how this design
 * presents it (tab labels, chips, mock-up screens, card colours).
 */

const study = (slug) => caseStudies.find((c) => c.slug === slug) || caseStudies[0];
const articlePhoto = (tag) => insights.find((a) => a.tag === tag)?.photo || audiences[1].photo;

export const PHOTOS = {
  team: audiences[0].photo,
  office: audiences[1].photo,
  devs: audiences[2].photo,
  clinic: study("clinic-assistant").photo,
  coding: articlePhoto("SaaS"),
  whiteboard: articlePhoto("Engineering"),
  servers: articlePhoto("Cloud"),
  warehouse: articlePhoto("AI"),
};

export const BOOK_HREF = company.booking || `${paths.contact}#book`;
export const MAIL_HREF = `mailto:${company.email}`;

const service = (slug) => services.find((s) => s.slug === slug);

/** The four service lines as the feature tabs. `screen` names the phone mock-up. */
export const FEATURES = [
  {
    slug: "software-development",
    tab: "Custom Software",
    icon: "code",
    eyebrow: ["Built around you", "Weekly demos", "Your code"],
    title: "Software that fits the way your team works",
    copy: service("software-development").copy,
    points: ["Web apps and internal tools", "APIs and integrations", "Admin panels and dashboards"],
    href: paths.service("software-development"),
    cta: "Explore custom software",
    screen: "approvals",
    toast: { icon: "check", title: "Request #1042 approved", note: "Sent to the ERP automatically", action: "View" },
    photo: PHOTOS.coding,
    overlay: { chip: "Every week", value: "Live demo", pill: "On your staging link", foot: "You own 100% of the code" },
  },
  {
    slug: "saas-platforms",
    tab: "SaaS Platforms",
    icon: "layers",
    eyebrow: ["Multi-tenant", "Billing", "Roles"],
    title: "A SaaS product people can sign up to and pay for",
    copy: service("saas-platforms").copy,
    points: ["Accounts, roles and permissions", "Subscription billing", "Dashboards customers use daily"],
    href: paths.service("saas-platforms"),
    cta: "Explore SaaS platforms",
    screen: "saas",
    toast: { icon: "spark", title: "New sign-up", note: "Pro plan, card on file", action: "Open" },
    photo: PHOTOS.whiteboard,
    overlay: { chip: "From idea", value: "First users", pill: "Lean MVP first", foot: "Multi-tenant from day one" },
  },
  {
    slug: "cloud-infrastructure",
    tab: "Cloud & DevOps",
    icon: "cloud",
    eyebrow: ["CI/CD", "Monitoring", "UK & EU hosting"],
    title: "Releases that ship themselves, safely",
    copy: service("cloud-infrastructure").copy,
    points: ["Automated release pipelines", "Monitoring, logs and alerts", "Hosting in London or the EU"],
    href: paths.service("cloud-infrastructure"),
    cta: "Explore cloud infrastructure",
    screen: "deploys",
    toast: { icon: "rocket", title: "Deployed to production", note: "All checks passed", action: "Logs" },
    photo: PHOTOS.servers,
    overlay: { chip: "Your data", value: "In region", pill: "London or Frankfurt", foot: "UK and EU GDPR by default" },
  },
  {
    slug: "ai-solutions",
    tab: "AI Automation",
    icon: "spark",
    eyebrow: ["Assistants", "Retrieval", "Automation"],
    title: "AI that clears the busywork, not just a demo",
    copy: service("ai-solutions").copy,
    points: ["Assistants on your own documents", "Hand-off to staff with context", "Workflows that run themselves"],
    href: paths.service("ai-solutions"),
    cta: "Explore AI solutions",
    screen: "assistant",
    toast: { icon: "chat", title: "Handed to reception", note: "Full conversation attached", action: "Reply" },
    photo: PHOTOS.warehouse,
    overlay: { chip: "Answers from", value: "Your docs", pill: "Approved sources only", foot: "Hands off what it cannot answer" },
  },
];

/** The use-case rail: one card per playbook, each with its own panel colour. */
const PANEL = [
  { bg: "var(--n1-forest)", fg: "#ffffff", sub: "rgba(255,255,255,.7)" },
  { bg: "var(--n1-sky)", fg: "var(--n1-ink)", sub: "var(--n1-soft)" },
  { bg: "var(--n1-lime)", fg: "var(--n1-ink)", sub: "var(--n1-soft)" },
  { bg: "var(--n1-sand)", fg: "var(--n1-ink)", sub: "var(--n1-soft)" },
  { bg: "var(--n1-pine)", fg: "#ffffff", sub: "rgba(255,255,255,.7)" },
];

export const USE_CASES = caseStudies.map((cs, i) => ({
  href: paths.caseStudy(cs.slug),
  title: cs.title,
  summary: cs.summary,
  sector: cs.sector.split("·")[0].trim(),
  photo: cs.photo,
  panel: PANEL[i % PANEL.length],
}));

/** Commitments, not results: each figure is something we hold ourselves to. */
export const PROMISES = [
  { value: 24, suffix: "h", label: "Reply time", copy: "Every enquiry and every message answered within a day." },
  { value: 100, suffix: "%", label: "Code ownership", copy: "Work lands in your own repository from day one." },
  { value: 1, suffix: "", label: "Demo every week", copy: "Working software on a staging link, not a status report." },
  { value: 4, suffix: "", label: "Markets served", copy: "The UK, the EU, the US and India, in your business hours." },
];

export const STEPS = deliveryPath;

/** Safeguards, with an icon each; the first two get the large bento tiles. */
const SAFEGUARD_ICONS = ["file", "lock", "wallet", "branch", "demo", "clock"];
export const SAFEGUARDS = safeguards.map((s, i) => ({ ...s, icon: SAFEGUARD_ICONS[i] || "check" }));

export const PLANS = [
  {
    name: "Start small",
    value: "Pilot",
    note: "Credited in full if you continue",
    copy: "A paid audit or pilot to prove the idea before you commit to the full build.",
    points: ["A short, fixed scope", "A written plan you keep", "Credited against the build"],
    cta: "Talk it through",
  },
  {
    name: "Build",
    value: "Fixed price",
    note: "Paid 40 / 40 / 20",
    copy: "One price for an agreed scope, paid as working software arrives: deposit, milestone and launch.",
    points: ["Scope and price in writing", "A demo every week", "Code in your repository", "NDA on request"],
    cta: "Get a fixed quote",
    featured: "Most projects",
  },
  {
    name: "After launch",
    value: "Monthly",
    note: "Paid monthly in advance",
    copy: "Support, fixes and new features once you are live, so the product keeps improving.",
    points: ["Monitoring and updates", "Fixes and small features", "A monthly look at what to improve"],
    cta: "Talk it through",
  },
];

export const FAQS = [0, 1, 5, 6, 3, 15].map((i) => faqs[i]).filter(Boolean);

export const STACK = [
  { name: "React", icon: "atom" },
  { name: "Next.js", icon: "triangle" },
  { name: "TypeScript", icon: "braces" },
  { name: "Node.js", icon: "hexagon" },
  { name: "PostgreSQL", icon: "data" },
  { name: "Python", icon: "terminal" },
  { name: "AWS", icon: "cloud" },
  { name: "Docker", icon: "boxes" },
];

/** Header menus. Service links switch the feature tab on this page. */
export const NAV = {
  services: FEATURES.map((f) => ({ slug: f.slug, name: f.tab, icon: f.icon, note: service(f.slug).short })),
  resources: [
    { href: paths.work, name: "Playbooks", note: "How we solve common problems" },
    { href: paths.insights, name: "Insights", note: "Notes on building software" },
    { href: paths.about, name: "About", note: "The company behind the work" },
    { href: paths.partners, name: "Partners", note: "Agencies and freelancers" },
  ],
};

export const FOOTER = [
  {
    title: "Services",
    links: services.map((s) => ({ href: paths.service(s.slug), label: s.name })),
  },
  {
    title: "Company",
    links: [
      { href: paths.about, label: "About" },
      { href: paths.work, label: "Playbooks" },
      { href: paths.insights, label: "Insights" },
      { href: paths.partners, label: "Partners" },
      { href: paths.contact, label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: paths.privacy, label: "Privacy policy" },
      { href: paths.terms, label: "Terms and conditions" },
      { href: company.registerUrl, label: "Business register", external: true },
    ],
  },
];
