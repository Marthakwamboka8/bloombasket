import { createClient } from "@supabase/supabase-js";

// The publishable key is meant to be public. Row Level Security protects the data.
export const supabase = createClient(
  "https://pdxpehhxljzjcdwbphco.supabase.co",
  "sb_publishable_cgsZa6OfSA1aiMpb6TXhOw_VfaHNZOg"
);
