import Link from "./Link";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="#"
      className={`inline-flex flex-col group ${className ?? ""}`}
      aria-label="Atelier Estates home"
    >
      <span className="font-serif text-2xl md:text-3xl tracking-tight text-charcoal leading-none">
        ATELIER
      </span>
      <span className="text-[9px] font-sans tracking-[0.3em] font-semibold text-olive uppercase leading-tight mt-1 group-hover:text-bronze transition-colors">
        Estates
      </span>
    </Link>
  );
}
