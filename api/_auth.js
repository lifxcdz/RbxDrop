// Kalau ALLOWED_EMAILS diisi, hanya akun dalam daftar itu yang boleh memakai API key.
export async function allowed(req, res) {
  const list = (process.env.ALLOWED_EMAILS || "").toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
  if (!list.length) return true;
  const idToken = req.headers["x-token"];
  if (idToken) {
    const r = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + process.env.FIREBASE_API_KEY, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idToken }),
    }).catch(() => null);
    const email = r?.ok ? (await r.json()).users?.[0]?.email?.toLowerCase() : null;
    if (email && list.includes(email)) return true;
  }
  res.status(401).json({ error: "Login dulu dengan akun yang diizinkan." });
  return false;
}
