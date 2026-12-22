import { company, faqs } from "@/content/company";
import { insights } from "@/content/insights";
import { automate, launch } from "@/content/landing";
import { locations } from "@/content/locations";
import { marketsLine, pageSeo } from "@/content/seo";
import { services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { paths } from "@/lib/routes";

/**
 * /llms.txt: a plain summary of the company and links to every page, for AI
 * assistants and AI search (the llmstxt.org convention). Built from the same
 * content as the site, so it never drifts from what the pages say.
 */
export const dynamic = "force-static";

const link = (title, path, about) => `- [${title.replace(/\.$/, "")}](${company.url}${path}): ${about}`;

export function GET() {
  const text = [
    `# ${company.short}`,
    "",
    `> ${pageSeo.home.description}`,
    "",
    `${company.name} is a web, app and software development company registered in Tallinn, Estonia (${company.address}; registry code ${company.registry}, VAT ${company.vat}). It designs and builds websites, web apps, mobile apps, online stores, custom software and AI features, and looks after them once they are live. It works remotely with clients in ${marketsLine}, at a fixed price, with a working demo every week and payment by milestone. The client owns the code. Contact: ${company.url}${paths.contact}.`,
    "",
    "## Services",
    "",
    ...services.map((s) => link(s.seo.serviceType, paths.service(s.slug), s.seo.description)),
    "",
    "## Where we work",
    "",
    ...locations.map((l) => link(l.seo.title, `/${l.slug}`, l.seo.description)),
    "",
    "## Company",
    "",
    link("About", paths.about, pageSeo.about.description),
    link("How we work", paths.approach, pageSeo.approach.description),
    link("Contact", paths.contact, pageSeo.contact.description),
    "",
    "## Playbooks",
    "",
    "Step-by-step plans for typical projects. They are examples of how the company would run the work, not past client work.",
    "",
    ...caseStudies.map((c) => link(c.seo.title, paths.caseStudy(c.slug), c.seo.description)),
    "",
    "## Insights",
    "",
    ...insights.map((a) => link(a.title, paths.article(a.slug), a.excerpt)),
    "",
    "## Focused offers",
    "",
    link(automate.seo.title, paths.automate, automate.seo.description),
    link(launch.seo.title, paths.launch, launch.seo.description),
    "",
    "## Optional",
    "",
    link("Privacy policy", paths.privacy, pageSeo.privacy.description),
    link("Terms and conditions", paths.terms, pageSeo.terms.description),
    link("Cookie policy", paths.cookies, pageSeo.cookies.description),
    "",
    "## FAQ",
    "",
    ...faqs.flatMap(([q, a]) => [`### ${q}`, "", a, ""]),
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
