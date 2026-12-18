import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import BrowseBrands from "@/components/home/BrowseBrands";
import Testimonials from "@/components/home/Testimonials";
import ContactSection from "@/components/ContactSection";
import Gallery from "@/components/Gallery";
import SectionHeading from "@/components/SectionHeading";
import { gallery, photos } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />

      <section className="bg-ink-950 py-20 text-white sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Inside the mall"
            tone="dark"
            title={
              <>
                A walk through <span className="italic text-gold-300">UK Mall</span>
              </>
            }
            text="Stores, dining and the floors of the mall, in one short film."
          />
          <div className="mt-12 overflow-hidden rounded-[2rem] bg-black">
            <video
              className="aspect-video w-full object-cover"
              controls
              playsInline
              preload="metadata"
              poster={photos.inner}
            >
              <source src={photos.heroVideo} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <BrowseBrands />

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

      <Testimonials />
      <ContactSection showForm={false} />
    </>
  );
}
