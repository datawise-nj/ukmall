import Link from "next/link";
import { ArrowUpRight, Building2, Store, UtensilsCrossed, Gamepad2 } from "lucide-react";
import AssetImage from "@/components/AssetImage";
import Reveal from "@/components/Reveal";
import { aboutParagraphs, gallery } from "@/lib/site";

const highlights = [
  { icon: Store, label: "Local and international brands, under one roof" },
  { icon: Gamepad2, label: "Entertainment area" },
  { icon: UtensilsCrossed, label: "Food court" },
  { icon: Building2, label: "Built to international standards" },
];

export default function AboutPreview() {
  const pics = [gallery[1], gallery[4], gallery[7]];
  return (
    <section className="bg-sand/60 py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="eyebrow">About UK Mall</span>
            <h2 className="display mt-5 text-4xl text-ink-950 sm:text-5xl lg:text-[3.6rem]">
              The safest destination to <span className="italic text-gold-600">shop, dine</span> and have fun
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-ink-600">{aboutParagraphs[1]}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {highlights.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-gold-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium text-ink-900">{label}</span>
                </li>
              ))}
            </ul>
            <Link href="/about-us" className="btn-dark group mt-10">
              Read Our Story <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="grid grid-cols-2 grid-rows-2 gap-4">
          {pics.map((p, i) => (
            <div
              key={p.src}
              className={`group relative overflow-hidden rounded-3xl ${i === 0 ? "row-span-2 aspect-[3/5]" : "aspect-square"}`}
            >
              <AssetImage
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-[1.4s] group-hover:scale-110"
              />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
