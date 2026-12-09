import { ParallaxImage } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="bg-warm py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <div className="relative lg:col-span-6">
          <Reveal>
            <ParallaxImage src="/images/shed-machine.webp" alt="Brick-making machine, wheelbarrows and mixer inside the covered shed" sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/5] w-full" />
          </Reveal>
          <div className="absolute -bottom-6 right-0 hidden w-60 bg-navy p-6 text-white shadow-xl sm:block lg:-right-8">
            <p className="font-display text-xl font-extrabold leading-snug">Stronger Foundation. Brighter Tomorrow.</p>
            <span className="mt-4 block h-1 w-12 bg-orange" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <SectionHeading eyebrow="About Us" title="Built on Strength. Driven by Quality." />
          <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-charcoal/80">
            <p>
              MAA HARACHANDI FLY ASH BRICKS manufactures fly ash bricks at Bahadajhola, Niladripur in Nayagarh, Odisha,
              for walls that are built to last.
            </p>
            <p>
              We focus on consistent product quality, so every delivery builds the way you expect, and on reliable
              supply, so work on site keeps moving.
            </p>
            <p>
              By supplying builders, contractors, dealers and homeowners close to where they build, we support local
              construction across the region.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 grid grid-cols-3 border-y border-navy/15 text-navy">
            {["Consistency", "Reliability", "Local supply"].map((t) => (
              <div key={t} className="border-r border-navy/15 px-3 py-5 text-center font-display text-sm font-bold last:border-r-0 sm:text-base">{t}</div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
