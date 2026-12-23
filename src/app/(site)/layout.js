import JsonLd from "@/components/site/JsonLd";
import SiteShell from "@/components/site/SiteShell";
import { siteGraph } from "@/lib/schema";

/**
 * The company and the website as structured data, on every page of the site.
 * It comes last: in front of the page it would hold up the heading.
 */
export default function SiteLayout({ children }) {
  return (
    <SiteShell>
      {children}
      <JsonLd data={siteGraph()} />
    </SiteShell>
  );
}
