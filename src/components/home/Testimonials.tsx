"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(t);
  }, [paused, n]);

  const t = testimonials[i];
  const initials = (name: string) =>
    name
      .split(" ")
      .map((w) => w[0]?.toUpperCase())
      .slice(0, 2)
      .join("");

  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Love by our customers"
            title={
              <>
                What our <span className="italic text-gold-600">visitors</span> say
              </>
            }
            text="Genuine reviews shared by people who shop at UK Mall."
          />
          <div className="mt-10 flex gap-3">
            <button
              type="button"
              onClick={() => setI((v) => (v - 1 + n) % n)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-900/15 transition hover:border-ink-950 hover:bg-ink-950 hover:text-white"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setI((v) => (v + 1) % n)}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-950 text-white transition hover:bg-gold-400 hover:text-ink-950"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="relative min-h-[22rem] rounded-[2rem] bg-white p-8 shadow-[0_30px_80px_-40px_rgba(18,18,21,0.35)] sm:p-12">
            <Quote className="absolute top-8 right-8 h-16 w-16 text-gold-300/40" aria-hidden />
            <AnimatePresence mode="wait">
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
              >
                <blockquote className="display max-w-2xl text-2xl leading-snug text-ink-950 sm:text-[2rem]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-950 text-sm font-bold text-gold-300">
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink-950">{t.name}</span>
                    <span className="text-sm text-ink-600">UK Mall visitor</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex gap-2" role="tablist" aria-label="Choose review">
            {testimonials.map((r, k) => (
              <button
                key={r.name}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={`Review by ${r.name}`}
                onClick={() => setI(k)}
                className="group h-6 flex-1"
              >
                <span className="block h-[3px] overflow-hidden rounded-full bg-ink-900/10">
                  <span
                    className={`block h-full rounded-full bg-gold-500 transition-all duration-500 ${
                      k === i ? "w-full" : "w-0 group-hover:w-1/3"
                    }`}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
