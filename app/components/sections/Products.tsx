import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/config/products";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Products({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  void heading;
  return (
    <section id="products" className="bg-light py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Products" title="The Brick Catalogue" intro="Fly ash bricks for walls of every kind. Tell us your sizes, grades and quantities and we will confirm what we can supply." />
          <Reveal className="text-sm text-concrete lg:max-w-xs lg:text-right">Sizes and grades are confirmed at enquiry.</Reveal>
        </div>

        <ul className="mt-16 grid gap-px bg-navy/15 md:grid-cols-3">
          {products.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08} className="group flex flex-col bg-warm">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={p.image} alt={p.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-0 top-0 bg-navy px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">{p.category}</span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-2xl font-extrabold text-navy">{p.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-concrete">{p.description}</p>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-navy/10 pt-5 text-sm">
                  <div><dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-concrete">Dimensions</dt><dd className="mt-1 font-semibold text-navy">{p.dimensions ?? "Sizes on request"}</dd></div>
                  <div><dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-concrete">Grade</dt><dd className="mt-1 font-semibold text-navy">{p.grade ?? "On request"}</dd></div>
                </dl>
                <Link
                  href={`/contact?product=${encodeURIComponent(p.name)}#enquiry`}
                  className="focus-ring mt-6 inline-flex min-h-12 items-center justify-between border border-navy/25 px-5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  Enquire about this product <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
