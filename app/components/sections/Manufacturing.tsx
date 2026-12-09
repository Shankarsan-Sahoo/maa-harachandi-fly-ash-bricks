import { processSteps } from "@/config/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Manufacturing() {
  return (
    <section id="manufacturing" className="bg-navy py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading light eyebrow="Manufacturing" title="From raw material to dispatch." intro="The typical sequence of making a fly ash brick, from selecting the material to loading the truck." />

        <ol className="relative mt-20 grid gap-0 lg:grid-cols-7">
          <span aria-hidden className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-white/20 lg:left-0 lg:right-0 lg:top-[19px] lg:h-px lg:w-full" />
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.07} className="relative pb-10 pl-14 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-5 lg:pt-14">
              <span className="absolute left-0 top-0 grid size-10 place-items-center border border-orange bg-navy font-display text-sm font-extrabold text-orange">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-bold leading-snug">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
