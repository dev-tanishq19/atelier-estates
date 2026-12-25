import Link from "./Link";
import { ArrowRight } from "lucide-react";

const SERVICES = [
  {
    number: "01",
    title: "Property Acquisition",
    body: "We source and secure extraordinary residences that align precisely with your criteria, leveraging off-market networks and uncompromising discretion.",
  },
  {
    number: "02",
    title: "Architectural Advisory",
    body: "Expert evaluation of structural potential, material integrity, and long-term valuation to guide your investment decisions with absolute clarity.",
  },
  {
    number: "03",
    title: "Selling & Representation",
    body: "Presenting your property through an editorial lens, connecting with vetted collectors and discerning purchasers without unnecessary exposure.",
  },
  {
    number: "04",
    title: "Investment Consultation",
    body: "Strategic portfolio curation focusing on prime architectural assets, heritage preservation, and sustained generational value.",
  },
];

export default function Services() {
  return (
    <section className="section bg-charcoal text-white relative overflow-hidden" id="services" aria-label="Services">
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="section-header">
          <span className="section-eyebrow !text-bronze">Expertise & Practice</span>
          <h2 className="section-title text-white">How we work with you</h2>
          <p className="section-desc text-white/70">
            Four specialized services shaped around thoughtful property discovery,
            architectural appreciation, and absolute discretion.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.06] transition-all duration-500 group"
            >
              <div>
                <span className="block text-xs font-mono text-bronze mb-8 tracking-widest">
                  {service.number}
                </span>
                <h3 className="text-xl font-serif text-white mb-4 group-hover:text-bronze transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed font-light mb-8">
                  {service.body}
                </p>
              </div>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-white group-hover:text-bronze transition-colors"
              >
                Enquire <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
