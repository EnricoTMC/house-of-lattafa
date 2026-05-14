import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-3xl gold-text mb-3">House of Lattafa</div>
          <p className="text-sm text-muted-foreground max-w-md">
            Seu guia premium de perfumes árabes. Especificações, comparativo de preços e curadoria sem enrolação.
          </p>
          <form className="mt-8 flex gap-2 max-w-sm" onSubmit={e => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Receba alertas de promoções árabes" 
              className="flex-1 bg-background/50 border border-border rounded-full px-4 py-2 text-sm outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/70" 
              required
            />
            <button type="submit" className="bg-primary text-primary-foreground rounded-full px-5 py-2 text-sm font-medium hover:opacity-90 transition-opacity">
              Assinar
            </button>
          </form>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-primary mb-4">Navegar</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/catalogo" className="hover:text-primary">Catálogo</Link></li>
            <li><Link to="/listas" className="hover:text-primary">Listas Curadas</Link></li>
            <li><Link to="/dicionario" className="hover:text-primary">Dicionário de Notas</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-primary mb-4">Siga-nos</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="h-10 w-10 rounded-full glass flex items-center justify-center group hover:gold-glow hover:border-primary/50 transition-all duration-300"><Instagram className="h-4 w-4 text-foreground/70 group-hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="YouTube" className="h-10 w-10 rounded-full glass flex items-center justify-center group hover:gold-glow hover:border-primary/50 transition-all duration-300"><Youtube className="h-4 w-4 text-foreground/70 group-hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="Telegram" className="h-10 w-10 rounded-full glass flex items-center justify-center group hover:gold-glow hover:border-primary/50 transition-all duration-300"><Send className="h-4 w-4 text-foreground/70 group-hover:text-primary transition-colors" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/50 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} House of Lattafa. Todos os direitos reservados. Links podem ser de afiliados.
      </div>
    </footer>
  );
}
