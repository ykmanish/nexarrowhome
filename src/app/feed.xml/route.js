import { company } from "@/content/company";
import { insights } from "@/content/insights";
import { pageSeo } from "@/content/seo";
import { paths } from "@/lib/routes";
import { isoMonth } from "@/lib/schema";

/** /feed.xml: the insights as RSS, for readers and for quicker discovery. */
export const dynamic = "force-static";

const xml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const url = (path) => `${company.url}${path}`;

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(`${company.short} insights`)}</title>
    <link>${url(paths.insights)}</link>
    <atom:link href="${url("/feed.xml")}" rel="self" type="application/rss+xml"/>
    <description>${xml(pageSeo.insights.description)}</description>
    <language>en</language>
${insights
  .map(
    (a) => `    <item>
      <title>${xml(a.title.replace(/\.$/, ""))}</title>
      <link>${url(paths.article(a.slug))}</link>
      <guid isPermaLink="true">${url(paths.article(a.slug))}</guid>
      <pubDate>${new Date(isoMonth(a.date)).toUTCString()}</pubDate>
      <category>${xml(a.tag)}</category>
      <description>${xml(a.excerpt)}</description>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
