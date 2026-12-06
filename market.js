// market.js: the Market page. Each aisle is a shelf you can scroll sideways;
// products stand on the shelf with a price tag on its edge, like in the store.

const $ = id => document.getElementById(id);
const money = KoufukuCart.money;
let current = null; // { item, aisle } shown in the card

// ---------- build the aisles ----------
function buildAisles() {
  const nav = $("aisle-nav");
  const root = $("aisles");

  for (const aisle of AISLES) {
    // a jump link in the sticky aisle bar
    const link = document.createElement("a");
    link.href = "#" + aisle.id;
    link.dataset.aisle = aisle.id;
    link.innerHTML = `${aisle.en} <span>${aisle.zh}</span>`;
    nav.appendChild(link);

    const section = document.createElement("section");
    section.className = "aisle";
    section.id = aisle.id;
    section.innerHTML = `
      <div class="aisle-head">
        <h2>${aisle.en} <span>${aisle.zh}</span></h2>
        <div class="aisle-arrows">
          <button aria-label="Scroll ${aisle.en} left" data-dir="-1">←</button>
          <button aria-label="Scroll ${aisle.en} right" data-dir="1">→</button>
        </div>
      </div>
      <div class="shelf"><div class="shelf-track"></div></div>`;
    const shelf = section.querySelector(".shelf");
    const track = section.querySelector(".shelf-track");

    for (const item of aisle.items) {
      const btn = document.createElement("button");
      btn.className = "product";
      btn.setAttribute("aria-label", `${item.name}, ${money(item.sale || item.price)}`);
      // the illustration, drawn once by art.js
      const art = makeArt(item, item.w, item.h).still;
      const img = document.createElement("img");
      img.src = art.toDataURL();
      img.width = item.w;
      img.height = item.h;
      img.alt = "";
      // the price tag on the shelf edge
      const tag = document.createElement("span");
      tag.className = "price-tag" + (item.sale ? " on-sale" : "");
      tag.textContent = money(item.sale || item.price);
      btn.append(img, tag);
      btn.addEventListener("click", () => showCard(item, aisle));
      track.appendChild(btn);
    }

    section.querySelectorAll(".aisle-arrows button").forEach(b =>
      b.addEventListener("click", () =>
        shelf.scrollBy({ left: Number(b.dataset.dir) * shelf.clientWidth * 0.8, behavior: "smooth" })));
    root.appendChild(section);
  }
}

// Underline the aisle you're looking at in the sticky bar
function watchAisles() {
  const links = [...document.querySelectorAll("#aisle-nav a")];
  const seen = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach(l => l.classList.toggle("on", l.dataset.aisle === e.target.id));
    }
  }, { rootMargin: "-140px 0px -65% 0px" }); // the band just under the aisle bar
  document.querySelectorAll(".aisle").forEach(a => seen.observe(a));
}

// ---------- product card ----------
function showCard(item, aisle) {
  current = { item, aisle };
  KoufukuCart.close();
  $("card-kind").textContent = `${aisle.en} · ${aisle.zh}`;
  $("card-name").textContent = item.name;
  $("card-line").textContent = item.zh;
  const price = $("card-price");
  price.innerHTML = "";
  if (item.sale) {
    const off = Math.round((1 - item.sale / item.price) * 100);
    price.innerHTML = `<span class="sale-badge">SALE −${off}%</span>
      <s class="was" aria-label="was ${money(item.price)}">${money(item.price)}</s>
      <strong class="now">${money(item.sale)}</strong>`;
  } else {
    price.innerHTML = `<strong class="now regular">${money(item.price)}</strong>`;
  }
  $("card").hidden = false;
}

function hideCard() { $("card").hidden = true; }

$("card-close").addEventListener("click", hideCard);
$("card-add").addEventListener("click", () => {
  if (!current) return;
  const { item, aisle } = current;
  KoufukuCart.add({
    id: "market:" + item.name,
    name: item.name,
    price: item.sale || item.price,
    detail: `${aisle.en}${item.sale ? " · sale" : ""}`,
    look: { name: item.name, shape: item.shape, colors: item.colors, w: item.w, h: item.h },
  });
});
document.addEventListener("koufuku:cart-open", hideCard);
document.addEventListener("keydown", e => { if (e.key === "Escape") hideCard(); });

buildAisles();
watchAisles();
