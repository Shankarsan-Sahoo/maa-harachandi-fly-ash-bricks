import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Providers } from "@/components/ui/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { localBusinessJsonLd } from "@/lib/seo/jsonld";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

export const viewport: Viewport = { themeColor: "#10243E", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fly Ash Bricks in Nayagarh | Maa Harachandi Fly Ash Bricks, Bahadajhola",
    template: "%s | Maa Harachandi Fly Ash Bricks",
  },
  description: site.description,
  keywords: [
    "fly ash bricks in Nayagarh",
    "fly ash brick manufacturer in Nayagarh",
    "fly ash bricks near Bahadajhola",
    "fly ash brick supplier in Odisha",
    "fly ash bricks near Odagaon",
    "Maa Harachandi Fly Ash Bricks",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Fly Ash Bricks in Nayagarh | Maa Harachandi Fly Ash Bricks",
    description: site.description,
    url: "/",
    images: [{ url: "/images/og.jpg", width: 1200, height: 675, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maa Harachandi Fly Ash Bricks, Nayagarh, Odisha",
    description: site.description,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <a href="#main" className="focus-ring sr-only z-[100] bg-white p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingContact />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />
      </body>
    </html>
  );
}
