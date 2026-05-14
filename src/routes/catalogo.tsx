import { createFileRoute } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useMemo, useState } from "react";
import { fetchPerfumes, BRANDS, STYLES, OCCASIONS } from "@/data/perfumes";
import { PerfumeCard } from "@/components/PerfumeCard";
import { Search, SlidersHorizontal } from "lucide-react";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  filter: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/catalogo")({
  validateSearch: zodValidator(searchSchema),
  loader: async () => {
    const perfumes = await fetchPerfumes();
    return { perfumes };
  },
  component: Catalog,
  head: () => ({ meta: [{ title: "Catálogo — House of Lattafa" }] }),
});

function Catalog() {
  const { perfumes } = Route.useLoaderData();
  const { q: initialQ, filter } = Route.useSearch();
  const [q, setQ] = useState(initialQ);
  const [brand, setBrand] = useState<string>("");
  const [style, setStyle] = useState<string>("");
  const [occasion, setOccasion] = useState<string>(
    OCCASIONS.includes(filter) ? filter : ""
  );

  const filtered = useMemo(() => {
    return perfumes.filter((p) => {
      if (brand && p.brand !== brand) return false;
      if (style && !p.styles.includes(style)) return false;
      if (occasion && !p.occasions.includes(occasion)) return false;
      if (filter && !occasion) {
        if (!p.occasions.includes(filter) && !p.seasons.includes(filter)) return false;
      }
      if (q) {
        const t = q.toLowerCase();
        if (
          !p.name.toLowerCase().includes(t) &&
          !p.brand.toLowerCase().includes(t) &&
          !(p.dupeOf?.toLowerCase().includes(t)) &&
          !p.description.toLowerCase().includes(t)
        ) return false;
      }
      return true;
    });
  }, [q, brand, style, occasion, filter]);

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-12 md:py-20">
      <div className="mb-10">
        <span className="text-xs uppercase tracking-[0.3em] text-primary">Catálogo</span>
        <h1 className="font-display text-5xl md:text-6xl mt-2">Encontre seu próximo <span className="gold-text italic">favorito</span></h1>
      </div>

      <div className="glass-strong rounded-2xl p-2 flex items-center gap-2 mb-6">
        <Search className="h-5 w-5 text-primary ml-3" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder='Buscar por nome, marca ou "parecido com..."'
          className="flex-1 bg-transparent outline-none px-2 py-3"
        />
      </div>

      <div className="glass rounded-2xl p-5 mb-10">
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <h2 className="text-xs uppercase tracking-widest text-primary">Filtros</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <FilterGroup label="Marca" options={BRANDS} value={brand} onChange={setBrand} />
          <FilterGroup label="Estilo" options={STYLES} value={style} onChange={setStyle} />
          <FilterGroup label="Ocasião" options={OCCASIONS} value={occasion} onChange={setOccasion} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          Nenhum perfume encontrado com esses filtros.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((p) => <PerfumeCard key={p.id} perfume={p} />)}
        </div>
      )}
    </div>
  );
}

function FilterGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-widest text-muted-foreground mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        <Chip active={!value} onClick={() => onChange("")}>Todos</Chip>
        {options.map((o) => (
          <Chip key={o} active={value === o} onClick={() => onChange(o)}>{o}</Chip>
        ))}
      </div>
    </div>
  );
}

function Chip({ children, active, onClick }: { children: React.ReactNode; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`text-xs px-3 py-1.5 rounded-full border transition ${
        active
          ? "bg-primary text-primary-foreground border-primary"
          : "border-border text-muted-foreground hover:border-primary hover:text-primary"
      }`}
    >
      {children}
    </button>
  );
}
