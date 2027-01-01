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
