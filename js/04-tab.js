const tabs = [...document.querySelectorAll("nav button")], pages = [...document.querySelectorAll(".page")];
tabs.forEach((t, i) => t.onclick = () => {
  tabs.forEach((x, n) => x.setAttribute("aria-selected", n === i));
  pages.forEach((p, n) => p.hidden = n !== i);
  document.getElementById("ink").style.transform = `translateX(${i * 100}%)`;
});
