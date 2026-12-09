import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { fullAddress, nav, site, telHref } from "@/config/site";
import { products } from "@/config/products";
import { HomeLogoLink } from "@/components/layout/HomeLogoLink";
import { SectionLink } from "@/components/ui/SectionLink";

export function Footer() {
  const tel = telHref();
  return (
    <footer className="bg-charcoal text-white/70">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <HomeLogoLink label={`${site.name} home`} className="focus-ring inline-flex">
            <Image src="/logo/logo-horizontal-light.png" alt={site.name} width={260} height={81} className="h-14 w-auto" />
          </HomeLogoLink>
          <p className="mt-6 max-w-md text-sm leading-relaxed">
            Fly ash brick manufacturer at Bahadajhola, Niladripur, Nayagarh, Odisha. Supplying builders, contractors,
            developers, dealers and homeowners with a focus on consistency and reliability.
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-orange">{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">Explore</h3>
          <ul className="space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.id}><SectionLink className="focus-ring hover:text-white" href={n.href}>{n.label}</SectionLink></li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">Products</h3>
          <ul className="space-y-2.5 text-sm">
            {products.map((p) => (
              <li key={p.slug}><Link className="focus-ring hover:text-white" href="/products">{p.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <a
                href={site.maps.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring flex gap-3 hover:text-white"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
                <span>{fullAddress()}</span>
              </a>
            </li>
            {tel && <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden /><a href={tel} className="hover:text-white">{site.phone}</a></li>}
            {site.email && <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>}
            {site.hours && <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden /><span>{site.hours}</span></li>}
            <li><a href={site.maps.placeUrl} target="_blank" rel="noopener noreferrer" className="focus-ring font-semibold text-white underline decoration-orange underline-offset-4">View on Google Maps</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <p className="mt-1">
              Developed by{" "}
              <a
                href="https://www.linkedin.com/in/shankarsan-sahoo"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring font-semibold text-white underline-offset-4 transition-colors hover:text-orange hover:underline"
              >
                Shankarsan Sahoo
              </a>
            </p>
          </div>
          <Link href="/privacy" className="focus-ring hover:text-white">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
