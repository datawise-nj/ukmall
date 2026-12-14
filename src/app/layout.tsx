import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { photos, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | UK Mall Quetta" },
  description: site.description,
  keywords: ["UK Mall", "UK Mall Quetta", "shopping mall Quetta", "Hali Road Quetta", "brands Quetta", "Balochistan mall"],
  icons: { icon: "/assets/brand/ukmall-icon.png", apple: "/assets/brand/ukmall-icon.png" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: site.url,
    siteName: site.fullName,
    title: site.title,
    description: site.description,
    images: [{ url: photos.exterior, width: 1900, height: 1268, alt: "UK Mall Quetta" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [photos.exterior] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0b0b0d", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ShoppingCenter",
  name: site.fullName,
  url: site.url,
  telephone: "+92-81-4166424",
  email: site.email,
  image: `${site.url}${photos.exterior}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Hali Rd",
    addressLocality: "Quetta",
    addressRegion: "Balochistan",
    postalCode: "87300",
    addressCountry: "PK",
  },
  geo: { "@type": "GeoCoordinates", latitude: 30.2024621, longitude: 67.0136709 },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "11:00", closes: "22:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "15:00", closes: "22:00" },
  ],
  sameAs: [site.social.facebook, site.social.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-gold-400 focus:px-5 focus:py-3 focus:text-ink-950">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
