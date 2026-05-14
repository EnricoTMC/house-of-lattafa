import { createFileRoute, Link } from "@tanstack/react-router";
import { CURATED_LISTS } from "@/data/perfumes";

export const Route = createFileRoute("/listas")({
  component: Lists,
  head: () => ({ meta: [{ title: "Listas Curadas — House of Lattafa" }] }),
});

function Lists() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-12 md:py-20">
      <span className="text-xs uppercase tracking-[0.3em] text-primary">Curadoria</span>
      <h1 className="font-display text-5xl md:text-6xl mt-3">Listas <span className="gold-text italic">curadas</span></h1>
      <p className="text-muted-foreground mt-4 max-w-2xl">Os melhores perfumes para cada momento, escolhidos a dedo.</p>

      <div className="mt-12 grid md:grid-cols-3 gap-6">
        {CURATED_LISTS.map((list) => {
          return (
            <Link key={list.slug} to="/listas/$slug" params={{ slug: list.slug }} className="group glass rounded-2xl overflow-hidden hover:gold-glow hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
              <div className="aspect-[4/3] relative overflow-hidden bg-secondary">
                {list.coverImage && <img src={list.coverImage} alt={list.title} className="h-full w-full object-cover group-hover:scale-110 transition duration-700 ease-out" />}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 glass bg-background/50 backdrop-blur-md border-t border-white/5">
                  <h2 className="font-display text-3xl gold-text">{list.title}</h2>
                  <p className="text-sm text-foreground/80 mt-1 font-sans">{list.subtitle}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
