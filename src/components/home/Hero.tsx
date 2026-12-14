"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { photos, site } from "@/lib/site";

const headline = ["Experience", "Shopping", "Like", "Never", "Before"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink-950 text-white">
      {/* Original UK Mall video, with the original exterior photograph as poster */}
      <motion.div style={{ y }} className="absolute inset-0">
        <video
          className="h-full w-full scale-105 object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={photos.exterior}
          aria-hidden
        >
          <source src={photos.heroVideo} type="video/mp4" />
        </video>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(235,184,31,0.18),transparent_55%)]" />

      <motion.div style={{ opacity: fade }} className="container-x relative pt-40 pb-20 sm:pb-28">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="eyebrow text-gold-300"
        >
          {site.fullName} · {site.tagline}
        </motion.span>

        <h1 className="display mt-6 max-w-5xl text-[3.1rem] sm:text-7xl lg:text-[6.4rem]">
          {headline.map((word, i) => (
            <span key={word} className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom">
              <motion.span
                className={`inline-block ${word === "Never" ? "italic text-gold-300" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.35 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
        >
          Discover the ultimate shopping destination in Quetta, bringing leading brands, entertainment, dining, and
          lifestyle together under one roof.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.15 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link href="#introduction" className="btn-gold group">
            Explore UK Mall <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/about-us" className="btn-ghost">
            Discover More
          </Link>
        </motion.div>

        <div className="mt-16 flex items-end justify-between gap-6 border-t border-white/15 pt-6 text-xs text-white/55">
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {site.hours.rows.map((r) => (
              <span key={r.days}>
                <span className="text-white/40">{r.days}</span>{" "}
                <span className="font-semibold text-white/85">{r.time}</span>
              </span>
            ))}
          </div>
          <a
            href="#introduction"
            className="hidden items-center gap-2 uppercase tracking-[0.25em] hover:text-white sm:flex"
            aria-label="Scroll to introduction"
          >
            Scroll <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
