import { services } from "@/content/services";
import Footer from "./Footer";
import Header from "./Header";
import MotionRoot from "./MotionRoot";

const menu = services.map(({ slug, name, short, art }) => ({ slug, name, short, art }));

/** Header, page and footer, edge to edge. */
export default function SiteShell({ children }) {
  return (
    <div id="top" className="relative w-full overflow-x-clip bg-mist text-ink">
      <a
        href="#main"
        className="fixed left-3 top-3 z-[90] -translate-y-20 rounded-full bg-accent px-5 py-3 text-[15px] text-accent-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header services={menu} />
      <main id="main">{children}</main>
      <Footer />
      <MotionRoot />
    </div>
  );
}
