document.getElementById("s").addEventListener("submit", async e => {
  e.preventDefault();
  const msg = document.getElementById("smsg"), grid = document.getElementById("grid"), btn = document.getElementById("sgo");
  btn.disabled = true; msg.textContent = "Mencari..."; grid.textContent = "";
  try {
    const r = await fetch("/api/search?q=" + encodeURIComponent(document.getElementById("q").value));
    const d = await r.json();
    if (!r.ok) throw new Error(d.error);
    for (const m of d.items) {
      const b = document.createElement("button"), img = new Image(), name = document.createElement("span");
      b.type = "button"; img.src = m.img; img.alt = ""; name.textContent = m.name; b.title = m.name + " " + m.by;
      b.append(img, name);
      b.onclick = () => { const id = document.getElementById("id"); id.value = m.id; id.dispatchEvent(new Event("input")); id.scrollIntoView({ behavior: "smooth", block: "center" }); };
      grid.append(b);
    }
    msg.textContent = d.items.length ? "Tekan hasil buat ngisi ID." : "Tidak ada hasil.";
  } catch (err) { msg.textContent = err.message || "Pencarian gagal."; }
  btn.disabled = false;
});;
