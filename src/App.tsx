import { useMemo, useState } from 'react';
import { Flame, RefreshCw, Search, ShieldCheck, Sparkles, Sun, Trees } from 'lucide-react';
import rawCatalog from './data/catalog.json';
import {
  getBestOffer,
  getSavingsPercent,
  type CatalogData,
  type Perfume,
  type PerfumeCategory,
} from './data/types';
import { Header } from './components/Header';
import { PerfumeCard } from './components/PerfumeCard';
import { PerfumeModal } from './components/PerfumeModal';

const catalog = rawCatalog as CatalogData;

const CATEGORY_TABS: { id: PerfumeCategory; label: string }[] = [
  { id: 'all', label: `Todos (${catalog.perfumes.length})` },
  { id: 'best-deals', label: 'Maior Economia' },
  { id: 'doces', label: 'Bombas Doces' },
  { id: 'amadeirados', label: 'Amadeirados & Oud' },
  { id: 'frescos', label: 'Frescos & Verão' },
  { id: 'femininos', label: 'Femininos' },
];

const CURATED_BLOCKS: {
  id: PerfumeCategory;
  icon: typeof Flame;
  title: string;
  description: string;
}[] = [
  {
    id: 'doces',
    icon: Flame,
    title: 'Bombas Doces',
    description: 'Khamrah, 9PM e Kismet Magic: canela, baunilha e praliné feitos para a noite.',
  },
  {
    id: 'amadeirados',
    icon: Trees,
    title: 'Amadeirados & Oud',
    description: 'Asad, Oud for Glory e Oud Mood com fixação extrema e presença marcante.',
  },
  {
    id: 'frescos',
    icon: Sun,
    title: 'Frescos & Verão',
    description: 'Club de Nuit, Fakhar Black, Hawas e Supremacy Silver para o calor e escritório.',
  },
  {
    id: 'femininos',
    icon: Sparkles,
    title: 'Femininos Árabes',
    description: 'Yara e Eclaire: fragrâncias cremosas e envolventes campeãs de elogios.',
  },
];

type SortOrder = 'price-asc' | 'savings-desc' | 'rating-desc';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<PerfumeCategory>('all');
  const [sortBy, setSortBy] = useState<SortOrder>('price-asc');
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);

  const formattedDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(catalog.lastUpdatedAt));
    } catch {
      return 'Hoje';
    }
  }, []);

  const filteredPerfumes = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = catalog.perfumes.filter((p) => {
      const matchesCategory =
        category === 'all'
          ? true
          : category === 'best-deals'
            ? getSavingsPercent(p) >= 20
            : p.category === category;

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.inspiredBy.toLowerCase().includes(q) ||
        p.occasions.some((occ) => occ.toLowerCase().includes(q)) ||
        p.notes.top.some((n) => n.toLowerCase().includes(q)) ||
        p.notes.heart.some((n) => n.toLowerCase().includes(q)) ||
        p.notes.base.some((n) => n.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'savings-desc') return getSavingsPercent(b) - getSavingsPercent(a);
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      return getBestOffer(a).price - getBestOffer(b).price;
    });
  }, [query, category, sortBy]);

  function selectCuratedCategory(cat: PerfumeCategory) {
    setCategory(cat);
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <Header />

      <main>
        {/* HERO LUXURY */}
        <section className="hero" id="inicio">
          <div className="hero-bg" aria-hidden="true">
            <img
              src="/images/hero-luxury.jpg"
              alt="Frascos de alta perfumaria árabe em pedra escura com iluminação dourada"
            />
          </div>

          <div className="hero-main">
            <div className="container">
              <div className="hero-copy">
                <h1 className="hero-title">
                  Perfumes árabes originais no <em>menor preço</em> verificado.
                </h1>
                <div className="hero-lead-wrap">
                  <span className="hero-bar" aria-hidden="true" />
                  <p className="hero-lead">
                    Monitoramos automaticamente os valores de Lattafa, Armaf, Afnan, Rasasi e
                    Maison Alhambra apenas em lojas oficiais e vendedores verificados no Brasil.
                  </p>
                </div>

                <form
                  className="hero-search-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Search size={19} aria-hidden="true" />
                  <input
                    type="search"
                    className="hero-search-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder='Busque "Khamrah", "Sauvage Elixir", "baunilha"...'
                    aria-label="Buscar perfume árabe, marca ou inspiração"
                  />
                  <button type="submit" className="btn btn--gold btn--sm">
                    Buscar oferta
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="hero-strip">
            <div className="container hero-strip-inner">
              <span className="strip-item">
                <span className="strip-accent" />
                Apenas lojas oficiais e Platinum
              </span>
              <span className="strip-item">
                <span className="strip-accent" />
                Filtro automático anti-decant e anti-réplica
              </span>
              <span className="strip-item">
                <span className="strip-accent" />
                Atualização automatizada 2x ao dia
              </span>
              <span className="strip-item">
                <span className="strip-accent" />
                Frascos lacrados de 100 ml / 105 ml
              </span>
            </div>
          </div>
        </section>

        {/* CATÁLOGO COMPARADOR */}
        <section className="section section--ivory" id="catalogo">
          <div className="container">
            <div className="catalog-head">
              <div>
                <div className="heading-with-bar">
                  <span className="heading-bar" aria-hidden="true" />
                  <h2 className="section-title">Melhores ofertas verificadas</h2>
                </div>
                <p className="section-subtitle">
                  Compare o menor preço atual entre lojas confiáveis e abra a ficha completa com
                  pirâmide olfativa e histórico de economia.
                </p>
              </div>

              <div className="sync-meta">
                <RefreshCw size={14} />
                <span>Verificado em {formattedDate}</span>
              </div>
            </div>

            <div className="controls-bar">
              <div className="filter-pills" role="tablist" aria-label="Categorias de perfumes">
                {CATEGORY_TABS.map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`filter-btn${active ? ' is-active' : ''}`}
                      onClick={() => setCategory(tab.id)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <select
                className="sort-select"
                aria-label="Ordenar perfumes"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOrder)}
              >
                <option value="price-asc">Menor preço verificado</option>
                <option value="savings-desc">Maior desconto vs. média</option>
                <option value="rating-desc">Melhor avaliação</option>
              </select>
            </div>

            {filteredPerfumes.length > 0 ? (
              <div className="perfumes-grid">
                {filteredPerfumes.map((perfume) => (
                  <PerfumeCard
                    key={perfume.id}
                    perfume={perfume}
                    onCompare={setSelectedPerfume}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>
                  Nenhum perfume encontrado para <strong>"{query}"</strong> nessa categoria.
                </p>
                <div style={{ marginTop: '1rem' }}>
                  <button
                    type="button"
                    className="btn btn--dark btn--sm"
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                    }}
                  >
                    Limpar filtros
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* MELHORES POR CATEGORIA (ESCURO COM HOVER DE INVERSÃO) */}
        <section className="section section--dark" id="categorias">
          <div className="container">
            <div className="heading-with-bar">
              <span className="heading-bar" aria-hidden="true" />
              <h2 className="section-title">Escolha pela família olfativa</h2>
            </div>
            <p className="section-subtitle">
              Clique em qualquer categoria para filtrar diretamente os melhores frascos originais
              daquele estilo.
            </p>

            <div className="rankings-grid">
              {CURATED_BLOCKS.map((block) => {
                const Icon = block.icon;
                return (
                  <button
                    type="button"
                    key={block.id}
                    className="ranking-card"
                    onClick={() => selectCuratedCategory(block.id)}
                  >
                    <div>
                      <div className="ranking-icon" aria-hidden="true">
                        <Icon size={24} />
                      </div>
                      <h3>{block.title}</h3>
                      <div className="ranking-rule" aria-hidden="true" />
                      <p>{block.description}</p>
                    </div>
                    <span className="ranking-cta">Explorar categoria →</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA A AUTOMAÇÃO E VERIFICAÇÃO DE LOJAS */}
        <section className="section section--white" id="verificacao">
          <div className="container">
            <div className="heading-with-bar">
              <span className="heading-bar" aria-hidden="true" />
              <h2 className="section-title">Como garantimos apenas lojas verificadas</h2>
            </div>
            <p className="section-subtitle">
              O mercado de perfumes árabes sofre com decants disfarçados e falsificações baratas. O
              monitor automatizado da House of Lattafa aplica 3 filtros rígidos antes de publicar
              qualquer preço.
            </p>

            <div className="verify-grid">
              <div className="verify-card">
                <span className="verify-num">01</span>
                <h3>Reputação e loja oficial</h3>
                <p>
                  Entram apenas ofertas de Lojas Oficiais, MercadoLíder Platinum/Gold, Amazon Prime
                  verificada, Shopee Oficial/Mall e varejistas autorizados como Beleza na Web.
                </p>
              </div>

              <div className="verify-card">
                <span className="verify-num">02</span>
                <h3>Bloqueio de decants e réplicas</h3>
                <p>
                  Anúncios com palavras como decant, amostra, fracionado ou preços abaixo do piso
                  real do frasco lacrado de 100 ml são descartados automaticamente.
                </p>
              </div>

              <div className="verify-card">
                <span className="verify-num">03</span>
                <h3>Atualização automática via CI</h3>
                <p>
                  O coletor roda de forma agendada duas vezes por dia via GitHub Actions, ordenando
                  sempre do menor para o maior valor e publicando o catálogo atualizado.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-top">
          <a href="#inicio" className="brand-wordmark">
            <span className="brand-title">
              House of <span>Lattafa</span>
            </span>
          </a>
          <p className="footer-statement">
            Comparador automatizado de perfumes árabes originais com curadoria olfativa e
            monitoramento exclusivo em lojas verificadas no Brasil.
          </p>
          <ul className="footer-nav">
            <li>
              <a href="#catalogo">Comparador</a>
            </li>
            <li>
              <a href="#categorias">Categorias</a>
            </li>
            <li>
              <a href="#verificacao">Critérios de verificação</a>
            </li>
          </ul>
        </div>

        <div className="footer-legal">
          <div className="container footer-legal-inner">
            <span>© 2026 House of Lattafa · Curadoria independente de perfumaria árabe</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={15} />
              Preços sujeitos à alteração nas lojas parceiras
            </span>
          </div>
        </div>
      </footer>

      <PerfumeModal perfume={selectedPerfume} onClose={() => setSelectedPerfume(null)} />
    </>
  );
}
