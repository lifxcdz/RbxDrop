document.getElementById("z").addEventListener("submit", async e => {
  e.preventDefault();
  const out = document.getElementById("zmsg"), btn = document.getElementById("zgo");
  const ids = [...new Set(document.getElementById("ids").value.split(/\n|,/).map(l => l.match(/\d+/)?.[0]).filter(Boolean))];
  if (!ids.length || ids.length > 20) return out.textContent = "Isi 1 sampai 20 ID.";
  btn.disabled = true;
  const zip = new JSZip(), failed = [];
  const bar = e.target.querySelector(".bar"), fill = bar.firstChild; bar.hidden = false; fill.style.width = "0";
  for (const [n, assetId] of ids.entries()) {
    out.textContent = `Mengambil ${n + 1}/${ids.length}...`;
    try {
      const r = await fetch("/api/download", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ assetId }) });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || r.status);
      const name = r.headers.get("Content-Disposition")?.match(/filename="(.+?)"/)?.[1] || assetId + ".rbxm";
      zip.file(name, await r.arrayBuffer());
    } catch (err) { failed.push(assetId + ": " + err.message); }
    fill.style.width = (n + 1) / ids.length * 100 + "%";
  }
  const got = ids.length - failed.length;
  if (got) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(await zip.generateAsync({ type: "blob" })); a.download = "rbxdrop.zip"; a.click();
  }
  out.textContent = [`${got} model masuk ZIP.`, ...failed].join("\n");
  btn.disabled = false;
});;
