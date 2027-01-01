import { allowed } from "./_auth.js";
import { gunzipSync } from "node:zlib";

const fail = (res, status, error) => res.status(status).json({ error });

export default async function handler(req, res) {
  if (req.method !== "POST") return fail(res, 405, "Gunakan POST.");
  if (!(await allowed(req, res))) return;
  const { assetId } = req.body || {};
  const apiKey = process.env.ROBLOX_API_KEY;
  if (!/^\d{1,20}$/.test(assetId || "")) return fail(res, 400, "ID model harus angka.");
  if (!apiKey) return fail(res, 500, "ROBLOX_API_KEY belum diisi di Vercel.");

  try {
    const info = await fetch(`https://apis.roblox.com/asset-delivery-api/v1/assetId/${assetId}`, {
      headers: { "x-api-key": apiKey.trim() },
    });
    if (info.status === 401) return fail(res, 401, "API key salah atau sudah mati.");
    if (info.status === 403) return fail(res, 403, "Ditolak. Cek izin legacy-asset:manage, dan pastikan lu berhak atas model ini.");
    if (info.status === 429) return fail(res, 429, "Terlalu sering. Tunggu sebentar.");
    if (!info.ok) return fail(res, info.status, `Roblox menolak permintaan (${info.status}).`);

    const { location } = await info.json();
    if (!location) return fail(res, 403, "Roblox tidak memberi link. Model ini mungkin private atau bukan milik lu.");
    const url = new URL(location);
    if (url.protocol !== "https:" || !url.hostname.endsWith(".rbxcdn.com")) return fail(res, 502, "Link dari Roblox tidak dikenali.");

    const file = await fetch(url);
    if (!file.ok) return fail(res, 502, "Gagal mengambil file dari Roblox.");
    let data = Buffer.from(await file.arrayBuffer());
    if (data[0] === 0x1f && data[1] === 0x8b) data = gunzipSync(data);

    const head = data.subarray(0, 8).toString("latin1");
    const ext = head === "<roblox!" ? "rbxm" : head.startsWith("<roblox") ? "rbxmx" : null;
    if (!ext) return fail(res, 415, "ID ini bukan model (mungkin gambar, audio, atau mesh).");
    if (data.length > 4_400_000) return fail(res, 413, "File lebih dari 4,4 MB, terlalu besar untuk server ini.");

    res.setHeader("Content-Type", "application/octet-stream");
    res.setHeader("Content-Disposition", `attachment; filename="model-${assetId}.${ext}"`);
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(data);
  } catch {
    return fail(res, 502, "Gagal menghubungi Roblox. Coba lagi.");
  }
}
