import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Products } from "@/components/sections/Products";
import { Manufacturing } from "@/components/sections/Manufacturing";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Applications } from "@/components/sections/Applications";
import { Gallery } from "@/components/sections/Gallery";
import { CTA } from "@/components/sections/CTA";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Products />
      <Manufacturing />
      <WhyChooseUs />
      <Applications />
      <Gallery />
      <CTA />
      <Contact />
    </>
  );
}
