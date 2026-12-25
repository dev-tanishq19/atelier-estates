import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import Link from "./Link";

interface SearchFormData {
  location: string;
  type: string;
  maxPrice: string;
}

export default function Hero() {
  const [form, setForm] = useState<SearchFormData>({
    location: "",
    type: "",
    maxPrice: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = new URL(window.location.href);
    if (form.location) url.searchParams.set("location", form.location);
    else url.searchParams.delete("location");
    if (form.type) url.searchParams.set("type", form.type);
    else url.searchParams.delete("type");
    if (form.maxPrice) url.searchParams.set("maxPrice", form.maxPrice);
    else url.searchParams.delete("maxPrice");

    // Using a more reliable way to update state across components without full reload
    // We'll update hash and history which FeaturedProperties will pick up
    window.history.pushState({}, "", url.toString());
    window.location.hash = "#properties";
    // Dispatch a custom event to notify FeaturedProperties of the update
    window.dispatchEvent(new Event("popstate"));
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden" id="hero" aria-label="Hero">
      {/* Background Image with optimized loading and overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        {/* Cinematic gradient overlay: keeps the architecture visible while ensuring WCAG AA contrast for text */}
        <div className="absolute inset-0 bg-charcoal/20 bg-vignette" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/40 lg:hidden" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block mb-4 text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase !text-bronze/90">
              A bespoke property practice
            </span>
            <h1 className="mb-8 text-white leading-[1.05] text-balance drop-shadow-md">
              Spaces that define <br className="hidden md:block" /> the way you live.
            </h1>
            <p className="mb-12 text-lg md:text-xl text-white max-w-xl leading-relaxed font-light">
              Discover thoughtfully selected properties shaped by light, material, and
              place. Each home is chosen for its architecture, its setting, and the quiet
              confidence it brings to everyday life.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#properties" className="btn-bronze min-w-[200px] !text-white">
                Explore Properties
              </Link>
              <Link
                href="#approach"
                className="btn-outline min-w-[200px] !text-white !border-white/40 hover:!bg-white hover:!text-charcoal hover:!border-white"
              >
                Our Approach
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-ivory p-8 md:p-10 shadow-soft relative overflow-hidden">
              {/* Subtle design accent */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-bronze/20 -mr-8 -mt-8" />

              <h2 className="text-2xl font-serif mb-8">Search Residences</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="label" htmlFor="hero-location">Location</label>
                  <div className="relative">
                    <input
                      id="hero-location"
                      type="text"
                      className="input !bg-white/95"
                      placeholder="e.g. Malabar Hill, Bandra..."
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="label" htmlFor="hero-type">Property type</label>
                    <div className="relative">
                      <select
                        id="hero-type"
                        className="input appearance-none !bg-white/95"
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                      >
                        <option value="">Any type</option>
                        <option value="Penthouse">Penthouse</option>
                        <option value="Bungalow">Bungalow</option>
                        <option value="Villa">Villa</option>
                        <option value="Apartment">Apartment</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="label" htmlFor="hero-price">Maximum price</label>
                    <div className="relative">
                      <select
                        id="hero-price"
                        className="input appearance-none !bg-white/95"
                        value={form.maxPrice}
                        onChange={(e) => setForm({ ...form, maxPrice: e.target.value })}
                      >
                        <option value="">Any price</option>
                        <option value="150000000">₹1.5 crore</option>
                        <option value="200000000">₹2 crore</option>
                        <option value="250000000">₹2.5 crore</option>
                        <option value="300000000">₹3 crore</option>
                        <option value="400000000">₹4 crore</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40" />
                    </div>
                  </div>
                </div>

                <button type="submit" className="w-full btn !py-5 mt-4">
                  <Search size={16} strokeWidth={2} className="mr-2" /> Find a Home
                </button>
                <p className="text-[10px] text-charcoal/40 text-center tracking-wider uppercase font-semibold">
                  Fictional listings for demonstration
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
