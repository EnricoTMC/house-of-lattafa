import { Link } from "@tanstack/react-router";
import { Search, Menu, X, BookOpen } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 glass-strong">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="font-display text-2xl tracking-wide">
            <span className="gold-text">House</span>
            <span className="text-foreground/80"> of </span>
            <span className="gold-text">Lattafa</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition">Início</Link>
          <Link to="/catalogo" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition">Catálogo</Link>
          <Link to="/listas" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition">Listas Curadas</Link>
          <Link to="/dicionario" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition flex items-center gap-1">
            <BookOpen className="h-4 w-4" /> Dicionário
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/catalogo" className="hidden md:flex h-10 w-10 items-center justify-center rounded-full glass hover:gold-glow transition">
            <Search className="h-4 w-4 text-primary" />
          </Link>
          <button onClick={() => setOpen(!open)} className="md:hidden h-10 w-10 flex items-center justify-center rounded-full glass">
            {open ? <X className="h-4 w-4 text-primary" /> : <Menu className="h-4 w-4 text-primary" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/50 px-4 py-4 flex flex-col gap-4">
          <Link to="/" onClick={() => setOpen(false)} className="text-sm uppercase tracking-widest text-muted-foreground">Início</Link>
          <Link to="/catalogo" onClick={() => setOpen(false)} className="text-sm uppercase tracking-widest text-muted-foreground">Catálogo</Link>
          <Link to="/listas" onClick={() => setOpen(false)} className="text-sm uppercase tracking-widest text-muted-foreground">Listas Curadas</Link>
          <Link to="/dicionario" onClick={() => setOpen(false)} className="text-sm uppercase tracking-widest text-muted-foreground">Dicionário</Link>
        </div>
      )}
    </header>
  );
}
