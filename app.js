const $ = id => document.getElementById(id);
const say = (t, err) => { $("msg").textContent = t; $("msg").className = err ? "err" : ""; };
$("paste").onclick = async () => {
  try { $("id").value = await navigator.clipboard.readText(); }
  catch { say("Tempel manual: tekan lama di kolom.", true); }
};
$("f").addEventListener("submit", async e => {
  e.preventDefault();
  const assetId = ($("id").value.match(/\d+/) || [""])[0];
  $("go").disabled = true; say("Mengambil model...");
  try {
    const r = await fetch("/api/download", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ assetId }) });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || "Server error " + r.status);
    const name = (r.headers.get("Content-Disposition") || "").match(/filename="(.+?)"/)?.[1] || "model.rbxm";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(await r.blob()); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    say("Terunduh: " + name);
  } catch (err) { say(err.message, true); }
  $("go").disabled = false;
});;
for (const ev of ["copy","cut","contextmenu","dragstart","selectstart","gesturestart","dblclick"])
  document.addEventListener(ev, e => { if (e.target.tagName !== "INPUT") e.preventDefault(); });
document.addEventListener("pointerdown", e => {
  const b = e.target.closest("button,.dev"); if (!b || b.disabled) return;
  const r = b.getBoundingClientRect(), s = document.createElement("span");
  s.className = "rip"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
  b.append(s); setTimeout(() => s.remove(), 500); navigator.vibrate?.(15);
});
fetch("/api/profile").then(r => r.ok ? r.json() : null).then(p => {
  if (!p) return;
  document.getElementById("dname").textContent = p.display;
  document.getElementById("uname").textContent = "@" + p.name + ", developer";
  document.getElementById("ava").src = p.avatar;
  document.getElementById("dev").href = "https://www.roblox.com/users/" + p.id + "/profile";
}).catch(() => {});;
const tabs = [...document.querySelectorAll("nav button")], pages = [...document.querySelectorAll(".page")];
tabs.forEach((t, i) => t.onclick = () => {
  tabs.forEach((x, n) => x.setAttribute("aria-selected", n === i));
  pages.forEach((p, n) => p.hidden = n !== i);
  document.getElementById("ink").style.transform = `translateX(${i * 100}%)`;
});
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
const ico = d => `<span class="i3"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></span>`;
[...document.querySelectorAll("nav button")].forEach((b, i) => b.insertAdjacentHTML("afterbegin", ico(["M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10", "M4 7h16v13H4zM8 4h8v3M12 10v7", "M12 7v5l3 2M4 12a8 8 0 108-8 8 8 0 00-7 4M4 4v4h4", "M9 9a3 3 0 115 2c-1 1-2 1-2 3M12 18v.5"][i])));
document.querySelectorAll(".steps svg").forEach(s => { const w = document.createElement("span"); w.className = "i3"; s.replaceWith(w); w.append(s); });
const load = () => { try { return JSON.parse(localStorage.getItem("rbx")) || []; } catch { return []; } };
const save = list => { try { localStorage.setItem("rbx", JSON.stringify(list)); } catch {} };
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
function render() {
  const box = document.getElementById("hist"), list = load();
  box.textContent = list.length ? "" : "Belum ada unduhan. Unduh model dulu di tab Satu ID.";
  list.forEach(id => {
    const b = document.createElement("button"); b.type = "button"; b.className = "item"; b.textContent = id;
    b.insertAdjacentHTML("beforeend", ico("M12 3v12m-5-5 5 5 5-5M4 21h16"));
    b.onclick = () => { idInput.value = id; document.querySelector("nav button").click(); preview(); };
    box.append(b);
  });
}
new MutationObserver(() => {
  const id = document.getElementById("msg").textContent.match(/^Terunduh: model-(\d+)/)?.[1];
  if (id) { save([id, ...load().filter(x => x !== id)].slice(0, 20)); render(); }
}).observe(document.getElementById("msg"), { childList: true });
document.getElementById("clear").onclick = () => { save([]); render(); };
render();;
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
const params = new URLSearchParams(location.search);
const keys = ["Tempel ID, dapat filenya.","ID atau link model","Tempel","Unduh model","Toolbox: cari model","Cari","Daftar ID (maks. 20)","Unduh ZIP","Hapus riwayat","Satu ID","Gabung ZIP","Riwayat","Panduan","Downloader","Unduh model Roblox","Format .rbxm asli","Pratinjau otomatis","Tanpa iklan","Batch","Gabungkan jadi satu ZIP","Satu ID per baris, hasil satu file ZIP.","Lokal","Unduhan terakhir","Tersimpan di perangkat, bukan di server.","Cara memakai RbxDrop","Tiga langkah, langsung jalan.","Kenapa ada model yang gagal?","Model itu mungkin private, atau bukan milik akun pemilik API key.","Dari mana file modelnya?","Diambil langsung dari Roblox lewat API resmi, tanpa diubah."];
const L = {
 id: ["Indonesia", keys.join("|")],
 en: ["English","Paste an ID, get the file.|Model ID or link|Paste|Download model|Toolbox: search models|Search|ID list (max 20)|Download ZIP|Clear history|Single|ZIP|History|Guide|Downloader|Download a Roblox model|Original .rbxm format|Automatic preview|No ads|Batch|Merge into one ZIP|One ID per line, one ZIP out.|Local|Recent downloads|Stored on this device, not a server.|How to use RbxDrop|Three steps, straight to it.|Why do some models fail?|That model may be private, or not owned by the API key owner’s account.|Where do the files come from?|Pulled straight from Roblox via the official API, unchanged."],
 ms: ["Melayu","Tampal ID, dapat failnya.|ID atau pautan model|Tampal|Muat turun model|Toolbox: cari model|Cari|Senarai ID (maks. 20)|Muat turun ZIP|Padam sejarah|Satu ID|Gabung ZIP|Sejarah|Panduan|Pemuat turun|Muat turun model Roblox|Format .rbxm asli|Pratonton automatik|Tiada iklan|Batch|Gabungkan jadi satu ZIP|Satu ID setiap baris, satu ZIP hasilnya.|Lokal|Muat turun terkini|Disimpan di peranti ini, bukan pelayan.|Cara guna RbxDrop|Tiga langkah, terus jalan.|Kenapa ada model yang gagal?|Model itu mungkin private, atau bukan milik akaun pemilik kunci API.|Dari mana fail model datang?|Diambil terus dari Roblox melalui API rasmi, tanpa diubah."],
 es: ["Español","Pega un ID y obtén el archivo.|ID o enlace del modelo|Pegar|Descargar modelo|Toolbox: buscar modelos|Buscar|Lista de ID (máx. 20)|Descargar ZIP|Borrar historial|Un ID|Unir ZIP|Historial|Guía|Descargador|Descarga un modelo de Roblox|Formato .rbxm original|Vista previa automática|Sin anuncios|Lote|Únelo todo en un ZIP|Un ID por línea, un ZIP de resultado.|Local|Descargas recientes|Guardado en este dispositivo, no en un servidor.|Cómo usar RbxDrop|Tres pasos, al grano.|¿Por qué fallan algunos modelos?|Ese modelo puede ser privado o no pertenecer a la cuenta del dueño de la API key.|¿De dónde salen los archivos?|Se obtienen directamente de Roblox mediante la API oficial, sin cambios."],
 pt: ["Português","Cole um ID e receba o arquivo.|ID ou link do modelo|Colar|Baixar modelo|Toolbox: buscar modelos|Buscar|Lista de IDs (máx. 20)|Baixar ZIP|Limpar histórico|Um ID|Juntar ZIP|Histórico|Guia|Downloader|Baixe um modelo do Roblox|Formato .rbxm original|Prévia automática|Sem anúncios|Lote|Junte tudo num ZIP|Um ID por linha, um ZIP de resultado.|Local|Downloads recentes|Salvo neste dispositivo, não num servidor.|Como usar o RbxDrop|Três passos, direto ao ponto.|Por que alguns modelos falham?|O modelo pode ser privado, ou não pertencer à conta do dono da API key.|De onde vêm os arquivos?|Vêm direto do Roblox pela API oficial, sem alterações."],
 fr: ["Français","Collez un ID, recevez le fichier.|ID ou lien du modèle|Coller|Télécharger|Toolbox : chercher|Chercher|Liste d’ID (20 max.)|Télécharger ZIP|Effacer l’historique|Un ID|ZIP groupé|Historique|Guide|Téléchargeur|Téléchargez un modèle Roblox|Format .rbxm d’origine|Aperçu automatique|Sans pub|Lot|Fusionnez tout en un ZIP|Un ID par ligne, un ZIP en résultat.|Local|Téléchargements récents|Enregistré sur cet appareil, pas sur un serveur.|Comment utiliser RbxDrop|Trois étapes, droit au but.|Pourquoi certains modèles échouent-ils ?|Ce modèle est peut-être privé, ou n’appartient pas au compte du détenteur de la clé API.|D’où viennent les fichiers ?|Récupérés directement de Roblox via l’API officielle, sans modification."],
 de: ["Deutsch","ID einfügen, Datei erhalten.|Modell-ID oder Link|Einfügen|Modell laden|Toolbox: Modelle suchen|Suchen|ID-Liste (max. 20)|ZIP laden|Verlauf löschen|Eine ID|ZIP|Verlauf|Hilfe|Downloader|Lade ein Roblox-Modell|Originales .rbxm-Format|Automatische Vorschau|Ohne Werbung|Stapel|Alles in einem ZIP|Eine ID pro Zeile, ein ZIP als Ergebnis.|Lokal|Letzte Downloads|Gespeichert auf diesem Gerät, nicht auf einem Server.|So nutzt du RbxDrop|Drei Schritte, direkt los.|Warum schlagen manche Modelle fehl?|Das Modell ist vielleicht privat oder gehört nicht zum Konto des API-Key-Besitzers.|Woher kommen die Dateien?|Direkt von Roblox über die offizielle API, unverändert."],
 ja: ["日本語","IDを貼ってファイルを入手。|モデルIDまたはリンク|貼り付け|ダウンロード|ツールボックス検索|検索|ID一覧（最大20）|ZIPを保存|履歴を消去|単体|まとめて|履歴|ガイド|ダウンローダー|Robloxモデルをダウンロード|元の.rbxm形式|自動プレビュー|広告なし|バッチ|1つのZIPにまとめる|1行に1ID、結果は1つのZIP。|ローカル|最近のダウンロード|サーバーではなく端末に保存。|RbxDropの使い方|3ステップですぐ使える。|失敗するモデルがあるのはなぜ?|非公開か、APIキー所有者のアカウントに属していない可能性があります。|ファイルはどこから?|公式APIでRobloxから直接取得、無変更。"],
 ko: ["한국어","ID를 붙여넣고 파일을 받으세요.|모델 ID 또는 링크|붙여넣기|다운로드|도구상자 검색|검색|ID 목록 (최대 20)|ZIP 받기|기록 삭제|단일|ZIP 묶기|기록|안내|다운로더|Roblox 모델 다운로드|원본 .rbxm 형식|자동 미리보기|광고 없음|일괄 처리|하나의 ZIP으로 묶기|한 줄에 ID 하나, 결과는 ZIP 하나.|로컬|최근 다운로드|서버가 아닌 이 기기에 저장.|RbxDrop 사용법|세 단계로 바로 사용.|일부 모델이 실패하는 이유는?|비공개이거나 API 키 소유자 계정의 것이 아닐 수 있습니다.|파일은 어디서 오나요?|공식 API로 Roblox에서 직접 가져오며 변경하지 않습니다."],
 zh: ["中文","粘贴 ID，获取文件。|模型 ID 或链接|粘贴|下载模型|工具箱：搜索模型|搜索|ID 列表（最多 20）|下载 ZIP|清除记录|单个|合并 ZIP|记录|指南|下载器|下载 Roblox 模型|原生 .rbxm 格式|自动预览|无广告|批量|合并为一个 ZIP|每行一个 ID，结果是一个 ZIP。|本地|最近下载|保存在本设备，不上服务器。|如何使用 RbxDrop|三步即可上手。|为什么有些模型会失败？|该模型可能是私有的，或不属于 API 密钥所有者的账号。|文件从哪里来？|通过官方 API 直接从 Roblox 获取，不作修改。"]
};
function syncUrl(k, v) {
  const u = new URL(location.href);
  u.searchParams.set(k, v);
  try { history.replaceState(null, "", u); } catch {}
}
const region = navigator.language.split("-")[1];
if (region) syncUrl("gl", region.toUpperCase());
const tabNames = ["satu", "zip", "riwayat", "panduan"];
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
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 2.7 2.8 15.3 0 18m0-18c-2.8 2.7-2.8 15.3 0 18"/></svg>' + L[code][0];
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
{
  const tabs = [...document.querySelectorAll("nav button")];
  const start = tabNames.indexOf(params.get("tab"));
  tabs.forEach((t, i) => t.addEventListener("click", () => syncUrl("tab", tabNames[i])));
  tabs[start > 0 ? start : 0].click();
  const store = { get: k => { try { return localStorage.getItem(k) || ""; } catch { return ""; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  let token = store.get("token"), email = store.get("email");
  const realFetch = window.fetch;
  window.fetch = (url, opt = {}) => {
    if (token && /^\/api\/(download|search)/.test(url)) opt = { ...opt, headers: { ...opt.headers, "x-token": token } };
    return realFetch(url, opt);
  };
  document.body.insertAdjacentHTML("beforeend", `<form id="login" hidden><button type="button" id="close" aria-label="Tutup"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="avatar"><svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6"/></svg></div><b id="who"></b><div class="chips"><span><i class="i3"><svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/></svg></i>Unduh</span><span><i class="i3"><svg viewBox="0 0 24 24"><path d="M4 7h16v13H4zM8 4h8v3"/></svg></i>Gabung ZIP</span><span><i class="i3"><svg viewBox="0 0 24 24"><path d="M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5"/></svg></i>Cari model</span></div><div class="card"><div class="modes"><button type="button" data-mode="masuk" aria-pressed="true">Masuk</button><button type="button" data-mode="daftar" aria-pressed="false">Daftar</button></div><label class="field"><svg viewBox="0 0 24 24"><path d="M3 6h18v12H3zM3 7l9 7 9-7"/></svg><input id="em" type="email" placeholder="Email" aria-label="Email" autocomplete="email" required></label><label class="field"><svg viewBox="0 0 24 24"><path d="M6 11h12v10H6zM8 11V8a4 4 0 018 0v3"/></svg><input id="pw" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password" minlength="6" required><button type="button" id="eye">Lihat</button></label><button id="send" value="masuk">Masuk</button><button type="button" id="out">Keluar</button><p id="lmsg" role="status"></p></div></form>`);
  const $ = id => document.getElementById(id), box = $("login"), open = document.createElement("button");
  open.type = "button"; open.id = "acc";
  document.getElementById("lang").before(open);
  const show = () => { open.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6"/></svg>' + (email ? email.split("@")[0] : "Login"); $("who").textContent = email || "Akun"; $("out").hidden = !email; };
  open.onclick = () => box.hidden = false;
  $("close").onclick = () => box.hidden = true;
  $("out").onclick = () => { token = email = ""; store.set("token", ""); store.set("email", ""); $("lmsg").textContent = "Sudah keluar."; show(); };
  box.onsubmit = async e => {
    e.preventDefault();
    $("lmsg").textContent = "Memproses...";
    try {
      const r = await realFetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: e.submitter.value, email: $("em").value, password: $("pw").value }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      ({ token, email } = d); store.set("token", token); store.set("email", email);
      $("pw").value = ""; $("lmsg").textContent = "Berhasil masuk."; show();
    } catch (err) { $("lmsg").textContent = err.message || "Gagal."; }
  };
  document.querySelectorAll("[data-mode]").forEach(t => t.onclick = () => {
    document.querySelectorAll("[data-mode]").forEach(x => x.setAttribute("aria-pressed", x === t));
    $("send").value = t.dataset.mode; $("send").textContent = t.textContent; $("lmsg").textContent = "";
  });
  $("eye").onclick = () => { const hide = $("pw").type === "text"; $("pw").type = hide ? "password" : "text"; $("eye").textContent = hide ? "Lihat" : "Tutup"; };
  show();
};
const top_ = document.createElement("div");
top_.id = "top";
top_.append(document.getElementById("acc"), document.getElementById("lang"));
(document.getElementById("acts") || document.body).append(top_);
// toggle tema terang/gelap ala web.dev
{
  const btn = document.getElementById("theme");
  if (btn) {
    const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/>';
    const moon = '<path d="M20 14.5A8.5 8.5 0 1110 3.3a7 7 0 0010 11.2z"/>';
    const meta = document.querySelector('meta[name="theme-color"]');
    const apply = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      btn.innerHTML = "<svg viewBox='0 0 24 24' aria-hidden='true'>" + (dark ? sun : moon) + "</svg>";
      if (meta) meta.setAttribute("content", dark ? "#0e131c" : "#ffffff");
    };
    btn.onclick = () => {
      const r = document.documentElement;
      r.dataset.theme = r.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", r.dataset.theme); } catch {}
      apply();
    };
    apply();
  }
}
