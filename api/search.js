import { allowed } from "./_auth.js";
export default async function handler(req, res) {
  if (!(await allowed(req, res))) return;
  const q = String(req.query.q || "").trim().slice(0, 60);
  const key = process.env.ROBLOX_API_KEY;
  if (!q) return res.status(400).json({ error: "Ketik kata kunci dulu." });
  if (!key) return res.status(500).json({ error: "ROBLOX_API_KEY belum diisi di Vercel." });
  try {
    const p = new URLSearchParams({ searchCategoryType: "Model", query: q, maxPageSize: "12" });
    const r = await fetch("https://apis.roblox.com/toolbox-service/v2/assets:search?" + p, { headers: { "x-api-key": key } });
    if (!r.ok) return res.status(r.status).json({ error: r.status === 403 ? "Key belum punya izin creator-store-product:read." : `Pencarian gagal (${r.status}).` });
    const d = await r.json();
    const items = (d.creatorStoreAssets || []).map(x => ({ id: String(x.asset?.id || ""), name: x.asset?.name || "Model", by: x.creator?.name || "" })).filter(x => x.id);
    if (items.length) {
      const t = await (await fetch(`https://thumbnails.roblox.com/v1/assets?assetIds=${items.map(i => i.id)}&size=150x150&format=Png`)).json().catch(() => ({}));
      for (const i of items) i.img = t.data?.find(x => String(x.targetId) === i.id)?.imageUrl || "";
    }
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({ items });
  } catch {
    res.status(502).json({ error: "Gagal menghubungi Roblox." });
  }
}
