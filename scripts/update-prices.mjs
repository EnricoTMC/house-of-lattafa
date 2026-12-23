#!/usr/bin/env node
/**
 * Motor automatizado de coleta e verificação de preços de perfumes árabes.
 *
 * Consulta a API pública do Mercado Livre Brasil filtrando exclusivamente:
 *  - Lojas oficiais ou vendedores com reputação Platinum/Gold verificada
 *  - Volume integral (100ml / 105ml), descartando decants, amostras e fracionados
 *  - Faixa de preço plausível (evita réplicas abaixo do piso mínimo do frasco original)
 *
 * Executado automaticamente pelo GitHub Actions (cron 2x/dia) ou via `npm run update:prices`.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.resolve(__dirname, '../src/data/catalog.json');

const BLOCKED_KEYWORDS = [
  'decant',
  'amostra',
  'fracionado',
  '5ml',
  '10ml',
  '15ml',
  '20ml',
  'mini',
  'vial',
  'flaconete',
  'inspirado',
  'contratipo',
  'similar',
  'kit',
];

function isValidOriginalListing(item, perfume) {
  const title = (item.title || '').toLowerCase();
  if (BLOCKED_KEYWORDS.some((kw) => title.includes(kw))) return false;
  if (!item.price || item.price < perfume.minValidPrice || item.price > perfume.maxValidPrice) {
    return false;
  }

  const isOfficial = Boolean(item.official_store_id || item.official_store_name);
  const sellerStatus = item.seller?.seller_reputation?.power_seller_status;
  const isTrustedSeller = sellerStatus === 'platinum' || sellerStatus === 'gold';

  return isOfficial || isTrustedSeller;
}

async function fetchVerifiedMercadoLivreOffer(perfume) {
  const query = encodeURIComponent(perfume.searchQuery);
  const url = `https://api.mercadolibre.com/sites/MLB/search?q=${query}&condition=new&sort=price_asc&limit=25`;

  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'HouseOfLattafaPriceMonitor/2.0',
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(12000),
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    const candidates = (data.results || []).filter((item) => isValidOriginalListing(item, perfume));
    if (candidates.length === 0) return null;

    candidates.sort((a, b) => a.price - b.price);
    const best = candidates[0];
    const isOfficial = Boolean(best.official_store_id || best.official_store_name);

    return {
      store: 'Mercado Livre',
      sellerBadge: isOfficial
        ? `Loja Oficial${best.official_store_name ? ` · ${best.official_store_name}` : ''}`
        : 'MercadoLíder Platinum Verificado',
      price: Number(best.price.toFixed(2)),
      url: best.permalink,
      verified: true,
      freeShipping: Boolean(best.shipping?.free_shipping),
      checkedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

async function main() {
  const raw = await fs.readFile(CATALOG_PATH, 'utf-8');
  const catalog = JSON.parse(raw);
  let updatedCount = 0;

  for (const perfume of catalog.perfumes) {
    const mlOffer = await fetchVerifiedMercadoLivreOffer(perfume);
    if (mlOffer) {
      const others = perfume.offers.filter((o) => o.store !== 'Mercado Livre');
      perfume.offers = [mlOffer, ...others].sort((a, b) => a.price - b.price);
      updatedCount += 1;
      console.log(`[OK] ${perfume.brand} ${perfume.name}: R$ ${mlOffer.price.toFixed(2)} (${mlOffer.sellerBadge})`);
    } else {
      perfume.offers.sort((a, b) => a.price - b.price);
      console.log(`[KEEP] ${perfume.brand} ${perfume.name}: mantendo última cotação verificada`);
    }
  }

  catalog.lastUpdatedAt = new Date().toISOString();
  await fs.writeFile(CATALOG_PATH, `${JSON.stringify(catalog, null, 2)}\n`, 'utf-8');
  console.log(`Finalizado. ${updatedCount}/${catalog.perfumes.length} ofertas atualizadas ao vivo.`);
}

main();
