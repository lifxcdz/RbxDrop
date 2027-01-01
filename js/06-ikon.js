const ico = d => `<span class="i3"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></span>`;
[...document.querySelectorAll("nav button")].forEach((b, i) => b.insertAdjacentHTML("afterbegin", ico(["M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10", "M4 7h16v13H4zM8 4h8v3M12 10v7", "M12 7v5l3 2M4 12a8 8 0 108-8 8 8 0 00-7 4M4 4v4h4", "M9 9a3 3 0 115 2c-1 1-2 1-2 3M12 18v.5"][i - 1] || "M4 11l8-7 8 7M6 10v10h12V10")));
document.querySelectorAll(".steps svg").forEach(s => { const w = document.createElement("span"); w.className = "i3"; s.replaceWith(w); w.append(s); });
const load = () => { try { return JSON.parse(localStorage.getItem("rbx")) || []; } catch { return []; } };
const save = list => { try { localStorage.setItem("rbx", JSON.stringify(list)); } catch {} };
