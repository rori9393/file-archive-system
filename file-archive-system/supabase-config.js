
const SUPABASE_URL = "https://pcejkwxyrfbnuoiqwddu.supabase.co";

const SUPABASE_KEY = "sb_publishable_iPhLhq5t16xtXkXaVuYl9A_TpkcAnEZ";

window.supabaseClient = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("Supabase connected successfully!");
