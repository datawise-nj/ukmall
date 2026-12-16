"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MapPin, Phone, Clock } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-ink-950/85 py-3 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl" : "bg-transparent py-5"
        }`}
      >
        <nav className="container-x flex items-center justify-between gap-6" aria-label="Main navigation">
          <Link href="/" className="relative z-10 shrink-0" aria-label="UK Mall – home">
            <Image
              src={site.logo}
              alt="UK Mall Umer Khan"
              width={1024}
              height={162}
              priority
              className={`w-auto transition-all duration-500 ${scrolled ? "h-9" : "h-10 sm:h-11"}`}
            />
          </Link>

          <ul className="hidden items-center gap-1 xl:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`group relative px-3.5 py-2 text-[0.82rem] font-medium tracking-wide transition-colors ${
                    isActive(item.href) ? "text-gold-300" : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gold-300 transition-transform duration-300 ${
                      isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link href="/contact-us" className="btn-gold hidden !px-5 !py-2.5 sm:inline-flex">
              <MapPin className="h-4 w-4" aria-hidden /> Plan Your Visit
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-gold-300 hover:text-gold-300 xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink-950 xl:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-x flex flex-1 flex-col justify-center pt-24 pb-10">
              <ul className="space-y-1">
                {[...nav, { label: "FAQ's", href: "/faqs" }].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                  >
                    <Link
                      href={item.href}
                      className={`display block py-2 text-4xl sm:text-5xl ${
                        isActive(item.href) ? "text-gold-300" : "text-white hover:text-gold-300"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="mt-12 grid gap-4 border-t border-white/10 pt-8 text-sm text-white/60 sm:grid-cols-2"
              >
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" /> {site.address}
                </p>
                <a href={site.phoneHref} className="flex items-center gap-3 hover:text-white">
                  <Phone className="h-4 w-4 text-gold-300" /> {site.phone}
                </a>
                <p className="flex items-start gap-3 sm:col-span-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  {site.hours.rows.map((r) => `${r.days}: ${r.time}`).join(" · ")}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
