import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Products } from "@/components/sections/Products";
import { Applications } from "@/components/sections/Applications";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Fly Ash Bricks, Supplier in Nayagarh and Odisha",
  description: "Fly ash bricks and bulk supply from MAA HARACHANDI FLY ASH BRICKS, near Bahadajhola and Odagaon, Nayagarh, Odisha. Enquire for sizes, grades and quotes.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader eyebrow="Products" title="Fly ash bricks for dependable construction." intro="Browse our range and send an enquiry for sizes, grades, availability and bulk quotes." />
      <Products />
      <Applications />
      <CTA />
    </>
  );
}
