"use client";

import { useEffect } from "react";
import { RotateCw } from "lucide-react";
import EmailLink from "@/components/site/EmailLink";
import { Button, Ground, Logo, Sprite, Words, cx } from "@/components/site/ui";
import { repaintBars } from "@/lib/bars";
import { COURT } from "@/lib/brand";
import { paths } from "@/lib/routes";

/**
 * Stands in for a page that broke while it was open. The ways out are full
 * page loads on purpose: after a crash the running app is not to be trusted,
 * a fresh one is. `bare` brings the logo along where there is no site header.
 */
export default function ErrorView({ bare = false }) {
  // It takes the place of a page without a change of address.
  useEffect(() => repaintBars(), []);

  return (
    <section data-hero="dark" data-ground="blue" className="relative isolate overflow-hidden text-white">
      <title>This page did not load | Nexarrow</title>
      <meta name="theme-color" content={COURT.blue} />
      <Ground name="blue" tall="phone" eager head veil="corner" className="in-ground -z-10" imgClassName="md:origin-top-right md:scale-[1.18]" />

      {bare && (
        <a href={paths.home} aria-label="Nexarrow, home" className="gutter absolute left-0 top-0 z-10 flex h-[68px] items-center">
          <Logo onDark compact />
        </a>
      )}

      <div className={cx("gutter relative flex flex-col justify-end gap-10 pb-7 pt-[78px] md:pb-10", bare ? "min-h-[max(640px,100svh)]" : "min-h-[max(640px,92svh)] md:min-h-[max(600px,92svh)]")}>
        <div aria-hidden="true" className="pointer-events-none flex justify-center lg:absolute lg:inset-y-0 lg:right-[6%] lg:items-center lg:pt-14">
          <div className="in-toss w-[min(70vw,36svh)] shrink-0 lg:w-[min(35vw,62svh)]">
            <Sprite name="ball" eager sizes="(min-width: 1024px) 35vw, 50vw" className="w-full" />
          </div>
        </div>

        <div className="relative">
          <h1 className="in-words max-w-[11.5em] lg:max-w-[min(11.5em,56vw)] font-display text-[clamp(2.6rem,6.1vw,7.5rem)] leading-[0.98] tracking-[-0.045em]">
            <span className="block text-balance">
              <Words text="Sorry, this page" />
            </span>{" "}
            <span className="block text-balance" style={{ "--d": "0.32s" }}>
              <Words text="did not load." />
            </span>
          </h1>
          <div className="in-lift mt-6 flex flex-col gap-7 md:mt-8 md:max-w-[44rem]" style={{ "--d": "0.7s" }}>
            <p className="max-w-[36rem] text-pretty text-[16.5px] leading-relaxed md:text-[18px]">
              The fault is on our side, not yours. Loading the page again nearly always helps. If it does not, write to us and we will answer.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={() => window.location.reload()} className="btn btn-white justify-between">
                <span className="relative whitespace-nowrap">Load it again</span>
                <RotateCw size={17} strokeWidth={1.7} aria-hidden="true" className="relative" />
              </button>
              <Button href={paths.home} variant="ghost" external>
                Back to the start
              </Button>
              <EmailLink className="btn btn-ghost" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
