import { site } from "@/config/site";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/images/og.jpg`,
    logo: `${site.url}/logo/logo-horizontal.png`,
    slogan: site.tagline,
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    hasMap: site.maps.placeUrl,
    areaServed: site.serviceAreas.map((a) => ({ "@type": "Place", name: a })),
    knowsAbout: ["Fly ash bricks", "Brick manufacturing", "Building materials"],
  };
}
