{
  const tabs = [...document.querySelectorAll("nav button")];
  const start = tabNames.indexOf(params.get("tab"));
  tabs.forEach((t, i) => t.addEventListener("click", () => syncUrl("tab", tabNames[i])));
  tabs[start > 0 ? start : 0].click();
  const store = { get: k => { try { return localStorage.getItem(k) || ""; } catch { return ""; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  let token = store.get("token"), email = store.get("email");
  const realFetch = window.fetch;
  window.fetch = (url, opt = {}) => {
    if (token && /^\/api\/(download|search|prompt)/.test(url)) opt = { ...opt, headers: { ...opt.headers, "x-token": token } };
    return realFetch(url, opt);
  };
  document.body.insertAdjacentHTML("beforeend", `<form id="login" hidden><em class="block" style="left:6%;top:6%;animation-delay:-1s"></em><em class="block" style="left:82%;top:10%;animation-delay:-3s"></em><em class="block" style="left:4%;top:46%;animation-delay:-5s"></em><em class="block" style="left:86%;top:58%;animation-delay:-2s"></em><em class="block" style="left:12%;top:86%;animation-delay:-4s"></em><em class="block" style="left:78%;top:90%;animation-delay:-0s"></em><button type="button" id="close" aria-label="Tutup">✕</button><div class="avatar"><svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6"/></svg></div><b id="who"></b><div class="chips"><span><i class="i3"><svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/></svg></i>Unduh</span><span><i class="i3"><svg viewBox="0 0 24 24"><path d="M4 7h16v13H4zM8 4h8v3"/></svg></i>Gabung ZIP</span><span><i class="i3"><svg viewBox="0 0 24 24"><path d="M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5"/></svg></i>Cari model</span></div><div class="card"><div class="modes"><button type="button" data-mode="masuk" aria-pressed="true">Masuk</button><button type="button" data-mode="daftar" aria-pressed="false">Daftar</button></div><label class="field"><svg viewBox="0 0 24 24"><path d="M3 6h18v12H3zM3 7l9 7 9-7"/></svg><input id="em" type="email" placeholder="Email" aria-label="Email" autocomplete="email" required></label><label class="field"><svg viewBox="0 0 24 24"><path d="M6 11h12v10H6zM8 11V8a4 4 0 018 0v3"/></svg><input id="pw" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password" minlength="6" required><button type="button" id="eye">Lihat</button></label><button id="send" value="masuk">Masuk</button><button type="button" id="out">Keluar</button><p id="lmsg" role="status"></p></div></form>`);
  const $ = id => document.getElementById(id), box = $("login"), open = document.createElement("button");
  open.type = "button"; open.id = "acc";
  document.getElementById("lang").before(open);
  const show = () => { open.textContent = email ? "👤 " + email.split("@")[0] : "👤 Login"; $("who").textContent = email || "Akun"; $("out").hidden = !email; };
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
