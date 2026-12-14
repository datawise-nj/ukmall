"use client";

import { motion } from "framer-motion";
import AssetImage from "./AssetImage";

type Brand = { src: string; name?: string };

export default function BrandGrid({
  brands,
  aspect = "aspect-[3/2]",
  fit = "contain",
}: {
  brands: Brand[];
  aspect?: string;
  fit?: "contain" | "cover";
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {brands.map((b, i) => (
        <motion.li
          key={b.src}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: (i % 5) * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={`group relative ${aspect} overflow-hidden rounded-2xl border border-ink-900/5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-300/60 hover:shadow-[0_25px_50px_-20px_rgba(18,18,21,0.35)]`}
          >
            <AssetImage
              src={b.src}
              alt={b.name ? `${b.name} at UK Mall` : "Brand at UK Mall Quetta"}
              fill
              sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 48vw"
              className={`${fit === "cover" ? "object-cover" : "object-contain p-4"} transition-transform duration-500 group-hover:scale-[1.06]`}
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gold-400 transition-transform duration-500 group-hover:scale-x-100" />
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
