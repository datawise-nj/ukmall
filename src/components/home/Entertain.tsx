"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AssetImage from "@/components/AssetImage";
import { photos } from "@/lib/site";

/** Full-bleed "ENTERTAIN – UK Mall Shopping Center" band from the original home page. */
export default function Entertain() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative h-[70vh] min-h-[420px] overflow-hidden bg-ink-950">
      <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0">
        <AssetImage src={photos.shoppingCenter} alt="Inside UK Mall Shopping Center" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-ink-950/55" />
      <div className="container-x relative flex h-full flex-col items-center justify-center text-center text-white">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="text-xs font-semibold uppercase text-gold-300 sm:text-sm"
        >
          Entertain
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="display mt-5 text-5xl sm:text-7xl lg:text-8xl"
        >
          UK Mall <span className="italic text-gold-300">Shopping</span> Center
        </motion.h2>
      </div>
    </section>
  );
}
