export default async function handler(req, res) {
  const id = String(req.query.id || "");
  if (!/^\d{1,20}$/.test(id)) return res.status(400).json({ url: "" });
  try {
    const t = await (await fetch(`https://thumbnails.roblox.com/v1/assets?assetIds=${id}&size=150x150&format=Png`)).json();
    res.setHeader("Cache-Control", "s-maxage=3600");
    res.status(200).json({ url: t.data?.[0]?.imageUrl || "" });
  } catch {
    res.status(502).json({ url: "" });
  }
}
