import Link from "next/link";
import CookieSettings from "@/components/consent/CookieSettings";
import BookCall from "@/components/site/BookCall";
import EmailLink from "@/components/site/EmailLink";
import JsonLd from "@/components/site/JsonLd";
import MotionRoot from "@/components/site/MotionRoot";
import { Heading, Sprite, cx, objectShape } from "@/components/site/ui";
import { company } from "@/content/company";
import { paths } from "@/lib/routes";
import { siteGraph } from "@/lib/schema";
import CampaignHeader from "./CampaignHeader";

/**
 * The frame of a campaign page: the site's look with a slim header and footer,
 * and the same action again at the end in one large orange card.
 */
export default function CampaignShell({ cta, action, sprite = "phone", children }) {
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
          <div data-parallax-scope className="relative flex flex-col overflow-hidden rounded-[1.75rem] bg-accent p-6 text-[#0b0c10] md:min-h-[680px] md:justify-end md:rounded-4xl md:p-10 lg:p-12">
            {/* A phone rising out of the lower edge: below the words on phones, beside them from tablets up. */}
            <div aria-hidden="true" className="pointer-events-none order-last -mb-6 mt-9 h-[330px] md:absolute md:right-[7%] md:top-[9%] md:m-0 md:h-auto">
              <div data-parallax="-0.05" className={cx("mx-auto", objectShape(sprite) === "tall" ? "w-[64%] max-w-[250px] md:w-[min(31vw,430px)] md:max-w-none" : "w-full md:w-[min(48vw,760px)]")}>
                <Sprite name={sprite} sizes="(min-width: 768px) 31vw, 46vw" className="w-full" />
              </div>
            </div>
            <div className="relative md:max-w-[56%]">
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
