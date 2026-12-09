import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { About } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Manufacturing } from "@/components/sections/Manufacturing";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About Us | Fly Ash Brick Manufacturer in Nayagarh",
  description: "About MAA HARACHANDI FLY ASH BRICKS, a fly ash brick manufacturer at Bahadajhola, Niladripur, Nayagarh, Odisha.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Us" title="A local fly ash brick manufacturer in Nayagarh." intro="Strong bricks, steady supply and straight answers for builders and homeowners in and around Bahadajhola, Niladripur and Odagaon." />
      <About />
      <Manufacturing />
      <WhyChooseUs />
      <CTA />
    </>
  );
}
