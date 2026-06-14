import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type EventLocation = {
  id: string;
  country: string;
  state: string;
  city: string;
  maps_url: string;
  event_datetime: string;
  description: string;
  created_at: string;
};
