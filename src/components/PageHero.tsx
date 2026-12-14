"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import AssetImage from "./AssetImage";
import { photos } from "@/lib/site";

type Props = { title: string; eyebrow?: string; text?: string; image?: string };

/** Header band for inner pages – uses the original inner-page photograph. */
export default function PageHero({ title, eyebrow = "UK Mall Quetta", text, image = photos.inner }: Props) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-ink-950 text-white sm:min-h-[60vh]">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <AssetImage src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/40" />

      <div className="container-x relative pt-36 pb-14 sm:pb-20">
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-white/60"
        >
          <Link href="/" className="hover:text-gold-300">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-white/90">{title}</span>
        </motion.nav>
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="eyebrow mt-6 text-gold-300"
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="display mt-4 max-w-4xl text-5xl sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {text}
          </motion.p>
        )}
      </div>
    </section>
  );
}
