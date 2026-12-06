// bento.js: build-your-own bento.
// Small bowl = 2 dishes + rice or fried noodles + a drink or soup.
// Large bowl = 3 dishes + rice or noodles + a drink or soup.

const state = { size: null, dishes: [], base: null, drink: null };
const $ = id => document.getElementById(id);
const money = KoufukuCart.money;

// ---------- today's date ----------
// The menu changes every day, so the date is the first thing on the page.
const today = new Date();
const ZH_WEEK = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
$("today-date").textContent = "Menu for " + today.toLocaleDateString("en-US", {
  weekday: "long", month: "long", day: "numeric",
});
$("cal-month").textContent = today.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
$("cal-day").textContent = today.getDate();
$("cal-week").textContent = ZH_WEEK[today.getDay()];

// This week, Monday to Sunday: past days are done, later days' menus
// are posted that morning, today is the one you can order from.
function renderWeek() {
  const week = $("week");
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const diff = Math.round((d.setHours(0, 0, 0, 0) - new Date(today).setHours(0, 0, 0, 0)) / 864e5);
    const li = document.createElement("li");
    li.className = diff === 0 ? "today" : diff < 0 ? "past" : "later";
    const note = diff === 0 ? "Today's menu" : diff < 0 ? "Past" : "Posted that morning";
    li.innerHTML = `<span class="wd">${d.toLocaleDateString("en-US", { weekday: "short" })}</span>
      <strong>${d.getDate()}</strong><small>${note}</small>`;
    if (diff === 0) li.setAttribute("aria-current", "date");
    week.appendChild(li);
  }
}
renderWeek();

// ---------- step 1: size ----------
function renderSizes() {
  const box = $("sizes");
  box.innerHTML = "";
  for (const [key, s] of Object.entries(BENTO_SIZES)) {
    const btn = document.createElement("button");
    btn.className = "size" + (state.size === key ? " on" : "");
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", state.size === key);
    btn.innerHTML = `<strong>${s.label} <span>${s.zh}</span></strong>
      <em>${money(s.price)}</em>
      <small>${s.desc}</small>`;
    btn.addEventListener("click", () => chooseSize(key));
    box.appendChild(btn);
  }
}

function chooseSize(key) {
  state.size = key;
  const max = BENTO_SIZES[key].dishes;
  // Going from large to small: keep only the first dishes that still fit
  if (state.dishes.length > max) state.dishes = state.dishes.slice(0, max);
  // The bases differ by size (fried noodles vs noodles), so check the choice still exists
  if (!BENTO_SIZES[key].bases.includes(state.base)) state.base = null;
  render();
}

// ---------- step 2: dishes ----------
function renderDishes() {
  const max = state.size ? BENTO_SIZES[state.size].dishes : 0;
  const full = state.size && state.dishes.length >= max;
  $("dish-count").textContent = state.size
    ? `${state.dishes.length} of ${max} chosen`
    : "choose a size first";

  for (const type of ["meat", "veg"]) {
    const box = $(type);
    box.innerHTML = "";
    for (const d of TODAY_DISHES.filter(d => d.type === type)) {
      const picked = state.dishes.includes(d.id);
      const btn = document.createElement("button");
      btn.className = "dish" + (picked ? " on" : "") + (!state.size ? " waiting" : "");
      btn.setAttribute("aria-pressed", picked);
      // Can't pick: no size yet, sold out, or already full (unless un-picking)
      btn.disabled = !state.size || d.soldOut || (full && !picked);
      // name, one-line description and quick facts, so first-time customers
      // know what each dish is (added after the user test)
      btn.innerHTML = `<img class="dish-art" src="${DishArt.dishImage(d.id)}" alt="">
        <span class="dish-text">
          <span class="dish-name">${d.en}<span>${d.zh}</span></span>
          <span class="dish-desc">${d.desc}</span>
          <span class="dish-tags">${d.tags.map(t => `<span class="chip chip-${t.toLowerCase()}">${t}</span>`).join("")}</span>
        </span>
        ${d.soldOut ? '<span class="tag">Sold out</span>' : ""}`;
      btn.addEventListener("click", () => toggleDish(d.id));
      box.appendChild(btn);
    }
  }
}

function toggleDish(id) {
  const i = state.dishes.indexOf(id);
  if (i >= 0) state.dishes.splice(i, 1);
  else if (state.dishes.length < BENTO_SIZES[state.size].dishes) state.dishes.push(id);
  render();
}

// ---------- steps 3 and 4: base and drink ----------
function renderOptions(boxId, options, key, disabled) {
  const box = $(boxId);
  box.innerHTML = "";
  for (const opt of options) {
    const btn = document.createElement("button");
    btn.className = "option" + (state[key] === opt ? " on" : "");
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", state[key] === opt);
    btn.disabled = disabled;
    btn.textContent = opt;
    if (key === "base" && !disabled) {
      const img = document.createElement("img");
      img.className = "option-art";
      img.src = DishArt.dishImage(DishArt.baseKey(opt));
      img.alt = "";
      btn.prepend(img);
    }
    btn.addEventListener("click", () => { state[key] = opt; render(); });
    box.appendChild(btn);
  }
}

// ---------- the bento preview and summary ----------
function dishById(id) { return TODAY_DISHES.find(d => d.id === id); }

function renderTray() {
  const tray = $("tray");
  const slots = state.size ? BENTO_SIZES[state.size].dishes : 2;
  tray.className = "tray slots-" + slots;
  tray.innerHTML = "";

  const base = document.createElement("div");
  base.className = "slot base" + (state.base ? " filled" : "");
  if (state.base) {
    base.style.backgroundImage = `url(${DishArt.fillImage(DishArt.baseKey(state.base))})`;
    base.innerHTML = `<span>${state.base.split(" ").slice(0, -1).join(" ")}</span>`;
  } else {
    base.textContent = "rice / noodles";
  }
  tray.appendChild(base);

  for (let i = 0; i < slots; i++) {
    const d = dishById(state.dishes[i]);
    const slot = document.createElement("div");
    slot.className = "slot dish-slot" + (d ? " filled" : "");
    if (d) {
      slot.style.backgroundImage = `url(${DishArt.fillImage(d.id)})`;
      slot.innerHTML = `<span>${d.en}</span>`;
    } else {
      slot.textContent = "dish " + (i + 1);
    }
    tray.appendChild(slot);
  }

  const cup = document.createElement("div");
  cup.className = "cup" + (state.drink ? " filled" : "");
  cup.textContent = state.drink ? "✓" : "";
  cup.title = state.drink || "drink or soup";
  tray.appendChild(cup);
}

function missing() {
  if (!state.size) return "Choose a size.";
  const need = BENTO_SIZES[state.size].dishes - state.dishes.length;
  if (need > 0) return `Pick ${need} more dish${need > 1 ? "es" : ""}.`;
  if (!state.base) return "Choose rice or noodles.";
  if (!state.drink) return "Choose a drink or soup.";
  return "";
}

function renderSummary() {
  const list = $("summary-list");
  list.innerHTML = "";
  const rows = [
    state.size && `${BENTO_SIZES[state.size].label} ${BENTO_SIZES[state.size].zh}`,
    ...state.dishes.map(id => { const d = dishById(id); return `${d.en} ${d.zh}`; }),
    state.base,
    state.drink,
  ].filter(Boolean);
  for (const r of rows) {
    const li = document.createElement("li");
    li.textContent = r;
    list.appendChild(li);
  }
  $("summary-price").textContent = state.size ? money(BENTO_SIZES[state.size].price) : "";
  const msg = missing();
  $("summary-missing").textContent = msg;
  $("bento-add").disabled = msg !== "";
}

function render() {
  renderSizes();
  renderDishes();
  renderOptions("bases", state.size ? BENTO_SIZES[state.size].bases : ["Rice 米饭", "Fried noodles / noodles"], "base", !state.size);
  renderOptions("drinks", TODAY_DRINKS, "drink", false);
  renderTray();
  renderSummary();
}

// ---------- add to the shared cart ----------
$("bento-add").addEventListener("click", () => {
  if (missing()) return;
  const size = BENTO_SIZES[state.size];
  const dishes = state.dishes.map(id => dishById(id).en).join(", ");
  KoufukuCart.add({
    // Same choices = same line, so ordering it twice raises the quantity
    id: `bento:${state.size}:${[...state.dishes].sort().join("+")}:${state.base}:${state.drink}`,
    name: `${size.label} bento`,
    price: size.price,
    detail: `${dishes} · ${state.base} · ${state.drink}`,
    look: { dishes: [...state.dishes], base: DishArt.baseKey(state.base) },
  });
  // Start fresh for the next bento, keeping the size
  state.dishes = [];
  state.base = null;
  state.drink = null;
  render();
});

render();
