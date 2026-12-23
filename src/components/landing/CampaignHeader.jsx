"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowSwap, Logo } from "@/components/site/ui";
import { bookingHref, company } from "@/content/company";
import { paths } from "@/lib/routes";

const external = company.booking ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** Logo and one action. A campaign page has one thing to do, so no menu. */
export default function CampaignHeader() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header data-over="" data-solid={solid || undefined} className="site-head fixed inset-x-0 top-0 z-50">
      <div className="site-head-bar">
        <div className="gutter flex h-[68px] items-center justify-between gap-6">
          <Link href={paths.home} aria-label={`${company.short}, home`} className="flex shrink-0 items-center">
            <Logo compact />
          </Link>
          <a
            href={bookingHref}
            {...external}
            className="group inline-flex h-10 items-center gap-3 rounded-full pl-4 pr-3.5 text-[14px] transition-colors duration-300"
            style={{ background: "var(--h-fg)", color: "var(--h-bg)" }}
          >
            Book a call
            <ArrowSwap up size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
