for (const ev of ["copy","cut","contextmenu","dragstart","selectstart","gesturestart","dblclick"])
  document.addEventListener(ev, e => { if (e.target.tagName !== "INPUT") e.preventDefault(); });
document.addEventListener("pointerdown", e => {
  const b = e.target.closest("button,.dev"); if (!b || b.disabled) return;
  const r = b.getBoundingClientRect(), s = document.createElement("span");
  s.className = "rip"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
  b.append(s); setTimeout(() => s.remove(), 500); navigator.vibrate?.(15);
});
