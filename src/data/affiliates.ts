import type { VerifiedOffer } from './types';

/**
 * Configuração central de afiliados da House of Lattafa.
 *
 * Assim que criar suas contas de afiliado, preencha os campos abaixo (ou defina
 * variáveis de ambiente VITE_AFF_* na Vercel) para que todos os botões "Ir à loja"
 * e "Abrir" passem a contabilizar sua comissão automaticamente.
 */
export const AFFILIATE_CONFIG = {
  // Amazon Associados Brasil — ex.: "houseoflatt-20"
  amazonTag: import.meta.env.VITE_AFF_AMAZON_TAG || '',

  // Mercado Livre Afiliados — parâmetro matt_tool / matt_word da sua conta
  mercadoLivreTool: import.meta.env.VITE_AFF_ML_TOOL || '',
  mercadoLivreWord: import.meta.env.VITE_AFF_ML_WORD || '',

  // Shopee Afiliados — sub_id ou utm_content de rastreamento
  shopeeAffiliateId: import.meta.env.VITE_AFF_SHOPEE_ID || '',

  // Beleza na Web / Lomadee / Awin — código de campanha se aplicável
  belezaNaWebSource: import.meta.env.VITE_AFF_BLZ_SOURCE || '',
};

/**
 * Gera a URL final de saída aplicando automaticamente o link de afiliado:
 * 1. Se a oferta já tiver `affiliateUrl` preenchido manualmente no catalog.json, usa ele direto.
 * 2. Caso contrário, injeta os parâmetros de afiliado da loja configurados em AFFILIATE_CONFIG.
 */
export function buildAffiliateUrl(offer: VerifiedOffer): string {
  if (offer.affiliateUrl && offer.affiliateUrl.trim().length > 0) {
    return offer.affiliateUrl.trim();
  }

  try {
    const parsed = new URL(offer.url);
    const storeLower = offer.store.toLowerCase();

    if (storeLower.includes('amazon') && AFFILIATE_CONFIG.amazonTag) {
      parsed.searchParams.set('tag', AFFILIATE_CONFIG.amazonTag);
    } else if (storeLower.includes('mercado livre') && AFFILIATE_CONFIG.mercadoLivreTool) {
      parsed.searchParams.set('matt_tool', AFFILIATE_CONFIG.mercadoLivreTool);
      if (AFFILIATE_CONFIG.mercadoLivreWord) {
        parsed.searchParams.set('matt_word', AFFILIATE_CONFIG.mercadoLivreWord);
      }
    } else if (storeLower.includes('shopee') && AFFILIATE_CONFIG.shopeeAffiliateId) {
      parsed.searchParams.set('utm_source', 'an_' + AFFILIATE_CONFIG.shopeeAffiliateId);
      parsed.searchParams.set('utm_medium', 'affiliates');
    } else if (storeLower.includes('beleza') && AFFILIATE_CONFIG.belezaNaWebSource) {
      parsed.searchParams.set('utm_source', AFFILIATE_CONFIG.belezaNaWebSource);
    }

    return parsed.toString();
  } catch {
    return offer.url;
  }
}
