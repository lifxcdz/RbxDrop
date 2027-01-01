const top_ = document.createElement("div");
top_.id = "top";
top_.append(document.getElementById("acc"), document.getElementById("lang"));
document.body.prepend(top_);
document.querySelectorAll("[data-go]").forEach(c => c.onclick = () => document.querySelectorAll("nav button")[c.dataset.go].click());
if (params.get("id") && !params.get("tab")) document.querySelectorAll("nav button")[1].click();
