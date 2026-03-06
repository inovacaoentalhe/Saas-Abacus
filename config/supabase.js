// ============================================================
//  CONFIGURAÇÃO DO SUPABASE
//  Arquivo: config/supabase.js
//  
//  Este arquivo contém as credenciais de acesso ao Supabase.
//  IMPORTANTE: Em produção, use variáveis de ambiente!
// ============================================================

// URL do projeto Supabase
export const SUPABASE_URL = 'https://vqpbmnynooxbjiezedqt.supabase.co';

// Chave pública (anon key) do Supabase
// Esta chave é segura para uso no frontend
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxcGJtbnlub294YmppZXplZHF0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI3ODYyNjAsImV4cCI6MjA4ODM2MjI2MH0.TmUY7IMHBHWcwimj_R-C8IhFpU09c8VZ6_Cj_yg6kQg';

// ============================================================
//  NOTAS DE SEGURANÇA
// ============================================================
// 1. A anon key é segura para uso público, pois o Supabase
//    usa Row Level Security (RLS) para proteger os dados
// 2. Para produção, considere usar variáveis de ambiente:
//    - VITE_SUPABASE_URL (se usar Vite)
//    - NEXT_PUBLIC_SUPABASE_URL (se usar Next.js)
//    - process.env.SUPABASE_URL (Node.js)
// 3. Nunca exponha a service_role key no frontend!
// ============================================================
