import { Suspense } from "react";
import { Clock, MapPin, MessageCircle, Phone, Mail } from "lucide-react";
import { fullAddress, site, telHref, whatsappHref } from "@/config/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const tel = telHref();
  const wa = whatsappHref();
  return (
    <section id="contact" className="bg-light py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading eyebrow="Contact" title="Let's talk about your project." intro="Send an enquiry with your requirement and delivery location. Your enquiry opens in WhatsApp, ready to send. We will get back to you with availability and a quote." />
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-8 lg:col-span-5">
            <div>
              <h3 className="text-xl font-extrabold text-navy">{site.name}</h3>
              <ul className="mt-5 space-y-4 text-charcoal/85">
                <li className="flex gap-4">
                  <a
                    href={site.maps.placeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex gap-4 hover:text-navy"
                  >
                    <MapPin className="mt-1 size-5 shrink-0 text-orange" aria-hidden />
                    <address className="not-italic leading-relaxed">{fullAddress()}</address>
                  </a>
                </li>
                {tel && <li className="flex gap-4"><Phone className="mt-1 size-5 shrink-0 text-orange" aria-hidden /><a href={tel} className="focus-ring font-semibold text-navy">{site.phone}</a></li>}
                {wa && <li className="flex gap-4"><MessageCircle className="mt-1 size-5 shrink-0 text-orange" aria-hidden /><a href={wa} target="_blank" rel="noopener noreferrer" className="focus-ring font-semibold text-navy">Chat on WhatsApp</a></li>}
                {site.email && <li className="flex gap-4"><Mail className="mt-1 size-5 shrink-0 text-orange" aria-hidden /><a href={`mailto:${site.email}`} className="focus-ring font-semibold text-navy">{site.email}</a></li>}
                {site.hours && <li className="flex gap-4"><Clock className="mt-1 size-5 shrink-0 text-orange" aria-hidden /><span>{site.hours}</span></li>}
              </ul>
            </div>
            <div className="relative overflow-hidden border border-navy/15 bg-navy text-white">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.16]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                  backgroundSize: "38px 38px",
                }}
              />
              <div className="relative flex flex-col gap-5 p-7 sm:p-8">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-orange">
                  <MapPin className="size-6 text-white" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">Our location</p>
                  <address className="mt-2 text-lg font-bold not-italic leading-relaxed">{fullAddress()}</address>
                  <p className="mt-1 text-sm text-white/70">Open the pin in Google Maps for turn-by-turn directions.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={site.maps.placeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 bg-orange px-5 text-sm font-bold text-white transition-colors hover:bg-[#d95a14]"
                  >
                    <MapPin className="size-4" aria-hidden /> Open in Google Maps
                  </a>
                  <a
                    href={site.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 border border-white/40 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                  >
                    Get directions
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div id="enquiry" className="border border-navy/10 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(16,36,62,0.35)] sm:p-10">
              <h3 className="text-2xl font-extrabold text-navy">Request a Quote</h3>
              <p className="mt-2 text-sm text-concrete">Fields marked * are required.</p>
              <Suspense fallback={<div className="mt-8 h-96" aria-hidden />}>
                <EnquiryForm />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
