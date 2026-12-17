import Image from "next/image";
import { company } from "@/content/company";
import { cx } from "@/components/site/ui";
import { BOOK_HREF, PHOTOS } from "./data";
import { Phone } from "./Phone";
import { BrandMark, Button, Icon } from "./ui";

/**
 * The opening, after the reference: a forest band with a mint-to-lime
 * headline, one lime action, a line of proof, and a phone at the centre of a
 * fan of cards, cut off by the bottom edge of the band.
 */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-(--n1-forest) text-white">
      <div className="n1-grid absolute inset-0" aria-hidden="true" />
      <div className="n1-glow top-[-260px] left-1/2 h-[520px] w-[900px] -translate-x-1/2 opacity-30" aria-hidden="true" />

      <div className="n1-wrap relative pt-[132px] text-center md:pt-[150px]">
        <a
          data-anim="rise"
          href={company.registerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white/8 py-1.5 pr-3.5 pl-1.5 text-[13px] text-white/80 ring-1 ring-white/12 transition-colors hover:bg-white/12"
        >
          <span className="rounded-full bg-(--n1-lime) px-2.5 py-0.5 text-[12px] text-(--n1-ink) max-sm:hidden">New</span>
          <span className="max-sm:pl-2">Software, SaaS and AI, built in the EU</span>
          <Icon name="out" size={14} />
        </a>

        <h1
          data-anim="rise"
          data-anim-delay="0.05"
          className="mx-auto mt-6 max-w-[880px] text-[clamp(2.7rem,6.2vw,5.4rem)] leading-[0.98] tracking-[-0.045em] text-balance"
        >
          <span className="n1-gradient-text">Custom software that gets work done.</span>
        </h1>

        <p
          data-anim="rise"
          data-anim-delay="0.1"
          className="mx-auto mt-6 max-w-[560px] text-[16.5px] leading-relaxed text-white/72 text-pretty"
        >
          We build software, SaaS and AI automation for growing teams in the UK, Europe, the US and India, so less of your
          day goes on manual work and more of it goes on the business.
        </p>

        <div data-anim="rise" data-anim-delay="0.15" className="mt-8 flex flex-col items-center gap-3">
          <Button href={BOOK_HREF} size="lg" icon="arrow">
            Book a free call
          </Button>
          <p className="text-[13px] text-white/55">Fixed price per scope. Invoiced from our EU company.</p>
        </div>

        <div data-anim="rise" data-anim-delay="0.2" className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13.5px] text-white/75">
          <span className="flex items-center gap-1.5">
            <BrandMark className="size-[18px]" />
            Reg. {company.registry}
          </span>
          <span className="h-3.5 w-px bg-white/20" />
          <span className="flex items-center gap-1.5">
            <Icon name="clock" size={15} className="text-(--n1-lime)" />
            Replies {company.reply}
          </span>
          <span className="hidden h-3.5 w-px bg-white/20 sm:block" />
          <span className="hidden items-center gap-1.5 sm:flex">
            <Icon name="shield" size={15} className="text-(--n1-lime)" />
            You own 100% of the code
          </span>
        </div>
      </div>

      <HeroStage />
    </section>
  );
}

/** A photo card in the fan. */
function PhotoCard({ photo, className, style, rotate, delay = 0, children }) {
  return (
    <div className={cx("absolute", className)} style={style}>
      <div data-anim="rise" data-anim-delay={delay}>
        <div className="n1-bob" style={{ animationDelay: `${-delay * 6}s` }}>
          <div
            className="relative overflow-hidden rounded-[22px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/15"
            style={{ transform: `rotate(${rotate}deg)`, width: "100%", aspectRatio: "3 / 4" }}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes="240px" className="object-cover" />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroStage() {
  return (
    <div className="relative mx-auto mt-12 h-[400px] max-w-[1240px] sm:h-[440px] md:mt-14 md:h-[470px]" aria-hidden="true">
      <div className="n1-glow bottom-[-180px] left-1/2 h-[560px] w-[min(1000px,140vw)] -translate-x-1/2" />

      {/* far left */}
      <PhotoCard
        photo={PHOTOS.devs}
        rotate={-9}
        delay={0.35}
        className="top-[165px] hidden w-[160px] xl:block"
        style={{ left: "calc(50% - 560px)" }}
      />
      {/* left */}
      <PhotoCard
        photo={PHOTOS.team}
        rotate={-5}
        delay={0.25}
        className="top-[70px] hidden w-[180px] sm:block lg:w-[200px]"
        style={{ left: "calc(50% - 375px)" }}
      >
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11.5px] text-(--n1-ink) backdrop-blur">
          <span className="size-1.5 rounded-full bg-[#22a45d]" /> Weekly demo
        </span>
      </PhotoCard>

      {/* the phone */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2">
        <div data-anim="rise" data-anim-delay="0.15">
          <Phone scale={0.86} className="sm:hidden" />
          <Phone scale={0.98} className="hidden sm:block" />
        </div>
      </div>

      {/* right: a mint card with a milestone sign-off */}
      <div className="absolute top-[64px] z-10 hidden w-[180px] sm:block lg:w-[200px]" style={{ left: "calc(50% + 178px)" }}>
        <div data-anim="rise" data-anim-delay="0.3">
          <div className="n1-bob" style={{ animationDelay: "-2.2s" }}>
            <div
              className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-[linear-gradient(160deg,#c9f7dc_0%,#8fe3b3_55%,#5cc98f_100%)] p-4 text-left text-(--n1-ink) shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]"
              style={{ transform: "rotate(6deg)" }}
            >
              <span className="text-[11.5px] text-(--n1-ink)/60">Milestone</span>
              <p className="mt-1 text-[22px] leading-[1.05] tracking-[-0.03em]">Signed off</p>
              <div className="mt-4 rounded-[14px] bg-white/80 p-3 backdrop-blur">
                {["Scope agreed", "Demo approved", "Invoice 2 of 3"].map((t) => (
                  <p key={t} className="flex items-center gap-2 py-1 text-[12px]">
                    <span className="grid size-4 place-items-center rounded-full bg-(--n1-forest) text-(--n1-lime)">
                      <Icon name="check" size={10} strokeWidth={3} />
                    </span>
                    {t}
                  </p>
                ))}
              </div>
              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-full bg-(--n1-forest) py-1.5 pr-1.5 pl-3 text-[11.5px] text-white">
                Next: launch
                <span className="grid size-6 place-items-center rounded-full bg-(--n1-lime) text-(--n1-ink)">
                  <Icon name="arrow" size={13} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* far right */}
      <PhotoCard
        photo={PHOTOS.office}
        rotate={9}
        delay={0.4}
        className="top-[165px] hidden w-[160px] xl:block"
        style={{ left: "calc(50% + 400px)" }}
      />
    </div>
  );
}
