import Image from "next/image";
import { reasons } from "@/config/content";
import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-warm py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-16 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="Why Choose Us" title="Bricks you can build on, and a supplier you can count on." />
          <Reveal delay={0.1} className="relative mt-10 hidden aspect-[4/3] overflow-hidden lg:block">
            <Image src="/images/yard-pallets.webp" alt="Rows of brick pallets in the stock yard" fill sizes="40vw" className="object-cover" />
          </Reveal>
        </div>
        <ul className="divide-y divide-navy/12 border-y border-navy/12 lg:col-span-7">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.05} className="grid grid-cols-[3.5rem_1fr] gap-5 py-8 sm:grid-cols-[4rem_1fr_auto] sm:items-start">
              <Icon name={r.icon} className="size-10 text-orange" />
              <div>
                <h3 className="text-xl font-extrabold text-navy sm:text-2xl">{r.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-concrete">{r.text}</p>
              </div>
              <span className="hidden font-display text-5xl font-extrabold text-navy/10 sm:block" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
