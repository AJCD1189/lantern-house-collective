"use strict";
const $ = (s) => document.querySelector(s);
const root = $("#workspace");
const key = "aj.v1.lantern-house-collective";
const escapeHTML = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
let toast;
function notify(text) {
  $("#notice").textContent = text;
  clearTimeout(toast);
  toast = setTimeout(() => ($("#notice").textContent = ""), 3200);
}
function load(defaults) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaults;
  } catch {
    return defaults;
  }
}
function save(value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    notify("Browser storage is full or disabled. Changes are temporary.");
  }
}
const usd = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const tabs = (items, active) =>
  items
    .map(
      (v, i) =>
        `<button type="button" data-tab="${i}" aria-pressed="${active === i}">${escapeHTML(v)}</button>`,
    )
    .join("");
function artwork(content, background = "var(--tint)") {
  return `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="360" height="240" fill="${background}"/>${content}</svg>`;
}

const brands = [
  [
    "pavement-supply",
    [
      "Pavement Supply",
      "Shopping",
      "Build a rotation by silhouette and size. Explore six original colorways in this sneaker shop demo.",
    ],
  ],
  [
    "daymark-studio",
    [
      "Daymark Studio",
      "Design",
      "Combine type, color and tone to prototype a simple brand direction. Save the result as a design brief.",
    ],
  ],
  [
    "petal-and-polish",
    [
      "Petal & Polish",
      "Services",
      "Preview a finish, explore nail art and plan time for your next salon visit.",
    ],
  ],
  [
    "stone-and-elm-showroom",
    [
      "Stone & Elm Showroom",
      "Design",
      "Try three room concepts, change the finish and export a sample estimate for your design brief.",
    ],
  ],
  [
    "citrus-arcade",
    [
      "Citrus Arcade",
      "Services",
      "Build a juice flight from three seasonal blends. Preview a pickup ticket with portions and sample pricing.",
    ],
  ],
  [
    "olive-and-thread-totes",
    [
      "Olive & Thread Totes",
      "Shopping",
      "Choose a tote for the market, office or weekend. Compare materials and pick a handle length.",
    ],
  ],
];
let selected = 0,
  favorites = load([]);
function draw() {
  const [slug, [name, category, description]] = brands[selected];
  root.innerHTML = `<div class="split"><div class="panel tint">${artwork(`<g transform="translate(180,120)" fill="none" stroke="#efbd7a" stroke-width="2">${Array.from({ length: 14 }, (_, i) => `<ellipse rx="98" ry="${18 + selected * 8}" transform="rotate(${(180 * i) / 14})"/>`).join("")}</g>`)}<small>${category}</small><h2>${name}</h2><p>${description}</p><div class="tools"><a class="btn" href="https://github.com/AJCD1189/${slug}">Explore ↗</a><button id="star" aria-pressed="${favorites.includes(selected)}">${favorites.includes(selected) ? "Saved" : "Save"}</button></div></div><div class="stack">${brands.map((b, i) => `<button data-i="${i}" aria-pressed="${selected === i}">0${i + 1} / ${b[1][0]} ${favorites.includes(i) ? "★" : ""}</button>`).join("")}</div></div>`;
}
root.onclick = (e) => {
  if (e.target.id === "star") {
    favorites = favorites.includes(selected)
      ? favorites.filter((i) => i !== selected)
      : [...favorites, selected];
    save(favorites);
  } else if (e.target.dataset.i !== undefined) selected = +e.target.dataset.i;
  else return;
  draw();
};
draw();
