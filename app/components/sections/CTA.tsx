import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white sm:py-32" aria-labelledby="cta-title">
      <span aria-hidden className="absolute -right-24 top-0 hidden h-full w-64 skew-x-[-12deg] bg-orange md:block" />
      <span aria-hidden className="absolute left-0 top-0 h-1.5 w-40 bg-orange" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <h2 id="cta-title" className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">Planning Your Next Construction Project?</h2>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Connect with MAA HARACHANDI FLY ASH BRICKS for product information, availability and bulk enquiries.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#contact" variant="outline">Contact Us</ButtonLink>
            <ButtonLink href="/contact#enquiry">Request a Quote</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
