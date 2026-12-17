import MotionRoot from "@/components/site/MotionRoot";
import Footer from "@/components/newone/Footer";
import Header from "@/components/newone/Header";
import "./newone.css";

/**
 * /newone: a standalone redesign of the home page, with its own header,
 * footer and colours. It is kept out of search results and points search
 * engines at the live home page, so the two never compete.
 */
export const metadata = {
  title: { absolute: "Nexarrow: Custom Software That Gets Work Done" },
  description:
    "Custom software, SaaS platforms, cloud infrastructure and AI automation for growing teams in the UK, Europe, the US and India. Fixed prices, weekly demos, and you own the code.",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function NewOneLayout({ children }) {
  return (
    <div className="n1 relative min-h-screen w-full overflow-clip">
      <Header />
      <main>{children}</main>
      <Footer />
      <MotionRoot />
    </div>
  );
}
