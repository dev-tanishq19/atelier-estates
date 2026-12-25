import Link from "./Link";
import Image from "./Image";
import { formatPrice } from "../utils/formatters";

interface PropertyCardProps {
  property: {
    id: string;
    name: string;
    location: string;
    type: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    price: number;
    image: string;
    imageAlt: string;
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { name, location, type, bedrooms, bathrooms, area, price, image, imageAlt } = property;

  return (
    <article className="group flex flex-col bg-white">
      <Link href={`#property-${property.id}`} className="block relative overflow-hidden aspect-editorial bg-ivory">
        <Image
          src={image}
          alt={imageAlt}
          className="transition-transform duration-1000 group-hover:scale-105"
        />
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />

        {/* Floating elements */}
        <div className="absolute top-6 left-6">
          <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-[9px] font-bold tracking-[0.2em] uppercase text-charcoal border border-charcoal/5">
            {type}
          </span>
        </div>
      </Link>

      <div className="pt-8 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-4 mb-4">
          <Link href={`#property-${property.id}`} className="flex-1">
            <h3 className="text-xl md:text-2xl font-serif text-charcoal leading-tight group-hover:text-bronze transition-colors">
              {name}
            </h3>
          </Link>
          <div className="text-right shrink-0">
            <span className="block text-sm font-bold text-charcoal">{formatPrice(price)}</span>
            <span className="block text-[9px] font-bold tracking-widest text-charcoal/30 uppercase">INR</span>
          </div>
        </div>

        <p className="text-xs font-semibold tracking-widest uppercase text-olive-dark/60 mb-8 pb-8 border-b border-charcoal/5">
          {location}
        </p>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1">
            <span className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase">Beds</span>
            <span className="block text-sm font-medium text-charcoal">{bedrooms}</span>
          </div>
          <div className="space-y-1">
            <span className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase">Baths</span>
            <span className="block text-sm font-medium text-charcoal">{bathrooms}</span>
          </div>
          <div className="space-y-1">
            <span className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase">Area</span>
            <span className="block text-sm font-medium text-charcoal whitespace-nowrap">{area} <span className="text-[10px] font-bold text-charcoal/30 ml-0.5">SQ FT</span></span>
          </div>
        </div>
      </div>
    </article>
  );
}
