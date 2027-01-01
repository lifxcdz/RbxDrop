document.querySelector(".tiles").insertAdjacentHTML("afterend", `<form id="p"><label for="url">Link jadi Prompt</label><div class="row"><input id="url" inputmode="url" placeholder="contoh.com" required><button id="pgo">Buat</button></div><textarea id="hasil" readonly hidden aria-label="Prompt"></textarea><button type="button" id="copy" hidden>Salin prompt</button><p id="pmsg" role="status"></p></form>`);
document.getElementById("p").addEventListener("submit", async e => {
  e.preventDefault();
  const el = id => document.getElementById(id);
  el("pgo").disabled = true; el("pmsg").textContent = "Membaca website...";
  el("hasil").hidden = el("copy").hidden = true;
  try {
    const r = await fetch("/api/prompt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: el("url").value }) });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error);
    el("hasil").value = d.prompt;
    el("hasil").hidden = el("copy").hidden = false;
    el("pmsg").textContent = d.thin ? "Isi halaman ini sedikit terbaca, jadi tambahkan sendiri detailnya." : "Prompt siap.";
    el("pmsg").textContent += d.ai ? " (dibuat AI)" : " (mode template)";
  } catch (err) { el("pmsg").textContent = err.message || "Gagal."; }
  el("pgo").disabled = false;
});
document.getElementById("copy").onclick = async () => {
  const box = document.getElementById("hasil"), msg = document.getElementById("pmsg");
  try { await navigator.clipboard.writeText(box.value); msg.textContent = "Tersalin."; }
  catch { msg.textContent = "Gagal menyalin. Tekan lama di kotak teks."; }
};
