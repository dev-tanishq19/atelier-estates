import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "./Link";
import Logo from "./Logo";

const NAV_ITEMS = [
  { href: "#properties", label: "Properties" },
  { href: "#approach", label: "Our Approach" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-charcoal/10 bg-ivory/95 backdrop-blur-md py-4 shadow-sm"
          : "bg-ivory border-b border-transparent py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex items-center justify-between">
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="link">
                {item.label}
              </Link>
            ))}
            <Link href="#contact" className="btn-outline !py-2.5 !px-5">
              Enquire
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-charcoal hover:text-bronze transition-colors focus:outline-none"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-x-0 top-full bg-ivory border-b border-charcoal/10 transition-all duration-300 ease-in-out origin-top ${
          isOpen ? "opacity-100 scale-y-100 pointer-events-auto" : "opacity-0 scale-y-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-6 py-8 space-y-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold tracking-[0.15em] uppercase text-charcoal hover:text-bronze transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-charcoal/10">
            <Link
              href="#contact"
              className="w-full btn"
              onClick={() => setIsOpen(false)}
            >
              Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
