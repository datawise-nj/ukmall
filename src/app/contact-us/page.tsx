import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import { photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact UK Mall, Hali Rd, Quetta – phone 081 4166424, email info@ukmall.pk. Opening hours and directions.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" eyebrow="Get in touch" image={photos.exterior} />
      <ContactSection />
    </>
  );
}
