import { useState, useMemo, useEffect } from "react";
import { Home, ChevronDown } from "lucide-react";
import PropertyCard from "./PropertyCard";
import { PROPERTIES, LOCATIONS, PROPERTY_TYPES } from "../data/properties";
import { formatPrice } from "../utils/formatters";

const TYPE_LABELS: Record<string, string> = {
  Penthouse: "Penthouse",
  Bungalow: "Bungalow",
  Villa: "Villa",
  Apartment: "Apartment",
};

export default function FeaturedProperties() {
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<"price-asc" | "price-desc" | "none">("none");

  const syncFiltersFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    setLocationFilter(params.get("location") || "");
    setTypeFilter(params.get("type") || "");
    setMaxPrice(params.get("maxPrice") || "");
  };

  useEffect(() => {
    syncFiltersFromUrl();
    window.addEventListener("popstate", syncFiltersFromUrl);
    return () => window.removeEventListener("popstate", syncFiltersFromUrl);
  }, []);

  const filtered = useMemo(() => {
    let result = PROPERTIES.filter((p) => {
      if (locationFilter && p.location.toLowerCase() !== locationFilter.toLowerCase()) {
        return false;
      }
      if (typeFilter && p.type !== typeFilter) {
        return false;
      }
      if (maxPrice && p.price > Number(maxPrice)) {
        return false;
      }
      return true;
    });

    if (sort === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [locationFilter, typeFilter, maxPrice, sort]);

  const activeFilterCount =
    (locationFilter ? 1 : 0) + (typeFilter ? 1 : 0) + (maxPrice ? 1 : 0);

  const clearFilters = () => {
    setLocationFilter("");
    setTypeFilter("");
    setMaxPrice("");
    setSort("none");
    const url = new URL(window.location.href);
    url.search = "";
    window.history.replaceState({}, "", url.toString());
  };

  return (
    <section className="section bg-white" id="properties" aria-label="Featured properties">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="section-header">
          <span className="section-eyebrow">A Curated Collection</span>
          <h2 className="section-title">Homes defined by light and material</h2>
          <p className="section-desc">
            A selective portfolio of fictional residences, each chosen for its architectural
            significance and enduring design quality.
          </p>
        </div>

        {/* Filter bar */}
        <div className="bg-ivory/50 p-6 md:p-8 mb-12 border border-charcoal/5">
          <div className="flex flex-col xl:flex-row xl:items-end gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
              <div className="space-y-2">
                <label className="label">Location</label>
                <div className="relative">
                  <select
                    className="input pr-10 appearance-none bg-white"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                  >
                    <option value="">All locations</option>
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="label">Property type</label>
                <div className="relative">
                  <select
                    className="input pr-10 appearance-none bg-white"
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                  >
                    <option value="">All types</option>
                    {PROPERTY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {TYPE_LABELS[t]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="label">Maximum Budget</label>
                <div className="relative">
                  <select
                    className="input pr-10 appearance-none bg-white"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  >
                    <option value="">Any price</option>
                    <option value="150000000">Up to ₹1.5 crore</option>
                    <option value="200000000">Up to ₹2 crore</option>
                    <option value="250000000">Up to ₹2.5 crore</option>
                    <option value="300000000">Up to ₹3 crore</option>
                    <option value="400000000">Up to ₹4 crore</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40" />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 xl:w-80">
              <div className="space-y-2 flex-1">
                <label className="label">Sort By</label>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as any)}
                    className="input pr-10 appearance-none bg-white"
                  >
                    <option value="none">Newest arrivals</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40" />
                </div>
              </div>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="xl:hidden btn-outline !py-3 text-[10px]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {activeFilterCount > 0 && (
            <div className="hidden xl:flex mt-6 pt-6 border-t border-charcoal/10 items-center justify-between">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest mr-2">Filters:</span>
                {locationFilter && (
                  <FilterTag label={locationFilter} onClear={() => setLocationFilter("")} />
                )}
                {typeFilter && (
                  <FilterTag label={typeFilter} onClear={() => setTypeFilter("")} />
                )}
                {maxPrice && (
                  <FilterTag label={`Under ${formatPrice(Number(maxPrice))}`} onClear={() => setMaxPrice("")} />
                )}
              </div>
              <button
                type="button"
                onClick={clearFilters}
                className="text-[10px] font-bold uppercase tracking-widest text-charcoal hover:text-bronze transition-colors"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Results count and grid */}
        <div className="flex items-center justify-between mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-charcoal/60">
            {filtered.length} residence{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {filtered.length === 0 ? (
            <div className="lg:col-span-3 flex flex-col items-center justify-center py-32 text-center">
              <div className="w-20 h-20 rounded-full bg-ivory flex items-center justify-center mb-8 text-bronze/40 border border-bronze/10">
                <Home size={32} strokeWidth={1} />
              </div>
              <h3 className="text-2xl font-serif text-charcoal mb-4">No matching residences found</h3>
              <p className="text-olive-dark max-w-sm mb-10 font-light">
                Our portfolio is selective. Please try broadening your search criteria or contact our studio for a private consultation.
              </p>
              <button onClick={clearFilters} className="btn-outline">
                Clear all filters
              </button>
            </div>
          ) : (
            filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

function FilterTag({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-charcoal/5 text-[10px] font-bold tracking-widest uppercase text-charcoal shadow-sm">
      {label}
      <button
        onClick={onClear}
        className="hover:text-bronze transition-colors ml-1"
        aria-label={`Clear ${label} filter`}
      >
        ✕
      </button>
    </span>
  );
}
