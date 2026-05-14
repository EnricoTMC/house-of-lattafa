export type Perfume = {
  id: string;
  name: string;
  brand: string;
  dupeOf?: string;
  image: string;
  styles: string[];
  occasions: string[];
  seasons: string[];
  notes: { top: string[]; heart: string[]; base: string[] };
  longevityHours: number;
  projection: "Leve" | "Moderada" | "Forte" | "Enorme";
  description: string;
  prices: { store: string; price: number; url: string }[];
  decantUrl?: string;
};

import { supabase } from '@/lib/supabase';

export const BRANDS = ["Lattafa", "Afnan", "Armaf", "Rasasi", "Maison Alhambra"];
export const STYLES = ["Bombas Doces", "Frescos/Cítricos", "Amadeirados", "Oud"];
export const OCCASIONS = ["Restaurante/Bar", "Academia", "Casamento", "Dia a Dia", "Encontros", "Trabalho", "Balada"];
export const SEASONS = ["Verão", "Inverno", "Outono", "Primavera"];

export const TRENDING_IDS = ["khamrah", "asad", "club-de-nuit-intense", "yara", "oud-mood"];

export async function fetchPerfumes(): Promise<Perfume[]> {
  const { data, error } = await supabase.from('perfumes').select('*');
  if (error) {
    console.error("Error fetching perfumes:", error);
    return [];
  }
  return data as Perfume[];
}

export async function getPerfume(id: string): Promise<Perfume | null> {
  const { data, error } = await supabase.from('perfumes').select('*').eq('id', id).single();
  if (error) {
    console.error("Error fetching perfume:", error);
    return null;
  }
  return data as Perfume;
}

export const NOTES_DICTIONARY = [
  { name: "Oud", description: "Madeira preciosa árabe, intensa e resinosa. Símbolo de luxo no Oriente Médio." },
  { name: "Âmbar", description: "Acorde quente, doce e resinoso. Cria sensação de aconchego." },
  { name: "Bergamota", description: "Cítrico verde, frescor de topo presente em quase todo perfume clássico." },
  { name: "Baunilha", description: "Doce e cremosa. Base de todo gourmand viciante." },
  { name: "Tonka", description: "Feijão aromático com toques de amêndoa, baunilha e tabaco." },
  { name: "Patchouli", description: "Terroso e amadeirado. Base profunda de perfumes amadeirados." },
  { name: "Açafrão", description: "Especiaria couro/medicinal típica da perfumaria árabe." },
  { name: "Almíscar", description: "Suavidade limpa e sensual. Une as notas no fundo do perfume." },
];

import listsData from './lists.json';

export const CURATED_LISTS = listsData;



export function generateAffiliateLinks(perfume: Perfume) {
  const searchTerm = encodeURIComponent(`${perfume.name} ${perfume.brand}`);
  
  const defaultLinks = [
    { store: "Amazon", url: `https://www.amazon.com.br/s?k=${searchTerm}` },
    { store: "Shopee", url: `https://shopee.com.br/search?keyword=${searchTerm}` },
    { store: "Mercado Livre", url: `https://lista.mercadolivre.com.br/${searchTerm.replace(/%20/g, '-')}` }
  ];

  return perfume.prices.map(priceInfo => {
    // Se a URL já for um link válido e não for "#", usa ela. Senão, gera uma.
    let url = priceInfo.url;
    if (!url || url === "#" || url === "") {
      const defaultLink = defaultLinks.find(l => l.store.toLowerCase() === priceInfo.store.toLowerCase());
      if (defaultLink) {
        url = defaultLink.url;
      } else {
        url = `https://www.google.com/search?q=${searchTerm}+${encodeURIComponent(priceInfo.store)}`;
      }
    }
    
    return {
      ...priceInfo,
      url
    };
  });
}
