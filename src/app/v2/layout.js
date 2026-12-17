import JsonLd from "@/components/site/JsonLd";
import MotionRoot from "@/components/site/MotionRoot";
import Footer from "@/components/v2/Footer";
import Header from "@/components/v2/Header";
import { siteGraph } from "@/lib/schema";

/**
 * Version 2 of the site, under /v2: the same content in a new design, with
 * its own header and footer. Every page canonicalises to its classic
 * counterpart and is kept out of search results until v2 replaces it.
 */
export const metadata = {
  robots: { index: false, follow: true },
};

export default function V2Layout({ children }) {
  return (
    <div id="top" className="relative w-full overflow-clip bg-canvas">
      <JsonLd data={siteGraph()} />
      <Header />
      <main>{children}</main>
      <Footer />
      <MotionRoot />
    </div>
  );
}
