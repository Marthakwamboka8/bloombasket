// Signs in with an email OR a username. The secret key stays on the server.
const { createClient } = require("@supabase/supabase-js");

const URL = "https://pdxpehhxljzjcdwbphco.supabase.co";
const options = { auth: { persistSession: false, autoRefreshToken: false } };

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });
  if (!process.env.SUPABASE_SECRET_KEY) return res.status(500).json({ error: "SUPABASE_SECRET_KEY is not set" });

  const login = String(req.body?.login || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const byEmail = login.includes("@");
  if (!byEmail && !/^[a-z0-9_]{3,20}$/.test(login)) return res.status(400).json({ error: "No account with that username" });

  const admin = createClient(URL, process.env.SUPABASE_SECRET_KEY, options);
  const query = admin.from("profiles").select("email");
  // "_" is a wildcard in ilike, so escape it
  const { data, error: dbError } = await (byEmail
    ? query.eq("email", login)
    : query.ilike("username", login.replace(/_/g, "\\_"))
  ).maybeSingle();
  if (dbError) return res.status(500).json({ error: dbError.message });
  if (!data) return res.status(400).json({ error: `No account with that ${byEmail ? "email" : "username"}` });

  const auth = createClient(URL, process.env.SUPABASE_SECRET_KEY, options);
  const { data: result, error } = await auth.auth.signInWithPassword({ email: data.email, password });
  if (error) {
    const message = error.code === "invalid_credentials" ? "Incorrect password" : error.message;
    return res.status(400).json({ error: message });
  }
  const { access_token, refresh_token } = result.session;
  res.status(200).json({ access_token, refresh_token });
};
