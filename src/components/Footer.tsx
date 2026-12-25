import Link from "./Link";
import Logo from "./Logo";
import { Mail } from "lucide-react";

const NAV_ITEMS = [
  { href: "#properties", label: "Properties" },
  { href: "#approach", label: "Our Approach" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-charcoal text-white py-20" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <div className="max-w-xs">
              <Logo className="mb-8" />
              <p className="text-sm text-white/60 leading-relaxed font-light">
                Atelier Estates is a fictional practice established for portfolio demonstration purposes. All property listings, agent details, and business information presented here are creative constructs designed to showcase architectural and design excellence.
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-8 text-xs font-bold tracking-[0.2em] uppercase text-white/80">
              Navigation
            </h3>
            <ul className="space-y-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-medium tracking-wide text-white/60 hover:text-bronze transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-8 text-xs font-bold tracking-[0.2em] uppercase text-white/80">
              Services
            </h3>
            <ul className="space-y-4">
              {[
                "Property Acquisition",
                "Property Advisory",
                "Selling & Representation",
                "Investment Consultation",
              ].map((service, i) => (
                <li key={i}>
                  <Link href="#contact" className="text-sm font-medium tracking-wide text-white/60 hover:text-bronze transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-8 text-xs font-bold tracking-[0.2em] uppercase text-white/80">
              Contact
            </h3>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-4">
                <Mail size={16} strokeWidth={1.5} className="mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">contact@atelierestates.example</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 flex-shrink-0">+91 98766 55554</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 mt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <p className="text-xs text-white/40">Atelier Estates — Fictional Portfolio Demo</p>
            <div className="flex gap-6">
              <span className="inline-block w-1 h-1 rounded-full bg-white/10" />
              <p className="text-xs text-white/40">All listings are fictional for demonstration</p>
              <span className="inline-block w-1 h-1 rounded-full bg-white/10" />
              <p className="text-xs text-white/40">No real estate services offered</p>
            </div>
          </div>
          <div className="text-xs text-white/40">
            <p>© 2026 Atelier Estates</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
