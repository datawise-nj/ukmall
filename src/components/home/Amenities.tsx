import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AssetImage from "@/components/AssetImage";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { amenities, photos } from "@/lib/site";

export default function Amenities({ showLink = true }: { showLink?: boolean }) {
  return (
    <section id="services" className="relative scroll-mt-20 overflow-hidden bg-ink-950 py-24 text-white sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: `url(${photos.pattern})`, backgroundSize: "420px" }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-40 -bottom-40 h-[30rem] w-[30rem] rounded-full bg-gold-400/10 blur-3xl" />

      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Services & Amenities"
            tone="dark"
            title={
              <>
                Designed with <span className="italic text-gold-300">you</span> in mind
              </>
            }
          />
          {showLink && (
            <Link href="/services" className="btn-ghost group shrink-0">
              All Services <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
          )}
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((a, i) => (
            <li key={a.title} className="bg-ink-950">
              <Reveal delay={(i % 3) * 0.08} className="group relative h-full overflow-hidden p-8 sm:p-10">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-400/0 to-gold-400/0 transition-all duration-500 group-hover:from-gold-400/10 group-hover:to-transparent" />
                <div className="relative flex items-start justify-between">
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white/[0.04] ring-1 ring-white/10 transition-all duration-500 group-hover:bg-gold-400 group-hover:ring-gold-300">
                    <div className="relative h-11 w-11">
                      <AssetImage
                        src={a.icon}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-contain transition duration-500 group-hover:brightness-0"
                      />
                    </div>
                  </div>
                  <span className="display text-5xl text-white/10 transition-colors duration-500 group-hover:text-gold-300/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="display relative mt-10 text-3xl text-white">{a.title}</h3>
                <span className="relative mt-5 block h-px w-10 bg-gold-300 transition-all duration-500 group-hover:w-24" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
