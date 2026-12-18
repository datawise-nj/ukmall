import { Clock, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { site } from "@/lib/site";

export default function ContactSection({
  headingAs = "h2",
  showForm = true,
}: {
  headingAs?: "h1" | "h2";
  showForm?: boolean;
}) {
  const cards = [
    { icon: MapPin, title: "Main Address", value: site.address, href: site.mapLink, external: true },
    { icon: Phone, title: "Phone", value: site.phone, href: site.phoneHref },
    { icon: Mail, title: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          as={headingAs}
          eyebrow="Contact & Location"
          title={
            <>
              We’d love to <span className="italic text-gold-600">welcome you</span>
            </>
          }
          text={
            showForm
              ? "Find us on Hali Road in the heart of Quetta, or send us a message and our team will get back to you."
              : "Find us on Hali Road in the heart of Quetta."
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="grid gap-4 sm:grid-cols-3 lg:col-span-12">
            {cards.map(({ icon: Icon, title, value, href, external }) => (
              <a
                key={title}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-start gap-4 rounded-2xl border border-ink-900/5 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-25px_rgba(18,18,21,0.4)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-gold-300 transition group-hover:bg-gold-400 group-hover:text-ink-950">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-ink-600">{title}</span>
                  <span className="mt-1 block break-words font-semibold text-ink-950">{value}</span>
                </span>
              </a>
            ))}
          </Reveal>

          {showForm && (
            <Reveal delay={0.1} className="rounded-[2rem] bg-sand/70 p-6 sm:p-10 lg:col-span-7">
              <h3 className="display text-3xl text-ink-950">Our Contact Form</h3>
              <p className="mt-2 mb-8 text-sm text-ink-600">Questions about stores, events or leasing a shop? Write to us.</p>
              <ContactForm />
            </Reveal>
          )}

          <Reveal delay={0.2} className={`flex flex-col gap-6 ${showForm ? "lg:col-span-5" : "lg:col-span-12 lg:grid lg:grid-cols-2"}`}>
            <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[2rem] bg-sand">
              <iframe
                title="UK Mall location on Google Maps"
                src={site.mapEmbed}
                className="absolute inset-0 h-full w-full grayscale-[35%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="rounded-[2rem] bg-ink-950 p-8 text-white">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
                <Clock className="h-4 w-4" /> Opening Hours · {site.hours.label}
              </p>
              <dl className="mt-5 space-y-3">
                {site.hours.rows.map((r) => (
                  <div key={r.days} className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-sm">
                    <dt className="text-white/60">{r.days}</dt>
                    <dd className="font-semibold">{r.time}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200"
              >
                Get directions <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
