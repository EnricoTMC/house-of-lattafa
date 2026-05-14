import { Link } from "@tanstack/react-router";
import type { Perfume } from "@/data/perfumes";

export function PerfumeCard({ perfume }: { perfume: Perfume }) {
  const cheapest = Math.min(...perfume.prices.map((p) => p.price));
  return (
    <Link
      to="/perfume/$id"
      params={{ id: perfume.id }}
      className="group glass rounded-2xl overflow-hidden flex flex-col hover:gold-glow hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-500 bg-background/50 backdrop-blur-md border border-white/5"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <img
          src={perfume.image}
          alt={perfume.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-background/20 opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
        <div className="absolute top-3 left-3 text-[10px] uppercase tracking-widest text-primary bg-background/80 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-white/10">
          {perfume.brand}
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <span className="glass px-6 py-2 rounded-full text-sm font-medium tracking-wide translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-xl">
            Ver Detalhes
          </span>
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col group-hover:bg-primary/5 transition-colors duration-500">
        <h3 className="font-display text-2xl text-foreground mb-1 group-hover:gold-text transition-colors duration-300">{perfume.name}</h3>
        {perfume.dupeOf && (
          <p className="text-xs text-muted-foreground mb-4">
            Dupe de <span className="text-primary font-medium">{perfume.dupeOf}</span>
          </p>
        )}
        <div className="mt-auto flex items-end justify-between pt-4 hairline">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">A partir de</p>
            <p className="font-display text-xl gold-text font-medium">R$ {cheapest.toFixed(2).replace(".", ",")}</p>
          </div>
          <span className="text-xs text-primary group-hover:translate-x-2 transition-transform duration-300 font-medium">Ver →</span>
        </div>
      </div>
    </Link>
  );
}
