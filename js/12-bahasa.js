function syncUrl(k, v) {
  const u = new URL(location.href);
  u.searchParams.set(k, v);
  try { history.replaceState(null, "", u); } catch {}
}
const region = navigator.language.split("-")[1];
if (region) syncUrl("gl", region.toUpperCase());
const tabNames = ["menu", "satu", "zip", "riwayat", "panduan"];
const nodes = [];
const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let n; (n = walk.nextNode()); ) { const i = keys.indexOf(n.nodeValue.trim()); if (i >= 0) nodes.push([n, i]); }
const btn = document.createElement("button"), pop = document.createElement("div");
btn.type = "button"; btn.id = "lang"; pop.id = "langs"; pop.hidden = true;
function setLang(code) {
  if (!Object.hasOwn(L, code)) code = "id";
  const t = L[code][1].split("|");
  nodes.forEach(([n, i]) => n.nodeValue = t[i]);
  document.documentElement.lang = code;
  btn.textContent = "🌐 " + L[code][0];
  pop.hidden = true;
  syncUrl("hl", code);
  try { localStorage.setItem("hl", code); } catch {}
}
for (const code in L) {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = L[code][0]; b.onclick = () => setLang(code); pop.append(b);
}
btn.onclick = () => pop.hidden = !pop.hidden;
document.querySelector("main").before(btn, pop);
let saved; try { saved = localStorage.getItem("hl"); } catch {}
setLang(params.get("hl") || saved || navigator.language.slice(0, 2));
const shared = params.get("id");
if (/^\d{1,20}$/.test(shared || "")) { const i = document.getElementById("id"); i.value = shared; i.dispatchEvent(new Event("input")); };
