import { createClient } from '@supabase/supabase-js';
import * as fs from 'node:fs';
import * as path from 'node:path';

// Bun carrega automaticamente o .env na raiz
const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || ''; 

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  const filePath = path.join(process.cwd(), "src", "data", "perfumes.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const perfumes = JSON.parse(fileContent);

  console.log(`Encontrados ${perfumes.length} perfumes. Inserindo no Supabase...`);

  const { error } = await supabase.from('perfumes').upsert(perfumes);

  if (error) {
    console.error("Erro ao inserir:", error);
  } else {
    console.log("Perfumes inseridos com sucesso!");
  }
}

seed();
