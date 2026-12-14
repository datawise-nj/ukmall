import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AssetImage from "@/components/AssetImage";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { intro, photos, stats } from "@/lib/site";

export default function Introduction() {
  return (
    <section id="introduction" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/5]">
            <AssetImage
              src={photos.inner}
              alt="Inside UK Mall, Quetta"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-[1.6s] hover:scale-105"
            />
          </div>
          <div className="absolute -right-3 -bottom-8 w-44 overflow-hidden rounded-3xl border-[6px] border-ivory shadow-2xl sm:-right-8 sm:w-60">
            <div className="relative aspect-square">
              <AssetImage src={photos.exterior} alt="UK Mall exterior façade" fill sizes="240px" className="object-cover" />
            </div>
          </div>
          <div className="absolute top-6 left-6 rounded-2xl bg-ink-950/85 px-5 py-4 text-white backdrop-blur">
            <p className="display text-4xl text-gold-300">
              <Counter to={200} suffix="+" />
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-white/70">Brand stores</p>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal>
            <span className="eyebrow">UK Mall Information</span>
            <h2 className="display mt-5 text-4xl text-ink-950 sm:text-5xl lg:text-[3.6rem]">
              The most visited retail mall in <span className="italic text-gold-600">Quetta</span>
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-ink-600">{intro}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink-900/10 pt-10">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="display text-4xl text-ink-950 sm:text-5xl">
                  {"value" in s && s.value !== undefined ? <Counter to={s.value} suffix={s.suffix} /> : s.text}
                </p>
                <p className="mt-2 text-sm text-ink-600">{s.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="mt-10">
            <Link href="/about-us" className="btn-dark group">
              About UK Mall <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
