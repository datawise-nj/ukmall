import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import Reveal from "@/components/Reveal";
import { faqs, gallery, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ's",
  description: "Frequently asked questions about UK Mall Quetta – returns, gift cards, brands, events and transport.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHero title="FAQ’s" eyebrow="Frequently asked Questions" image={gallery[10].src} />
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">Need help?</span>
              <h2 className="display mt-5 text-4xl text-ink-950 sm:text-5xl">Everything you need to know</h2>
              <div className="mt-10 rounded-3xl bg-ink-950 p-8 text-white">
                <MessageCircle className="h-7 w-7 text-gold-300" />
                <p className="mt-4 text-lg">Still have a question?</p>
                <p className="mt-1 text-sm text-white/60">Our team is happy to help. Call {site.phone} or send us a message.</p>
                <Link href="/contact-us" className="btn-gold mt-6">Contact Us</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
