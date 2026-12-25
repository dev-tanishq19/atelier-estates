import Link from "./Link";
import Image from "./Image";
import { PROPERTIES } from "../data/properties";
import { formatPrice, formatArea } from "../utils/formatters";

export default function FeaturedShowcase() {
  const property = PROPERTIES[0]; // The Marlowe Residence

  return (
    <section className="section bg-ivory/50 border-t border-b border-charcoal/5" id="showcase" aria-label="Featured property showcase">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="section-header">
          <span className="section-eyebrow">Exquisite Architectural Work</span>
          <h2 className="section-title">The Masterpiece Residence</h2>
          <p className="section-desc">
            An in-depth look at our flagship listing. Designed with uncompromising vision,
            balancing grand scale with intimate privacy.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image column */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] relative overflow-hidden shadow-soft bg-white border border-charcoal/10">
              <Image
                src={property.image}
                alt={property.imageAlt}
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                priority
              />
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 border border-charcoal/5">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-charcoal">
                  {property.location}
                </span>
              </div>
            </div>
          </div>

          {/* Content column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-block mb-3 text-[10px] font-bold tracking-[0.25em] uppercase text-bronze">
                {property.type}
              </span>
              <h3 className="text-3xl md:text-4xl font-serif text-charcoal leading-tight mb-6">
                {property.name}
              </h3>
              <p className="text-base text-olive-dark leading-relaxed font-light">
                {property.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 py-6 border-t border-b border-charcoal/10">
              <div>
                <span className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-1">Accommodation</span>
                <span className="block text-lg font-serif text-charcoal">{property.bedrooms} Bedrooms · {property.bathrooms} Bathrooms</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-1">Total Extent</span>
                <span className="block text-lg font-serif text-charcoal">{formatArea(property.area)}</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-1">Valuation</span>
                <span className="block text-lg font-serif text-charcoal">{formatPrice(property.price)}</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-1">Setting</span>
                <span className="block text-lg font-serif text-charcoal">Coastal & Skyline</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest uppercase text-charcoal/60">Key Highlights</h4>
              <ul className="grid grid-cols-1 gap-3">
                {property.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-olive-dark font-light">
                    <span className="w-1.5 h-1.5 bg-bronze rounded-full shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="#contact" className="btn flex-1">
                Arrange a Private Viewing
              </Link>
              <Link href="#properties" className="btn-outline flex-1">
                View All Residences
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
