import { bookingHref, company, promises, testimonials } from "@/content/company";
import { CardDevice, Chip, Ground, Heading, Label, RoundArrow, Section } from "@/components/site/ui";
import PromiseSlider from "./PromiseSlider";

/**
 * Where a site usually shows quotes from clients. Until there are real ones
 * (content/company.js, `testimonials`), it shows what a client can hold us
 * to, as what it is: our own promises, not somebody's praise.
 */
export default function Promises() {
  const real = testimonials.length > 0;
  const items = real
    ? testimonials.map((t) => ({ quote: t.quote, title: t.name, detail: [t.role, t.company].filter(Boolean).join(", ") }))
    : promises;
  const external = company.booking ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Section id="promises" className="pb-10 md:pb-14 lg:pb-16">
      <div data-anim="fade">
        <Label>{real ? "What clients say" : "What you can hold us to"}</Label>
      </div>
      {real ? (
        <Heading className="mt-6 lg:mt-8" lead="In the words {ball}" tail="of our clients." />
      ) : (
        <Heading className="mt-6 lg:mt-8" lead="Trust starts {ball} with" tail="a promise you can check." />
      )}

      <div className="-mx-2.5 mt-10 grid gap-3 md:-mx-5 md:gap-5 lg:mt-16 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <div data-anim="rise" className="min-h-[460px] lg:min-h-[560px]">
          <PromiseSlider items={items} mark={real} label={real ? "Client" : "Our promise"} />
        </div>
        <a
          data-anim="rise"
          data-anim-delay="0.1"
          href={bookingHref}
          {...external}
          className="group relative flex flex-col overflow-hidden rounded-[1.75rem] p-6 text-white md:rounded-4xl md:p-8"
        >
          <Ground name="blue" tall veil="upper" />
          <span className="relative flex items-start justify-between gap-5">
            <Chip tone="white">30 minutes, free</Chip>
            <RoundArrow tone="white" className="size-14 lg:size-16" icon={22} />
          </span>
          <span className="relative mt-4 block font-display text-[clamp(1.7rem,2.3vw,2.7rem)] leading-[1.04] tracking-[-0.035em]">
            Test us with
            <br />a first call
          </span>
          <CardDevice name="phone" sizes="(min-width: 1024px) 25vw, 50vw" className="-mx-6 -mb-6 mt-8 min-h-[340px] md:-mx-8 md:-mb-8" imgClassName="w-[74%] max-w-[340px]" />
        </a>
      </div>
    </Section>
  );
}
