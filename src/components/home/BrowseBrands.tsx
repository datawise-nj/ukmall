import BrandGrid from "@/components/BrandGrid";
import SectionHeading from "@/components/SectionHeading";
import { brandImages } from "@/lib/site";

export default function BrowseBrands() {
  return (
    <section id="brands" className="scroll-mt-20 bg-sand/60 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Browse Brands"
          title={
            <>
              Local and foreign brands, <span className="italic text-gold-600">all in one place</span>
            </>
          }
        />
        <div className="mt-14">
          <BrandGrid brands={brandImages.map((src) => ({ src }))} fit="cover" />
        </div>
      </div>
    </section>
  );
}
