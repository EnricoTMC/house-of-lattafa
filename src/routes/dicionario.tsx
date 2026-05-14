import { createFileRoute } from "@tanstack/react-router";
import { NOTES_DICTIONARY } from "@/data/perfumes";
import { BookOpen } from "lucide-react";

export const Route = createFileRoute("/dicionario")({
  component: Dict,
  head: () => ({ meta: [{ title: "Dicionário de Notas — House of Lattafa" }] }),
});

function Dict() {
  return (
    <div className="mx-auto max-w-5xl px-4 md:px-8 py-12 md:py-20">
      <span className="text-xs uppercase tracking-[0.3em] text-primary flex items-center gap-2">
        <BookOpen className="h-3 w-3" /> Conhecimento
      </span>
      <h1 className="font-display text-5xl md:text-6xl mt-3">Dicionário de <span className="gold-text italic">notas</span></h1>
      <p className="text-muted-foreground mt-4 max-w-2xl">Entenda os ingredientes que fazem cada fragrância única.</p>

      <div className="mt-12 grid md:grid-cols-2 gap-5">
        {NOTES_DICTIONARY.map((n) => (
          <div key={n.name} className="glass rounded-xl p-6 hover:gold-glow transition">
            <h3 className="font-display text-2xl gold-text">{n.name}</h3>
            <p className="text-sm text-foreground/80 mt-2 leading-relaxed">{n.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
