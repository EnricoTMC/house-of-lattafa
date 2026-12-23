# House of Lattafa — Comparador Automatizado de Perfumes Árabes

Aplicação em React e TypeScript para pesquisar e comparar preços de **24 perfumes árabes originais** (Lattafa, Armaf, Afnan, Rasasi, Maison Alhambra e Al Haramain) apenas em lojas verificadas no Brasil, separados por família olfativa e faixa de economia.

## O que dá para fazer

- Buscar perfumes por nome, casa árabe, fragrância de inspiração (ex.: `Sauvage Elixir`, `Angels' Share`, `Baccarat Rouge 540`, `Bianco Latte`) ou notas olfativas
- Filtrar o catálogo por categoria (`Maior Economia`, `Bombas Doces`, `Amadeirados & Oud`, `Frescos & Verão`, `Femininos`) e ordenar por menor preço, maior desconto ou avaliação
- Abrir o comparador de cada frasco para ver todas as lojas verificadas lado a lado, com selo de reputação, frete grátis, fixação, projeção e pirâmide olfativa
- Atualizar os preços automaticamente 2x por dia via GitHub Actions (`scripts/update-prices.mjs`), descartando decants, amostras e anúncios fora da faixa real do frasco lacrado
- Configurar links de afiliado centralizados em `src/data/affiliates.ts` (Amazon Associados, Mercado Livre Afiliados, Shopee Afiliados e Beleza na Web) via variáveis de ambiente na Vercel

## Tecnologias

React 19, TypeScript em modo `strict`, Vite, `lucide-react` e GitHub Actions para coleta agendada de cotações em `src/data/catalog.json`.

## Estrutura principal

```text
.github/workflows/
└── update-prices.yml        # Rotina agendada (2x/dia) que atualiza preços verificados
scripts/
└── update-prices.mjs        # Coletor com filtro anti-decant e validação de loja oficial/Platinum
public/
├── favicon.png              # Monograma HL em branco para abas escuras
└── images/hero-luxury.jpg   # Fotografia de capa em estúdio
src/
├── components/
│   ├── Header.tsx           # Navegação fixa e drawer mobile
│   ├── PerfumeCard.tsx      # Card com foto do frasco original e melhor preço verificado
│   └── PerfumeModal.tsx     # Comparador entre lojas verificadas e pirâmide olfativa
├── data/
│   ├── affiliates.ts        # Injeção centralizada de parâmetros de afiliado por loja
│   ├── catalog.json         # Catálogo de 24 perfumes atualizado automaticamente
│   └── types.ts             # Interfaces TypeScript e cálculo de menor oferta/economia
├── App.tsx                  # Busca, filtros, ordenação e seções principais
└── styles.css               # Sistema visual responsivo com hovers ativos no mobile
```

## Como rodar

```bash
git clone https://github.com/EnricoTMC/house-of-lattafa.git
cd house-of-lattafa

npm install
npm run dev
```

Para rodar o coletor automatizado de preços manualmente:

```bash
npm run update:prices
```

Para validar o TypeScript e gerar o build de produção:

```bash
npm run build
```
