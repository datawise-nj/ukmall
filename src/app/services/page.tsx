import type { Metadata } from "next";
import {
  Accessibility, Award, Baby, Banknote, CalendarDays, ConciergeBell, Gift, Headset, KeyRound, ParkingSquare, Search, Users, Wifi,
  type LucideIcon,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import Amenities from "@/components/home/Amenities";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { gallery, services, servicesIntro } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Amenities",
  description:
    "Customer service desk, free Wi-Fi, valet parking, gift cards, family services, accessibility and more at UK Mall Quetta.",
  alternates: { canonical: "/services" },
};

const icons: Record<string, LucideIcon> = {
  Accessibility, Award, Baby, Banknote, CalendarDays, ConciergeBell, Gift, Headset, KeyRound, ParkingSquare, Search, Users, Wifi,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Services & Amenities" eyebrow="Services" text={servicesIntro.body} image={gallery[8].src} />

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Our Services" title={servicesIntro.title} />
          <ul className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((s, i) => {
              const Icon = icons[s.icon] ?? Headset;
              return (
                <li key={s.title}>
                  <Reveal
                    delay={(i % 3) * 0.06}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-900/5 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-300/50 hover:shadow-[0_30px_60px_-30px_rgba(18,18,21,0.4)]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-950 text-gold-300 transition-colors duration-500 group-hover:bg-gold-400 group-hover:text-ink-950">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="display text-4xl text-ink-900/10">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="display mt-8 text-[1.75rem] leading-tight text-ink-950">{s.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-gold-600">{s.subtitle}</p>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-600">{s.body}</p>
                    {s.bullets && (
                      <ul className="mt-4 space-y-2">
                        {s.bullets.map((b) => (
                          <li key={b} className="relative pl-5 text-sm leading-relaxed text-ink-600 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-gold-400">
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Amenities showLink={false} />
    </>
  );
}
