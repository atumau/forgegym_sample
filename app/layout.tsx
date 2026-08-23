import type { Metadata, Viewport } from "next";
import { Bebas_Neue, DM_Sans, Oswald } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/lib/lenis-provider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import MobileCTABar from "@/components/layout/MobileCTABar";
import Preloader from "@/components/layout/Preloader";
import HashScroll from "@/components/layout/HashScroll";
import { mapsEmbedSrc, site } from "@/lib/site";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dm = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-oswald",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} Athletic Club — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "gym Mahoba",
    "personal training",
    "FORGE Athletic Club",
    "strength training Uttar Pradesh",
    "weight loss coach",
    "premium gym",
  ],
  authors: [{ name: site.legalName }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.legalName,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "FORGE Athletic Club" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
  alternates: { canonical: site.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: site.legalName,
  description: site.description,
  url: site.url,
  telephone: site.phoneTel,
  email: site.email,
  image: `${site.url}/images/og.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Mahoba",
    addressRegion: "Uttar Pradesh",
    postalCode: "210427",
    addressCountry: "IN",
  },
  openingHours: ["Mo-Sa 05:30-22:00"],
  sameAs: [site.socials.instagram, site.socials.youtube],
  hasMap: mapsEmbedSrc,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebas.variable} ${dm.variable} ${oswald.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <LenisProvider>
          <Preloader />
          <HashScroll />
          <Navbar />
          <main id="main" className="main-pad">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <MobileCTABar />
        </LenisProvider>
      </body>
    </html>
  );
}
