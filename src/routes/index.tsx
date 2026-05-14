import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Sparkles, Sun, Snowflake, GlassWater, Briefcase, Heart } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { TRENDING_IDS, BRANDS, fetchPerfumes } from "@/data/perfumes";
import { PerfumeCard } from "@/components/PerfumeCard";

export const Route = createFileRoute("/")({
  component: Index,
  loader: async () => {
    const perfumes = await fetchPerfumes();
    const trending = perfumes.filter(p => TRENDING_IDS.includes(p.id));
    return { perfumes, trending };
  },
  head: () => ({
    meta: [
      { title: "House of Lattafa — Guia Premium de Perfumes Árabes" },
      { name: "description", content: "Encontre seu perfume árabe ideal: Lattafa, Afnan, Armaf, Rasasi e mais. Comparativo de preços e fichas técnicas." },
    ],
  }),
});

const CATEGORIES = [
  { label: "Verão", icon: Sun, slug: "Verão", type: "season" },
  { label: "Inverno", icon: Snowflake, slug: "Inverno", type: "season" },
  { label: "Balada", icon: GlassWater, slug: "Balada", type: "occasion" },
  { label: "Trabalho", icon: Briefcase, slug: "Trabalho", type: "occasion" },
  { label: "Encontros", icon: Heart, slug: "Encontros", type: "occasion" },
];

function Index() {
  const { perfumes, trending } = Route.useLoaderData();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 md:px-8 pt-20 pb-32 md:pt-32 md:pb-40">
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-6 mt-4">
              A essência da perfumaria <span className="gold-text italic">árabe</span>
            </h1>
            <p className="text-lg text-foreground/80 font-light max-w-xl mb-10 leading-relaxed">
              Explore o universo das fragrâncias orientais com curadoria especializada, análise de notas e as melhores ofertas.
            </p>
            <div className="relative max-w-2xl">
              <form
                onSubmit={(e) => { e.preventDefault(); navigate({ to: "/catalogo", search: { q } }); }}
                className="bg-background/80 backdrop-blur-xl border border-white/10 rounded-full p-2 flex items-center gap-2 w-full shadow-xl focus-within:border-primary/40 focus-within:bg-background/95 transition-all duration-500 relative z-20"
              >
                <Search className="h-5 w-5 text-primary ml-4" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder='Busque "Khamrah" ou "parecido com Sauvage"...'
                  className="flex-1 bg-transparent outline-none px-2 py-3 text-base placeholder:text-muted-foreground"
                />
                <button className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90">
                  Buscar
                </button>
              </form>
              {q && (
                <ul className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-2xl p-2 z-50 max-h-60 overflow-y-auto flex flex-col gap-1 shadow-2xl text-left">
                  {perfumes.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase())).slice(0, 5).map(p => (
                    <li key={p.id}>
                      <Link to="/perfume/$id" params={{ id: p.id }} className="flex items-center gap-3 p-2 hover:bg-primary/10 rounded-xl transition-colors">
                        <div className="w-10 h-10 rounded-md bg-secondary overflow-hidden shrink-0">
                          <img src={p.image} className="w-full h-full object-cover" alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                        </div>
                        <div>
                          <div className="font-display text-lg leading-tight text-foreground">{p.name}</div>
                          <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">{p.brand}</div>
                        </div>
                      </Link>
                    </li>
                  ))}
                  {perfumes.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase())).length === 0 && (
                    <li className="p-4 text-center text-sm text-muted-foreground">Nenhum perfume encontrado.</li>
                  )}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quick categories */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 -mt-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.label}
              to="/catalogo"
              search={{ q: "", filter: c.slug }}
              className="glass rounded-xl p-5 flex flex-col items-center gap-2 hover:gold-glow transition group"
            >
              <c.icon className="h-6 w-6 text-primary group-hover:scale-110 transition" />
              <span className="text-sm uppercase tracking-widest">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 mt-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Destaques</span>
            <h2 className="font-display text-4xl md:text-5xl mt-2">Fragrâncias mais desejadas</h2>
          </div>
          <Link to="/catalogo" className="hidden md:block text-sm text-primary hover:underline">Ver tudo →</Link>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-5">
          {trending.map((p) => (
            <div key={p.id} className="min-w-[260px] md:min-w-0 snap-start">
              <PerfumeCard perfume={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Brands strip */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 mt-24">
        <div className="border border-white/5 bg-secondary/20 rounded-2xl p-10 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">Casas de Perfumaria</span>
          <div className="mt-6 flex flex-wrap justify-center items-center gap-x-8 md:gap-x-12 gap-y-4 font-display text-2xl md:text-3xl text-foreground/70">
            {BRANDS.map((brand, i) => (
              <span key={brand} className="flex items-center gap-x-8 md:gap-x-12">
                <Link
                  to="/catalogo"
                  search={{ q: brand }}
                  className="hover:gold-text hover:scale-105 transition-all duration-300 drop-shadow-none hover:drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                >
                  {brand}
                </Link>
                {i < BRANDS.length - 1 && <span className="text-primary/50 text-xl">·</span>}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Curated CTA */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 mt-24">
        <Link to="/listas" className="block relative border border-white/5 bg-gradient-to-br from-secondary/40 to-background rounded-2xl p-12 md:p-16 hover:border-primary/20 transition-all duration-500 group overflow-hidden">
          <div className="relative z-10">
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Curadoria</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 max-w-2xl text-foreground">
              Seleções exclusivas por <span className="gold-text italic">ocasião</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed">Descubra a fragrância ideal para o seu próximo grande evento, trabalho ou encontro.</p>
            <span className="mt-8 inline-block text-xs uppercase tracking-widest text-primary group-hover:translate-x-2 transition-transform duration-500">Explorar seleções →</span>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none">
            <Sparkles className="w-64 h-64 text-primary" />
          </div>
        </Link>
      </section>
    </div>
  );
}
