import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";
import type { Perfume } from "@/data/perfumes";
import { BRANDS, STYLES, OCCASIONS, SEASONS } from "@/data/perfumes";
import { supabase } from "@/lib/supabase";

const addPerfumeFn = createServerFn({ method: "POST" })
  .validator((data: Perfume) => data)
  .handler(async ({ data }) => {
    try {
      // Checar se ID já existe
      const { data: existing } = await supabase.from('perfumes').select('id').eq('id', data.id).maybeSingle();
      if (existing) {
        return { error: "ID já existe no banco de dados." };
      }

      const { error } = await supabase.from('perfumes').insert(data);
      if (error) throw error;
      
      return { success: true };
    } catch (error: any) {
      console.error(error);
      return { error: error.message || "Erro ao salvar o perfume no banco." };
    }
  });

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    
    // Process form data into Perfume object
    const newPerfume: Perfume = {
      id: formData.get("id") as string,
      name: formData.get("name") as string,
      brand: formData.get("brand") as string,
      dupeOf: formData.get("dupeOf") as string,
      image: formData.get("image") as string || "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80", // default placeholder
      styles: formData.getAll("styles") as string[],
      occasions: formData.getAll("occasions") as string[],
      seasons: formData.getAll("seasons") as string[],
      notes: {
        top: (formData.get("notesTop") as string).split(",").map(s => s.trim()).filter(Boolean),
        heart: (formData.get("notesHeart") as string).split(",").map(s => s.trim()).filter(Boolean),
        base: (formData.get("notesBase") as string).split(",").map(s => s.trim()).filter(Boolean),
      },
      longevityHours: Number(formData.get("longevityHours")),
      projection: formData.get("projection") as "Leve" | "Moderada" | "Forte" | "Enorme",
      description: formData.get("description") as string,
      prices: [
        { store: "Amazon", price: Number(formData.get("priceAmazon")), url: "" },
        { store: "Shopee", price: Number(formData.get("priceShopee")), url: "" },
        { store: "Mercado Livre", price: Number(formData.get("priceML")), url: "" },
      ],
      decantUrl: formData.get("decantUrl") as string,
    };

    const result = await addPerfumeFn({ data: newPerfume });
    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else if (result.success) {
      setSuccess(true);
      e.currentTarget.reset();
      router.invalidate();
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:py-20">
      <div className="glass p-8 rounded-2xl">
        <h1 className="font-display text-4xl mb-2">Painel de Controle</h1>
        <p className="text-muted-foreground mb-8">Adicione um novo perfume ao catálogo. (Salva diretamente no banco Supabase)</p>

        {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-xl mb-6">{error}</div>}
        {success && <div className="bg-green-500/10 border border-green-500 text-green-500 p-4 rounded-xl mb-6">Perfume adicionado com sucesso!</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">ID (URL Friendly)</label>
              <input required name="id" placeholder="ex: lataffa-asad" className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition" />
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Nome</label>
              <input required name="name" placeholder="ex: Asad" className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Marca</label>
              <select required name="brand" className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition">
                <option value="">Selecione...</option>
                {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Dupe de (Opcional)</label>
              <input name="dupeOf" placeholder="ex: YSL Y EDP" className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm uppercase tracking-widest text-muted-foreground">URL da Imagem</label>
            <input required name="image" placeholder="https://..." className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition" />
          </div>

          <div className="space-y-2">
            <label className="text-sm uppercase tracking-widest text-muted-foreground">Descrição</label>
            <textarea required name="description" rows={3} className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition"></textarea>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-primary/10">
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Estilos</label>
              <select multiple name="styles" className="w-full h-32 bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition text-sm">
                {STYLES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Ocasiões</label>
              <select multiple name="occasions" className="w-full h-32 bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition text-sm">
                {OCCASIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Estações</label>
              <select multiple name="seasons" className="w-full h-32 bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition text-sm">
                {SEASONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-primary/10">
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Notas Topo (vírgula)</label>
              <input required name="notesTop" placeholder="Bergamota, Maçã..." className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Notas Coração</label>
              <input required name="notesHeart" placeholder="Canela, Rosa..." className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Notas Base</label>
              <input required name="notesBase" placeholder="Baunilha, Âmbar..." className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary/10">
             <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Fixação (Horas)</label>
              <input required type="number" name="longevityHours" defaultValue="8" className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition" />
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Projeção</label>
              <select required name="projection" className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition">
                <option value="Leve">Leve</option>
                <option value="Moderada">Moderada</option>
                <option value="Forte">Forte</option>
                <option value="Enorme">Enorme</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-primary/10">
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Preço Amazon</label>
              <input required type="number" step="0.01" name="priceAmazon" placeholder="199.99" className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition" />
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Preço Shopee</label>
              <input required type="number" step="0.01" name="priceShopee" placeholder="199.99" className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition" />
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-widest text-muted-foreground">Preço M.Livre</label>
              <input required type="number" step="0.01" name="priceML" placeholder="199.99" className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition" />
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-primary/10">
            <label className="text-sm uppercase tracking-widest text-muted-foreground">Link Decant (Opcional)</label>
            <input name="decantUrl" placeholder="https://..." className="w-full bg-background border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition" />
          </div>

          <button disabled={loading} type="submit" className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-display text-xl hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Adicionando..." : "Adicionar Perfume"}
          </button>
        </form>
      </div>
    </div>
  );
}
