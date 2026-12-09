/**
 * Single source of truth for business details.
 * Anything marked null is NOT yet verified. It is hidden from the site
 * (and from structured data) until a value is supplied, either here or
 * through the matching NEXT_PUBLIC_* environment variable on Vercel.
 */
const env = (k: string) => {
  const v = process.env[k]?.trim();
  return v ? v : null;
};

export const site = {
  name: "MAA HARACHANDI FLY ASH BRICKS",
  shortName: "Maa Harachandi",
  tagline: "Stronger Foundation. Brighter Tomorrow.",
  description:
    "Fly ash brick manufacturer in Bahadajhola, Niladripur, Nayagarh, Odisha. Dependable fly ash bricks for builders, contractors, developers, dealers and homeowners. Bulk enquiries welcome.",
  url:
    env("NEXT_PUBLIC_SITE_URL") ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  address: {
    // Taken from the business's Google Maps listing.
    street: "5272+R67, Mahipur - Bahadajhola Rd",
    locality: "Niladripur",
    area: "Bahadajhola",
    district: "Nayagarh",
    region: "Odisha",
    postalCode: "752094",
    country: "India",
    countryCode: "IN",
  },
  maps: {
    placeUrl:
      "https://www.google.com/maps/place/MAA+HARACHANDI+FLY+ASH+BRICKS/data=!4m2!3m1!1s0x0:0x9eb7fb9058c138a8",
    shareUrl: "https://share.google/J4SPPJsdOVlzu6Gjp",
    embedUrl:
      "https://www.google.com/maps?q=MAA+HARACHANDI+FLY+ASH+BRICKS+Niladripur+Odisha+752094&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=MAA+HARACHANDI+FLY+ASH+BRICKS+Niladripur+Odisha",
  },
  // Configurable, unverified. Set via env on Vercel or edit here.
  phone: env("NEXT_PUBLIC_PHONE") ?? "+91 70087 28967", // call number
  whatsapp: env("NEXT_PUBLIC_WHATSAPP") ?? "917008728967", // enquiries go here (digits with country code)
  email: env("NEXT_PUBLIC_EMAIL"),
  hours: env("NEXT_PUBLIC_HOURS"), // e.g. "Mon to Sat, 9 AM to 6 PM"
  serviceAreas: ["Bahadajhola", "Niladripur", "Odagaon", "Nayagarh", "Odisha"],
} as const;

export const nav = [
  { label: "Home", href: "/", id: "home" },
  { label: "About Us", href: "/#about", id: "about" },
  { label: "Products", href: "/#products", id: "products" },
  { label: "Manufacturing", href: "/#manufacturing", id: "manufacturing" },
  { label: "Why Choose Us", href: "/#why-us", id: "why-us" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export const fullAddress = () =>
  `${site.address.street}, ${site.address.locality}, ${site.address.district}, ${site.address.region} ${site.address.postalCode}`;

export const telHref = () => (site.phone ? `tel:${site.phone.replace(/[^+\d]/g, "")}` : null);

export const whatsappHref = (text = "Hello, I would like to enquire about fly ash bricks.") =>
  site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}` : null;
