import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPerfume, fetchPerfumes, generateAffiliateLinks } from "@/data/perfumes";
import { Sparkles, Flame, Wind, Clock, Radio, ShoppingBag, Droplet } from "lucide-react";
import { PerfumeCard } from "@/components/PerfumeCard";

export const Route = createFileRoute("/perfume/$id")({
  component: PerfumePage,
  loader: async ({ params }) => {
    const perfume = await getPerfume(params.id);
    if (!perfume) throw notFound();
    const allPerfumes = await fetchPerfumes();
    return { perfume, allPerfumes };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.perfume.name} — ${loaderData.perfume.brand} | House of Lattafa` },
      { name: "description", content: loaderData.perfume.description },
      { property: "og:image", content: loaderData.perfume.image },
    ] : [],
  }),
  notFoundComponent: () => (
    <div className="text-center py-32">
      <h1 className="font-display text-4xl gold-text">Perfume não encontrado</h1>
      <Link to="/catalogo" className="mt-6 inline-block text-primary">Voltar ao catálogo</Link>
    </div>
  ),
});

const projMap: Record<string, number> = { Leve: 25, Moderada: 50, Forte: 80, Enorme: 100 };

function PerfumePage() {
  const { perfume, allPerfumes } = Route.useLoaderData();
  const longPct = Math.min((perfume.longevityHours / 14) * 100, 100);
  const projPct = projMap[perfume.projection];
  const pricesWithLinks = generateAffiliateLinks(perfume);
  const cheapest = Math.min(...pricesWithLinks.map((p: { price: number }) => p.price));
  const related = allPerfumes.filter((p) => p.id !== perfume.id && p.styles.some((s) => perfume.styles.includes(s))).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-12 md:py-20">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <div className="glass rounded-2xl overflow-hidden aspect-[4/5] relative">
          <img src={perfume.image} alt={perfume.name} className="h-full w-full object-cover" />
          <div className="absolute top-4 left-4 glass px-3 py-1 rounded text-xs uppercase tracking-widest text-primary">
            {perfume.brand}
          </div>
        </div>

        <div>
          <Link to="/catalogo" className="text-xs text-muted-foreground hover:text-primary">← Catálogo</Link>
          <h1 className="font-display text-5xl md:text-6xl mt-3">{perfume.name}</h1>
          {perfume.dupeOf && (
            <p className="mt-3 text-muted-foreground">
              Dupe de <span className="gold-text font-medium">{perfume.dupeOf}</span>
            </p>
          )}
          <p className="mt-6 text-lg text-foreground/80 leading-relaxed">{perfume.description}</p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <Stat icon={Clock} label="Fixação" value={`${perfume.longevityHours}h`} pct={longPct} />
            <Stat icon={Radio} label="Projeção" value={perfume.projection} pct={projPct} />
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {[...perfume.styles, ...perfume.occasions].map((t) => (
              <span key={t} className="text-xs px-3 py-1 rounded-full glass text-foreground/70">{t}</span>
            ))}
          </div>

          <div className="mt-8 glass-strong rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Melhor preço</p>
              <p className="font-display text-3xl gold-text">R$ {cheapest.toFixed(2).replace(".", ",")}</p>
            </div>
            <a href={pricesWithLinks.find((p: { price: number }) => p.price === cheapest)?.url} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" /> Comprar
            </a>
          </div>
        </div>
      </div>

      {/* Pyramid */}
      <section className="mt-20">
        <span className="text-xs uppercase tracking-[0.3em] text-primary">Pirâmide olfativa</span>
        <h2 className="font-display text-4xl mt-2 mb-8">Ficha técnica</h2>
        <div className="grid md:grid-cols-3 gap-5">
          <NoteCard icon={Sparkles} label="Notas de Topo" notes={perfume.notes.top} />
          <NoteCard icon={Flame} label="Notas de Coração" notes={perfume.notes.heart} />
          <NoteCard icon={Wind} label="Notas de Base" notes={perfume.notes.base} />
        </div>
      </section>

      {/* Comparator */}
      <section className="mt-20">
        <span className="text-xs uppercase tracking-[0.3em] text-primary">Comparativo</span>
        <h2 className="font-display text-4xl mt-2 mb-8">Onde comprar</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[...pricesWithLinks].sort((a: { price: number }, b: { price: number }) => a.price - b.price).map((p: { store: string; price: number; url: string }, i: number) => (
            <div key={p.store} className={`glass rounded-xl p-6 flex flex-col ${i === 0 ? "gold-border gold-glow" : ""}`}>
              {i === 0 && <span className="text-[10px] uppercase tracking-widest text-primary mb-2">Melhor preço</span>}
              <h3 className="font-display text-2xl">{p.store}</h3>
              <p className="font-display text-3xl gold-text mt-2">R$ {p.price.toFixed(2).replace(".", ",")}</p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-6 rounded-full border border-primary text-primary px-5 py-2.5 text-sm font-medium text-center hover:bg-primary hover:text-primary-foreground transition">
                Ver na Loja →
              </a>
            </div>
          ))}
        </div>

        {perfume.decantUrl && (
          <a href={perfume.decantUrl} className="mt-6 glass rounded-xl p-6 flex items-center justify-between hover:gold-glow transition">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full glass flex items-center justify-center">
                <Droplet className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-display text-xl">Não quer o frasco inteiro?</p>
                <p className="text-sm text-muted-foreground">Compre uma amostra (decant) de 5ml ou 10ml</p>
              </div>
            </div>
            <span className="text-primary">Ver decants →</span>
          </a>
        )}
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-4xl mb-8">Você também pode gostar</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map((p) => <PerfumeCard key={p.id} perfume={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function Stat({ icon: Icon, label, value, pct }: { icon: any; label: string; value: string; pct: number }) {
  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
        <Icon className="h-4 w-4 text-primary" /> {label}
      </div>
      <p className="font-display text-2xl mt-1">{value}</p>
      <div className="mt-3 h-1.5 rounded-full bg-secondary overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-primary to-[oklch(0.85_0.09_85)]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function NoteCard({ icon: Icon, label, notes }: { icon: any; label: string; notes: string[] }) {
  return (
    <div className="glass rounded-xl p-6 h-full">
      <div className="flex items-center gap-2 mb-6">
        <div className="h-10 w-10 rounded-full glass flex items-center justify-center">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <h3 className="font-display text-xl">{label}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {notes.map((n) => (
          <span key={n} className="text-xs px-3 py-1.5 rounded-md glass bg-background/30 text-foreground/90 border border-primary/10">
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}
