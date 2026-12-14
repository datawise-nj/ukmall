import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import BrowseBrands from "@/components/home/BrowseBrands";
import Amenities from "@/components/home/Amenities";
import Entertain from "@/components/home/Entertain";
import Testimonials from "@/components/home/Testimonials";
import AboutPreview from "@/components/home/AboutPreview";
import ContactSection from "@/components/ContactSection";
import Gallery from "@/components/Gallery";
import SectionHeading from "@/components/SectionHeading";
import { gallery } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <BrowseBrands />
      <Amenities />

      <section id="gallery" className="scroll-mt-20 py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="UK Mall Gallery"
              title={
                <>
                  Step <span className="italic text-gold-600">inside</span> UK Mall
                </>
              }
            />
            <Link href="/gallery" className="btn-dark group shrink-0">
              Full Gallery <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-14">
            <Gallery photos={gallery.slice(0, 12)} />
          </div>
        </div>
      </section>

      <Entertain />
      <Testimonials />
      <AboutPreview />
      <ContactSection />
    </>
  );
}
