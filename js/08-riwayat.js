function render() {
  const box = document.getElementById("hist"), list = load();
  box.textContent = list.length ? "" : "Belum ada unduhan. Unduh model dulu di tab Satu ID.";
  list.forEach(id => {
    const b = document.createElement("button"); b.type = "button"; b.className = "item"; b.textContent = id;
    b.insertAdjacentHTML("beforeend", ico("M12 3v12m-5-5 5 5 5-5M4 21h16"));
    b.onclick = () => { idInput.value = id; document.querySelectorAll("nav button")[1].click(); preview(); };
    box.append(b);
  });
}
new MutationObserver(() => {
  const id = document.getElementById("msg").textContent.match(/^Terunduh: model-(\d+)/)?.[1];
  if (id) { save([id, ...load().filter(x => x !== id)].slice(0, 20)); render(); }
}).observe(document.getElementById("msg"), { childList: true });
document.getElementById("clear").onclick = () => { save([]); render(); };
render();;
