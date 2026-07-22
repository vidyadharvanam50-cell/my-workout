import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://kfcrelgxvwoqoobwiban.supabase.co";
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "sb_publishable_NkCXXEoOeou5e9b_xgFg-g_5-RYDrAl";

export const supabase = createClient(supabaseUrl, supabaseKey);

export const BACKEND_API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";
