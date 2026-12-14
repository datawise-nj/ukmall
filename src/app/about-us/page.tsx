import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Store, Gamepad2, UtensilsCrossed, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import AssetImage from "@/components/AssetImage";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import Testimonials from "@/components/home/Testimonials";
import { aboutParagraphs, gallery, photos, site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "UK Mall is the most visited retail mall in Quetta – a state-of-the-art shopping complex with 200+ brands, an entertainment area and a food court.",
  alternates: { canonical: "/about-us" },
};

const pillars = [
  { icon: Store, title: "200+ Brands", text: "Domestic and international brands in one state-of-the-art complex." },
  { icon: Gamepad2, title: "Entertainment Area", text: "Fun for children and families alongside your shopping." },
  { icon: UtensilsCrossed, title: "Food Court", text: "Dining options for every taste on the upper level." },
  { icon: ShieldCheck, title: "International Standards", text: "Designed by highly qualified local and international experts." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" eyebrow="Our story" image={photos.exterior} />

      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">About UK Mall</span>
            <h2 className="display mt-5 text-4xl text-ink-950 sm:text-5xl lg:text-[3.6rem]">
              The largest shopping mall in <span className="italic text-gold-600">Quetta</span>
            </h2>
            {aboutParagraphs.map((p) => (
              <p key={p.slice(0, 20)} className="mt-6 text-lg leading-relaxed text-ink-600">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <AssetImage src={photos.shoppingCenter} alt="UK Mall Shopping Center" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-3xl bg-ink-950 p-6 text-white shadow-2xl sm:-left-10 sm:p-8">
              <p className="display text-5xl text-gold-300"><Counter to={200} suffix="+" /></p>
              <p className="mt-1 text-sm text-white/70">local & foreign brand stores</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-950 py-20 text-white sm:py-24">
        <div className="container-x grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="border-l border-gold-300/40 pl-6">
              <p className="display text-5xl text-gold-300 sm:text-6xl">
                {"value" in s && s.value !== undefined ? <Counter to={s.value} suffix={s.suffix} /> : s.text}
              </p>
              <p className="mt-3 text-sm text-white/65">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">What awaits you</span>
            <h2 className="display mt-5 text-4xl text-ink-950 sm:text-5xl">Shop, dine and have fun</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="group rounded-3xl border border-ink-900/5 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-30px_rgba(18,18,21,0.4)]">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sand text-gold-600 transition group-hover:bg-ink-950 group-hover:text-gold-300">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="display mt-8 text-2xl text-ink-950">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 grid gap-4 sm:grid-cols-3">
            {[gallery[3], gallery[6], gallery[9]].map((g) => (
              <div key={g.src} className="group relative aspect-[4/3] overflow-hidden rounded-3xl">
                <AssetImage src={g.src} alt={g.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Testimonials />

      <section className="pb-24">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-sand p-10 sm:p-14 md:flex-row md:items-center">
            <div>
              <h2 className="display text-3xl text-ink-950 sm:text-4xl">Plan your visit to UK Mall</h2>
              <p className="mt-2 text-ink-600">{site.address}</p>
            </div>
            <Link href="/contact-us" className="btn-dark group shrink-0">
              Contact & Directions <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
