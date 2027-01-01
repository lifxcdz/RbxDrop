// spinner mengikuti tombol yang sedang nonaktif; bar unduh satu ID bergerak sampai selesai
for (const id of ["go", "zgo", "sgo"]) {
  const b = document.getElementById(id);
  new MutationObserver(() => {
    b.classList.toggle("busy", b.disabled);
    if (id !== "go") return;
    const bar = document.querySelector("#f .bar"), fill = bar.firstChild;
    bar.hidden = false; fill.style.transition = b.disabled ? "width 8s ease-out" : "width .3s";
    if (b.disabled) { fill.style.width = "0"; void fill.offsetWidth; fill.style.width = "90%"; }
    else fill.style.width = document.getElementById("msg").className ? "0" : "100%";
  }).observe(b, { attributeFilter: ["disabled"] });
};
