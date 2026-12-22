import { audiences } from "@/content/company";
import { insights } from "@/content/insights";
import { services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { v2 } from "@/lib/routes";

/**
 * What v2 adds on top of the shared content: a photograph and an icon name
 * for each service line, and the offer cards the services carousel shows.
 * Photos are the site's own free-licence stock (Unsplash).
 */

const study = (slug) => caseStudies.find((c) => c.slug === slug) || caseStudies[0];
const article = (slug) => insights.find((a) => a.slug === slug)?.photo || audiences[1].photo;

/** Every distinct photograph the site has, by what it shows. */
export const PHOTOS = {
  hero: audiences[0].photo,
  office: audiences[1].photo,
  devs: audiences[2].photo,
  desk: study("approval-workflow").photo,
  clinic: study("clinic-assistant").photo,
  logistics: study("logistics-portal").photo,
  laptop: article("custom-software-vs-forced-tools"),
  warehouse: insights.find((a) => a.tag === "AI")?.photo || audiences[1].photo,
  servers: article("infrastructure-decisions-reduce-friction"),
  coding: insights.find((a) => a.tag === "SaaS")?.photo || audiences[2].photo,
  whiteboard: insights.find((a) => a.tag === "Engineering")?.photo || audiences[1].photo,
};

/** The newer playbooks have no photograph of their own. */
export const photoOf = (cs) => cs.photo || PHOTOS.office;

export const SERVICE_LOOK = {
  "software-development": { photo: PHOTOS.coding, icon: "code", tag: "Core service" },
  "saas-platforms": { photo: PHOTOS.whiteboard, icon: "layers", tag: "Product" },
  "cloud-infrastructure": { photo: PHOTOS.servers, icon: "cloud", tag: "Infrastructure" },
  "ai-solutions": { photo: PHOTOS.warehouse, icon: "spark", tag: "Automation" },
  "web-development": { photo: PHOTOS.laptop, icon: "search", tag: "Websites" },
  "web-app-development": { photo: PHOTOS.coding, icon: "layers", tag: "Web apps" },
  "mobile-app-development": { photo: PHOTOS.devs, icon: "chat", tag: "Mobile" },
  "ecommerce-development": { photo: PHOTOS.logistics, icon: "wallet", tag: "Online stores" },
  "ui-ux-design": { photo: PHOTOS.whiteboard, icon: "hand", tag: "Design" },
  "support-maintenance": { photo: PHOTOS.office, icon: "shield", tag: "Care" },
};

/** The services carousel: the four lines, then two offers people ask for by name. */
export const OFFERS = [
  ...services.map((s) => ({
    href: v2.service(s.slug),
    title: s.name,
    copy: s.copy,
    ...SERVICE_LOOK[s.slug],
  })),
  {
    href: v2.service("saas-platforms"),
    title: "MVP development",
    copy: "A lean first version with accounts, billing and the one workflow that matters, demoed every week.",
    photo: PHOTOS.devs,
    icon: "rocket",
    tag: "Startups",
  },
  {
    href: v2.service("software-development"),
    title: "Integrations & APIs",
    copy: "Your ERP, CRM and finance tools talking to each other, so nobody types the same order twice.",
    photo: PHOTOS.logistics,
    icon: "flow",
    tag: "Connected",
  },
];

/** The four markets, as small round badges. */
export const MARKETS = [
  { code: "UK", tone: "bg-[#2f5bff] text-white" },
  { code: "EU", tone: "bg-[#ffd23f] text-[#0d0d0d]" },
  { code: "US", tone: "bg-[#ff6b2c] text-white" },
  { code: "IN", tone: "bg-[#cff27f] text-[#0d0d0d]" },
];
