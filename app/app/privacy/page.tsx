import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MAA HARACHANDI FLY ASH BRICKS handles information submitted through this website.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <section className="bg-warm py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-5 text-lg leading-relaxed text-charcoal/85 sm:px-8">
          <p>This website is operated by {site.name}, {site.address.locality}, {site.address.district}, {site.address.region}.</p>
          <h2 className="pt-4 text-2xl font-extrabold text-navy">What we collect</h2>
          <p>When you send an enquiry we receive the details you enter: your name, phone number, optional email, product requirement, estimated quantity, delivery location and message.</p>
          <h2 className="pt-4 text-2xl font-extrabold text-navy">How we use it</h2>
          <p>We use these details only to reply to your enquiry and to provide quotes and availability. We do not sell your information.</p>
          <h2 className="pt-4 text-2xl font-extrabold text-navy">Sharing and storage</h2>
          <p>Enquiries are sent to us through WhatsApp from your own phone. We keep them only as long as needed to handle your request.</p>
          <h2 className="pt-4 text-2xl font-extrabold text-navy">Cookies and tracking</h2>
          <p>This site does not use advertising or analytics cookies. The embedded Google Map may set its own cookies according to Google&apos;s policies.</p>
          <h2 className="pt-4 text-2xl font-extrabold text-navy">Your choices</h2>
          <p>To ask us to correct or delete an enquiry you sent, contact us using the details on the Contact page.</p>
        </div>
      </section>
    </>
  );
}
