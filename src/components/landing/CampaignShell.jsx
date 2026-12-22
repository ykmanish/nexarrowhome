import Link from "next/link";
import CookieSettings from "@/components/consent/CookieSettings";
import BookCall from "@/components/site/BookCall";
import EmailLink from "@/components/site/EmailLink";
import JsonLd from "@/components/site/JsonLd";
import MotionRoot from "@/components/site/MotionRoot";
import { Heading, Sprite } from "@/components/site/ui";
import { company } from "@/content/company";
import { paths } from "@/lib/routes";
import { siteGraph } from "@/lib/schema";
import CampaignHeader from "./CampaignHeader";

/**
 * The frame of a campaign page: the site's look with a slim header and footer,
 * and the same action again at the end in one large orange card.
 */
export default function CampaignShell({ cta, action, sprite = "arrow", children }) {
  return (
    <div id="top" className="relative w-full overflow-x-clip bg-mist text-ink">
      <JsonLd data={siteGraph()} />
      <a
        href="#main"
        className="fixed left-3 top-3 z-[90] -translate-y-20 rounded-full bg-accent px-5 py-3 text-[15px] text-accent-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <CampaignHeader />
      <main id="main">
        {children}
        <section className="edge py-1.5 md:py-2.5">
          <div data-parallax-scope className="relative flex min-h-[720px] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-accent p-6 text-[#0b0c10] md:min-h-[640px] md:rounded-4xl md:p-10 lg:p-12">
            <div data-parallax="-0.12" aria-hidden="true" className="pointer-events-none absolute right-[2%] top-[3%] w-[66%] max-w-[290px] md:right-[4%] md:top-1/2 md:w-[min(40vw,560px)] md:max-w-none md:-translate-y-1/2">
              <Sprite name={sprite} className="w-full" />
            </div>
            <div className="relative">
              <Heading size="page" lead={cta.lead} tail={cta.tail} />
              <p data-anim="rise" className="mt-6 max-w-[34rem] text-[17px] leading-relaxed md:text-[18.5px]">
                {cta.copy}
              </p>
              <div data-anim="rise" className="mt-8 flex flex-wrap items-center gap-2.5">
                <BookCall variant="dark">{action}</BookCall>
                <EmailLink className="btn btn-line" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="gutter flex flex-col gap-5 pb-8 pt-7 text-[14px] text-ink-soft md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {company.name}, registry code {company.registry}, VAT {company.vat}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href={paths.home} className="foot-link">
              Main site
            </Link>
          </li>
          <li>
            <Link href={paths.privacy} className="foot-link">
              Privacy
            </Link>
          </li>
          <li>
            <Link href={paths.terms} className="foot-link">
              Terms
            </Link>
          </li>
          <li>
            <CookieSettings className="foot-link cursor-pointer" />
          </li>
        </ul>
      </footer>
      <MotionRoot />
    </div>
  );
}
