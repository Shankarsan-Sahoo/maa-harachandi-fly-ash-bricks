import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact and Request a Quote | Fly Ash Bricks, Nayagarh",
  description: "Contact MAA HARACHANDI FLY ASH BRICKS at Bahadajhola, Niladripur, Nayagarh, Odisha. Send an enquiry for fly ash bricks and bulk orders.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Request a quote." intro="Tell us what you are building and where it needs to go." />
      <Contact />
    </>
  );
}
