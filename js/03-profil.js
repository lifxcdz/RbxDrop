fetch("/api/profile").then(r => r.ok ? r.json() : null).then(p => {
  if (!p) return;
  document.getElementById("dname").textContent = p.display;
  document.getElementById("uname").textContent = "@" + p.name + ", developer";
  document.getElementById("ava").src = p.avatar;
  document.getElementById("dev").href = "https://www.roblox.com/users/" + p.id + "/profile";
}).catch(() => {});;
