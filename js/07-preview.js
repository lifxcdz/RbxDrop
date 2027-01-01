const idInput = document.getElementById("id"), prev = document.getElementById("prev");
let timer;
function preview() {
  clearTimeout(timer); prev.hidden = true;
  const id = idInput.value.match(/\d+/)?.[0];
  if (id) timer = setTimeout(async () => {
    const d = await fetch("/api/thumb?id=" + id).then(r => r.json()).catch(() => ({}));
    if (d.url && idInput.value.includes(id)) { prev.src = d.url; prev.hidden = false; }
  }, 500);
}
idInput.addEventListener("input", preview);
document.getElementById("paste").addEventListener("click", () => setTimeout(preview, 300));
