export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Gunakan POST." });
  const key = process.env.FIREBASE_API_KEY;
  if (!key) return res.status(500).json({ error: "FIREBASE_API_KEY belum diisi di Vercel." });
  const { mode, email, password } = req.body || {};
  const action = mode === "daftar" ? "signUp" : "signInWithPassword";
  try {
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${action}?key=${key}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    });
    const d = await r.json();
    if (!r.ok) {
      const code = d.error?.message || "";
      const msg = code.startsWith("EMAIL_EXISTS") ? "Email sudah terdaftar." : code.startsWith("WEAK_PASSWORD") ? "Password minimal 6 karakter." : "Email atau password salah.";
      return res.status(400).json({ error: msg });
    }
    res.status(200).json({ email: d.email, token: d.idToken });
  } catch {
    res.status(502).json({ error: "Gagal menghubungi server login." });
  }
}
