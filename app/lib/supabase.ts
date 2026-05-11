import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qdsrkzlnfkbczbmnoabj.supabase.co";

const supabaseKey = "https://qdsrkzlnfxkczbmnoabj.supabase.co/rest/v1/";

export const supabase = createClient(supabaseUrl, supabaseKey);