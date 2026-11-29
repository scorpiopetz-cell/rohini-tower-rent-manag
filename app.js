import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";
const $=id=>document.getElementById(id), db=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);let tenants=[],editing=null;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function refreshSession(){const {data}=await db.auth.getSession();$("login").classList.toggle("hidden",!!data.session);$("app").classList.toggle("hidden",!data.session);if(data.session)await load();}
$("loginBtn").onclick = async () => {
  $("loginMsg").textContent = "Login പരിശോധിക്കുന്നു...";
  try {
    const { data, error } = await db.auth.signInWithPassword({
      email: $("email").value.trim(),
      password: $("password").value
    });

    if (error) {
      $("loginMsg").textContent = error.message;
      return;
    }

    $("loginMsg").textContent = "Login വിജയിച്ചു";
    await refreshSession();

  } catch (err) {
    $("loginMsg").textContent = err.message;
  }
}
