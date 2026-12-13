import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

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
