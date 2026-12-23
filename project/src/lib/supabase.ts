import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Built-in connection (publishable URL + anon key, safe to ship in the browser).
// Env vars are only used as a fallback — the Vercel-hosted ones point at the
// wrong Supabase project and cannot be edited there.
const DEFAULT_SUPABASE_URL = 'https://elqpprsctgppcroyxnsv.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVscXBwcnNjdGdwcGNyb3l4bnN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNTc1NDIsImV4cCI6MjExMjczMzU0Mn0.2uzXBtROh_8V8HRupufxnTG4en8kIA-ErSnZ7biX19o';

const env = import.meta.env as Record<string, string | undefined>;

const supabaseUrl = DEFAULT_SUPABASE_URL || (env.VITE_SUPABASE_URL ?? env.NEXT_PUBLIC_SUPABASE_URL);
const supabaseAnonKey =
  DEFAULT_SUPABASE_ANON_KEY || (env.VITE_SUPABASE_ANON_KEY ?? env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export type ProductRow = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number | null;
  mini_price: number | null;
  available: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};
