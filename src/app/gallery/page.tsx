import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import SectionHeading from "@/components/SectionHeading";
import { gallery } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of UK Mall Quetta – its architecture, stores, interiors and facilities.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="UK Mall Gallery" eyebrow="Photography" image={gallery[2].src} />
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow={`${gallery.length} photographs`}
            title={<>A look <span className="italic text-gold-600">around</span> the mall</>}
            text="Tap any photo to open it full screen. Use the arrow keys or swipe to browse."
          />
          <div className="mt-14">
            <Gallery photos={gallery} />
          </div>
        </div>
      </section>
    </>
  );
}
