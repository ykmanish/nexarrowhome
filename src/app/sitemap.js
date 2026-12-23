import { company } from "@/content/company";
import { insights } from "@/content/insights";
import { contentUpdated } from "@/content/seo";
import { services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { languageAlternates } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { isoMonth } from "@/lib/schema";

const absolute = (path) => `${company.url}${path}`;
const art = (name) => [absolute(`/pictures/${name}.webp`)];

/**
 * Every public page, with its hreflang variants (one English site for every
 * market), its picture where it has one, and the date its words last changed:
 * the article's month for insights, `contentUpdated` for the rest. Search
 * engines stop trusting that date when it moves without a real change, so it
 * is not the build time.
 */
export default function sitemap() {
  const pages = [
    { path: paths.home, priority: 1, changeFrequency: "weekly" },
    { path: paths.services, priority: 0.9, changeFrequency: "monthly" },
    ...services.map((s) => ({ path: paths.service(s.slug), priority: 0.9, changeFrequency: "monthly", images: art(s.art) })),
    { path: paths.tallinn, priority: 0.9, changeFrequency: "monthly" },
    { path: paths.europe, priority: 0.9, changeFrequency: "monthly" },
    { path: paths.work, priority: 0.8, changeFrequency: "monthly" },
    ...caseStudies.map((c) => ({ path: paths.caseStudy(c.slug), priority: 0.7, changeFrequency: "monthly", images: art(c.art) })),
    { path: paths.approach, priority: 0.7, changeFrequency: "monthly" },
    { path: paths.about, priority: 0.7, changeFrequency: "monthly" },
    { path: paths.contact, priority: 0.8, changeFrequency: "yearly" },
    { path: paths.insights, priority: 0.7, changeFrequency: "weekly" },
    ...insights.map((a) => ({
      path: paths.article(a.slug),
      priority: 0.6,
      changeFrequency: "yearly",
      lastModified: isoMonth(a.date),
      images: art(a.art),
    })),
    { path: paths.automate, priority: 0.7, changeFrequency: "monthly" },
    { path: paths.launch, priority: 0.7, changeFrequency: "monthly" },
    { path: paths.privacy, priority: 0.2, changeFrequency: "yearly" },
    { path: paths.terms, priority: 0.2, changeFrequency: "yearly" },
    { path: paths.cookies, priority: 0.2, changeFrequency: "yearly" },
  ];

  return pages.map(({ path, lastModified = contentUpdated, images, ...rest }) => ({
    url: absolute(path),
    lastModified,
    ...rest,
    alternates: {
      languages: Object.fromEntries(Object.entries(languageAlternates(path)).map(([lang, p]) => [lang, absolute(p)])),
    },
    ...(images && { images }),
  }));
}
