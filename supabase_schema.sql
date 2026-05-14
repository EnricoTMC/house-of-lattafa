-- Copie e cole este código no SQL Editor do seu projeto Supabase e clique em RUN

CREATE TABLE perfumes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  "dupeOf" TEXT,
  image TEXT NOT NULL,
  styles TEXT[] NOT NULL DEFAULT '{}',
  occasions TEXT[] NOT NULL DEFAULT '{}',
  seasons TEXT[] NOT NULL DEFAULT '{}',
  notes JSONB NOT NULL DEFAULT '{"top": [], "heart": [], "base": []}'::jsonb,
  "longevityHours" NUMERIC NOT NULL,
  projection TEXT NOT NULL,
  description TEXT NOT NULL,
  prices JSONB NOT NULL DEFAULT '[]'::jsonb,
  "decantUrl" TEXT
);

-- Ativar Row Level Security (RLS)
ALTER TABLE perfumes ENABLE ROW LEVEL SECURITY;

-- Política para Leitura Pública (Qualquer um pode ler os perfumes no site)
CREATE POLICY "Perfumes são públicos para leitura" 
  ON perfumes FOR SELECT USING (true);

-- Política para Inserção/Atualização via Service Role Key (Para a IA)
-- Você pode usar a "Service Role Key" (segredo) na API para que a IA consiga inserir dados livremente,
-- ignorando o RLS.
