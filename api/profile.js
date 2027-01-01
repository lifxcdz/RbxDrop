const USERNAME = "liffx_8";

export default async function handler(req, res) {
  try {
    const u = await (await fetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usernames: [USERNAME] }),
    })).json();
    const user = u.data?.[0];
    if (!user) return res.status(404).json({ error: "Akun tidak ditemukan." });
    const t = await (await fetch(`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${user.id}&size=150x150&format=Png`)).json();
    res.setHeader("Cache-Control", "s-maxage=3600");
    res.status(200).json({ id: user.id, name: user.name, display: user.displayName, avatar: t.data?.[0]?.imageUrl || "" });
  } catch {
    res.status(502).json({ error: "Gagal memuat profil." });
  }
}
