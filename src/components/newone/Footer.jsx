import Image from "next/image";
import Link from "next/link";
import { company } from "@/content/company";
import { BOOK_HREF, FOOTER, MAIL_HREF } from "./data";
import { BrandMark, Button, Icon } from "./ui";

/** Forest footer: the brand and an action, link columns, company details, and the name set large. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-(--n1-deep) text-white">
      <div className="n1-wrap relative pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="/newone" className="inline-flex items-center gap-2.5" aria-label="Nexarrow">
              <BrandMark className="size-[34px]" />
              <Image src="/brand/wordmark-white.png" alt="" width={122} height={17} />
            </Link>
            <p className="mt-5 max-w-[340px] text-[14.5px] leading-relaxed text-white/60">
              Custom software, SaaS platforms, cloud and AI for growing teams in the UK, Europe, the US and India.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <Button href={BOOK_HREF} size="sm" icon="arrow">
                Book a call
              </Button>
              <Button href={MAIL_HREF} tone="ghost" size="sm">
                <Icon name="mail" size={15} />
                {company.email}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {FOOTER.map((col) => (
              <div key={col.title}>
                <p className="text-[12.5px] tracking-[0.12em] text-white/40 uppercase">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-[14.5px] text-white/75 transition-colors hover:text-(--n1-lime)">
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className="text-[14.5px] text-white/75 transition-colors hover:text-(--n1-lime)">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-[12.5px] tracking-[0.12em] text-white/40 uppercase">Contact</p>
              <address className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-white/75 not-italic">
                <p>{company.name}</p>
                <p className="text-white/55">{company.address}</p>
                <p className="text-white/55">Reg. {company.registry}</p>
                <p className="text-white/55">VAT {company.vat}</p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 py-6 text-[13px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>Registered in Tallinn, Estonia, in the European Union.</p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[0.2em] text-center text-[clamp(5rem,21vw,20rem)] leading-[0.8] tracking-[-0.06em] text-transparent select-none"
        style={{
          background: "linear-gradient(180deg, rgba(207,242,127,.3), rgba(207,242,127,0) 90%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        nexarrow
      </p>
    </footer>
  );
}
