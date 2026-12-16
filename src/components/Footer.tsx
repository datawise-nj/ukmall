import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { footerLinks, intro, site } from "@/lib/site";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
    </svg>
  );
}
function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-400/10 blur-3xl" />

      <div className="container-x relative border-b border-white/10 py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <p className="display max-w-xl text-3xl text-white sm:text-4xl">
            Visit the most visited retail mall in <span className="italic text-gold-300">Quetta</span>.
          </p>
          <Link href="/contact-us" className="btn-gold shrink-0">
            Get Directions <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image src={site.logo} alt="UK Mall Umer Khan" width={1024} height={162} className="h-12 w-auto" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{intro}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="UK Mall on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-gold-300 hover:bg-gold-300 hover:text-ink-950"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="UK Mall on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-gold-300 hover:bg-gold-300 hover:text-ink-950"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav className="lg:col-span-2" aria-label="Quick links">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Quick Links</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/65 transition hover:pl-1 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Contact</h2>
          <ul className="mt-6 space-y-4 text-sm text-white/65">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {site.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <a href={site.phoneHref} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Opening Hours</h2>
          <p className="mt-6 flex items-center gap-2 text-sm text-white/50">
            <Clock className="h-4 w-4 text-gold-300" /> {site.hours.label}
          </p>
          <dl className="mt-4 space-y-3 text-sm">
            {site.hours.rows.map((r) => (
              <div key={r.days} className="flex flex-col border-b border-white/10 pb-3">
                <dt className="text-white/50">{r.days}</dt>
                <dd className="mt-0.5 font-semibold text-white">{r.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="container-x relative flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row">
        <p>Copyright © {year} UK Mall. All Rights Reserved.</p>
        <div className="flex gap-5">
          <Link href="/privacy-policy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-white">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
