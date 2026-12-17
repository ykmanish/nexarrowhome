import Footer from "./Footer";
import Header from "./Header";
import MotionRoot from "./MotionRoot";

/** Header, page and footer, edge to edge. */
export default function SiteShell({ children }) {
  return (
    <div id="top" className="relative w-full overflow-clip bg-paper">
      <Header />
      <main>{children}</main>
      <Footer />
      <MotionRoot />
    </div>
  );
}
