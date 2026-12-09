import Image from "next/image";
import { applications } from "@/config/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const spans = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-6", "lg:col-span-6"];

export function Applications() {
  return (
    <section id="applications" className="bg-light py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading eyebrow="Applications" title="Where our bricks go to work." intro="Typical uses for fly ash bricks. Suitability for a specific job depends on the product specification confirmed at enquiry." />
        <ul className="mt-16 grid gap-4 lg:grid-cols-12">
          {applications.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 0.06} className={`group relative min-h-[260px] overflow-hidden bg-navy ${spans[i]}`}>
              <Image src={a.image} alt={a.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="text-2xl font-extrabold">{a.title}</h3>
                <p className="mt-1 text-sm text-white/75">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-xs text-concrete">Residential, boundary wall and institutional images are illustrative.</p>
      </div>
    </section>
  );
}
