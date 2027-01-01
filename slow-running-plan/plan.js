const km = document.getElementById("km"), hint = document.getElementById("hint");
const show = () => {
  const n = parseFloat(km.value);
  if (!(n >= 1 && n <= 45)) { hint.textContent = "Type a distance between 1 and 45 km."; return; }
  // Round down to 0.1 km, so a long run never goes past the plan's limit.
  document.querySelectorAll("[data-part]").forEach((el) => { el.textContent = Math.floor(n * el.dataset.part * 10 + 1e-6) / 10 + " km"; });
  hint.textContent = "The four weeks below use " + n + " km. Type yours and they change.";
};
km.addEventListener("input", show); show();
