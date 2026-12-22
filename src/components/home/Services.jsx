import { Layers, Users } from "lucide-react";
import { services } from "@/content/services";
import { paths } from "@/lib/routes";
import { Chip, Heading, Label, Section, TextLink } from "@/components/site/ui";
import ServicesSlider from "./ServicesSlider";

/** What we build: the heading, then the slider with every service line. */
export default function Services() {
  return (
    <Section id="services" tone="card" className="mt-10 lg:mt-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div data-anim="fade" className="flex flex-wrap gap-1.5">
          <Chip tone="mist" icon={Layers}>
            {services.length} services
          </Chip>
          <Chip tone="mist" icon={Users}>
            One team
          </Chip>
        </div>
        <Label>What we build</Label>
      </div>
      <div className="mt-8 grid gap-7 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16">
        <Heading lead="Everything {web} you need" tail="to launch and to grow." />
        <div data-anim="rise" className="lg:pb-2">
          <p className="text-[16.5px] leading-relaxed text-ink-soft">
            Websites, apps, stores, design and AI. Take one of them, or let one team look after all of it.
          </p>
          <TextLink href={paths.services} className="mt-4">
            Compare all services
          </TextLink>
        </div>
      </div>
      <div className="mt-12 lg:mt-20">
        <ServicesSlider
          items={services.map(({ slug, name, short, copy, art, tags }) => ({ slug, name, short, copy, art, tags, href: paths.service(slug) }))}
        />
      </div>
    </Section>
  );
}
