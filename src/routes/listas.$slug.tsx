import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CURATED_LISTS, getPerfume } from "@/data/perfumes";
import { ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/listas/$slug")({
  component: ListPage,
  loader: ({ params }) => {
    const list = CURATED_LISTS.find((l) => l.slug === params.slug);
    if (!list) throw notFound();
    return { list };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.list.title} — House of Lattafa` },
      { name: "description", content: loaderData.list.subtitle },
    ] : [],
  }),
});

function ListPage() {
  const { list } = Route.useLoaderData();
  const items = list.perfumeIds.map(getPerfume).filter(Boolean) as NonNullable<ReturnType<typeof getPerfume>>[];

  return (
    <div className="mx-auto max-w-5xl px-4 md:px-8 py-12 md:py-20">
      <Link to="/listas" className="text-xs text-muted-foreground hover:text-primary">← Listas</Link>
      <span className="block text-xs uppercase tracking-[0.3em] text-primary mt-6">Curadoria</span>
      <h1 className="font-display text-5xl md:text-7xl mt-3">{list.title}</h1>
      <p className="text-lg text-muted-foreground mt-4">{list.subtitle}</p>

      <div className="mt-16 space-y-12">
        {items.map((p, i) => {
          const cheapest = Math.min(...p.prices.map((x) => x.price));
          return (
            <article key={p.id} className="glass rounded-2xl overflow-hidden grid md:grid-cols-5 gap-0">
              <Link to="/perfume/$id" params={{ id: p.id }} className="md:col-span-2 aspect-[4/5] md:aspect-auto relative overflow-hidden">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover hover:scale-105 transition duration-700" />
                <div className="absolute top-4 left-4 font-display text-5xl gold-text">#{i + 1}</div>
              </Link>
              <div className="md:col-span-3 p-8 md:p-10 flex flex-col">
                <span className="text-xs uppercase tracking-widest text-primary">{p.brand}</span>
                <h2 className="font-display text-3xl md:text-4xl mt-2">{p.name}</h2>
                {p.dupeOf && <p className="text-sm text-muted-foreground mt-1">Dupe de <span className="text-primary">{p.dupeOf}</span></p>}
                <p className="mt-4 text-foreground/80 leading-relaxed">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="text-xs px-3 py-1 rounded-full glass">Fixação {p.longevityHours}h</span>
                  <span className="text-xs px-3 py-1 rounded-full glass">Projeção {p.projection}</span>
                </div>
                <div className="mt-auto pt-6 flex items-center justify-between hairline">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">A partir de</p>
                    <p className="font-display text-2xl gold-text">R$ {cheapest.toFixed(2).replace(".", ",")}</p>
                  </div>
                  <Link to="/perfume/$id" params={{ id: p.id }} className="rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 inline-flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4" /> Ver detalhes
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
