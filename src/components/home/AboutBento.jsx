import Image from "next/image";
import { BarChart3, Cloud, Code2, Globe2, Layers, Maximize2, Sparkles } from "lucide-react";
import { audiences, company } from "@/content/company";
import { Label, cx } from "@/components/site/ui";

/** A round icon set inline in the headline, like a word of its own. */
function Bubble({ Icon, className }) {
  return (
    <span
      data-anim="scale"
      className={cx("mx-[0.12em] inline-grid size-[0.95em] translate-y-[-0.06em] place-items-center rounded-full align-middle", className)}
    >
      <Icon className="size-[0.5em]" strokeWidth={1.8} />
    </span>
  );
}

/**
 * "About us" in the bento layout: a centred headline with icon bubbles set
 * into it, then four cards of figures we can stand behind (a photo card, a
 * soft card, a tall lime card and a black one). Numbers count up on enter.
 */
export default function AboutBento() {
  const photo = audiences[1].photo;

  return (
    <section className="gutter py-20 lg:py-28">
      <div className="text-center">
        <div data-anim="fade" className="flex justify-center">
          <Label>About us</Label>
        </div>
        <h2 className="mx-auto mt-6 max-w-[22ch] text-balance font-display text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.1] tracking-[-0.035em] text-ink">
          <span data-anim="rise" className="block">
            An EU software partner
            <Bubble Icon={Code2} className="bg-[#0d0d0d] text-lime dark:ring-1 dark:ring-white/20" /> building smarter
          </span>
          <span data-anim="rise" data-anim-delay="0.1" className="block text-ink/40 dark:text-ink/50">
            and more <Bubble Icon={Sparkles} className="bg-lime text-lime-ink" /> adaptive systems.
          </span>
        </h2>
      </div>

      <div
        data-anim="card"
        data-stagger
        className="mt-14 grid gap-3 md:grid-cols-2 lg:mt-20 lg:h-[440px] lg:grid-cols-[1.15fr_1fr_1fr]"
      >
        {/* Photo with a white figure card. */}
        <div className="relative min-h-[380px] overflow-hidden rounded-[24px] bg-[#cfe3f5] p-4">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 34vw, 100vw" className="object-cover" />
          <div className="relative flex items-start justify-between">
            <span className="rounded-full bg-paper/90 px-3 py-1 font-display text-[14px] tracking-wide text-ink backdrop-blur">
              NEXARROW
            </span>
            <span className="grid size-10 place-items-center rounded-full bg-paper/90 text-ink backdrop-blur">
              <BarChart3 size={16} strokeWidth={1.8} />
            </span>
          </div>
          <div className="absolute inset-x-4 bottom-4 rounded-[18px] bg-paper p-5">
            <p className="font-display text-[56px] leading-none tracking-[-0.04em] text-ink">
              <span data-count="4" data-count-pad="1">4</span>
              <span className="text-ink/40">+</span>
            </p>
            <p className="mt-2 max-w-[30ch] text-[15px] leading-snug text-ink-soft">
              Disciplines under one roof: product, software, AI and cloud.
            </p>
          </div>
        </div>

        {/* Ownership. */}
        <div className="flex flex-col justify-between rounded-[24px] bg-mist p-7">
          <div>
            <p className="text-[14.5px] text-muted">Commitment to ownership</p>
            <p className="mt-3 font-display text-[64px] leading-none tracking-[-0.045em] text-ink">
              <span data-count="100" data-count-pad="1">100</span>%
            </p>
          </div>
          <div>
            <span className="flex -space-x-2">
              {[Code2, Layers, Cloud, Sparkles].map((Icon, i) => (
                <span key={i} className="grid size-10 place-items-center rounded-full border-2 border-mist bg-[#0d0d0d] text-lime">
                  <Icon size={15} strokeWidth={1.8} />
                </span>
              ))}
            </span>
            <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">
              Every line of code lands in your own repository from day one, and it is yours once paid.
            </p>
          </div>
        </div>

        {/* Reply time, tall lime, over the markets card. */}
        <div className="grid gap-3 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1 lg:grid-rows-[1.55fr_1fr]">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-lime p-7 text-lime-ink">
            <div>
              <p className="text-[14.5px] text-lime-ink/70">Reply time</p>
              <p className="mt-3 font-display text-[64px] leading-none tracking-[-0.045em]">
                <span data-count="24" data-count-pad="2">24</span>h
              </p>
            </div>
            <p className="max-w-[24ch] text-[15.5px] leading-snug text-lime-ink/80">
              Every message answered {company.reply}, with a written summary after each call.
            </p>
            <span className="absolute bottom-4 right-4 grid size-20 place-items-center rounded-[20px] bg-white/35 text-lime-ink">
              <Maximize2 size={28} strokeWidth={1.4} />
            </span>
          </div>
          <div className="relative flex items-center justify-between overflow-hidden rounded-[24px] bg-[#0d0d0d] p-7 text-white dark:bg-[#1f1f1d] dark:ring-1 dark:ring-white/10">
            <div>
              <p className="text-[14.5px] text-white/60">Markets</p>
              <p className="mt-1 text-[15px] text-white/85">UK · EU · US · India</p>
            </div>
            <p className="flex items-center gap-3 font-display text-[52px] leading-none tracking-[-0.04em]">
              <span data-count="4" data-count-pad="2">04</span>
              <Globe2 size={30} strokeWidth={1.3} className="text-lime" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
