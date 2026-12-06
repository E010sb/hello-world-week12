// checkout.js: the Cart page. Pickup is the only option.
// 1. review items  2. choose a pickup time  3. name  4. place order
// After placing, the page shows the order's status until it's picked up.
// SIMULATED: no payment, nothing sent to the store; store hours are samples.

const $ = id => document.getElementById(id);
const money = KoufukuCart.money;
const ORDER_KEY = "koufuku-order-v1";

const HOURS = { open: 10, close: 21 }; // SAMPLE store hours, 10 AM to 9 PM
const SLOT_MINUTES = 15;

let chosenSlot = null; // ISO string of the chosen pickup time

// ---------- small helpers ----------
const time = d => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
function dayWord(d) {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === tomorrow.toDateString()) return "Tomorrow";
  return d.toLocaleDateString("en-US", { weekday: "long" });
}
function loadOrder() {
  try { return JSON.parse(localStorage.getItem(ORDER_KEY)); } catch { return null; }
}
function saveOrder(order) {
  try { localStorage.setItem(ORDER_KEY, JSON.stringify(order)); } catch { /* still shown on this page */ }
}

// Bento is cooked to order, so it takes longer than grabbing things off the shelf
function prepMinutes(lines) {
  const hasBento = lines.some(l => l.look && (l.look.dishes || l.look.kind === "bento"));
  return hasBento ? 20 : 10;
}

// ---------- thumbnails: redraw each item with the same art as its page ----------
const thumbCache = {};
function thumb(look) {
  const box = document.createElement("div");
  box.className = "thumb";
  if (!look) return box;
  if (look.dishes) {
    // a mini bento: the base plus each chosen dish
    box.classList.add("mini-tray");
    for (const key of [look.base, ...look.dishes]) {
      const img = document.createElement("img");
      img.src = DishArt.fillImage(key);
      img.alt = "";
      box.appendChild(img);
    }
    return box;
  }
  const key = look.name;
  if (!thumbCache[key]) {
    const art = makeArt(look, look.w, look.h);
    thumbCache[key] = (art.still || art.frosted).toDataURL();
  }
  const img = document.createElement("img");
  img.src = thumbCache[key];
  img.alt = "";
  box.appendChild(img);
  return box;
}

// ---------- step 1: items ----------
function renderLines() {
  const lines = KoufukuCart.getLines();
  const ul = $("lines");
  ul.innerHTML = "";
  for (const line of lines) {
    const li = document.createElement("li");
    li.appendChild(thumb(line.look));
    const info = document.createElement("div");
    info.className = "info";
    info.innerHTML = `<strong></strong><small></small>`;
    info.querySelector("strong").textContent = line.name;
    info.querySelector("small").textContent = line.detail || "";
    const qty = document.createElement("div");
    qty.className = "qty";
    qty.innerHTML = `<button aria-label="One less">−</button><span>${line.qty}</span><button aria-label="One more">+</button>`;
    const [minus, plus] = qty.querySelectorAll("button");
    minus.addEventListener("click", () => KoufukuCart.changeQty(line.id, -1));
    plus.addEventListener("click", () => KoufukuCart.changeQty(line.id, 1));
    const price = document.createElement("span");
    price.className = "line-price";
    price.textContent = money(line.price * line.qty);
    const remove = document.createElement("button");
    remove.className = "remove";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => KoufukuCart.remove(line.id));
    li.append(info, qty, price, remove);
    ul.appendChild(li);
  }
  $("empty").hidden = lines.length > 0;
  $("pickup-panel").hidden = lines.length === 0;
}

// ---------- step 2: pickup time ----------
// Slots every 15 minutes from the earliest ready time until closing.
// If the store is closed or it's too late today, offer tomorrow morning.
function pickupSlots(prep) {
  const now = new Date();
  let start = new Date(now.getTime() + prep * 60000);
  const open = new Date(now); open.setHours(HOURS.open, 0, 0, 0);
  const close = new Date(now); close.setHours(HOURS.close, 0, 0, 0);
  if (start < open) start = new Date(open.getTime() + prep * 60000);
  const lastToday = new Date(close.getTime() - SLOT_MINUTES * 60000);
  if (start > lastToday) { // too late: first slots tomorrow
    open.setDate(open.getDate() + 1);
    close.setDate(close.getDate() + 1);
    start = new Date(open.getTime() + prep * 60000);
  }
  // round up to the next quarter hour
  const m = start.getMinutes();
  start.setMinutes(Math.ceil(m / SLOT_MINUTES) * SLOT_MINUTES, 0, 0);
  const slots = [];
  for (let t = new Date(start); t <= new Date(close.getTime() - SLOT_MINUTES * 60000) && slots.length < 12; t = new Date(t.getTime() + SLOT_MINUTES * 60000)) {
    slots.push(t);
  }
  return slots;
}

function renderSlots() {
  const lines = KoufukuCart.getLines();
  if (!lines.length) return;
  const prep = prepMinutes(lines);
  const slots = pickupSlots(prep);
  const first = slots[0];
  $("hours").textContent = `${HOURS.open} AM – ${HOURS.close - 12} PM`;
  $("ready-note").textContent =
    `${prep === 20 ? "Bento is cooked to order and takes" : "Shelf items take"} about ${prep} minutes to get ready. ` +
    `Earliest pickup: ${dayWord(first)}, ${time(first)}.`;

  // keep the chosen time if it's still available, otherwise suggest the earliest
  if (!slots.some(s => s.toISOString() === chosenSlot)) chosenSlot = first.toISOString();

  const box = $("slots");
  box.innerHTML = "";
  slots.forEach((s, i) => {
    const b = document.createElement("button");
    const on = s.toISOString() === chosenSlot;
    b.className = "slot-btn" + (on ? " on" : "");
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", on);
    b.innerHTML = `<small>${i === 0 ? "Earliest" : dayWord(s)}</small>${time(s)}`;
    b.addEventListener("click", () => { chosenSlot = s.toISOString(); render(); });
    box.appendChild(b);
  });
}

// ---------- summary ----------
function renderSummary() {
  const lines = KoufukuCart.getLines();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  $("sum-items").textContent = count;
  $("sum-total").textContent = money(KoufukuCart.total());
  const when = chosenSlot && new Date(chosenSlot);
  $("sum-time").textContent = lines.length && when ? `${dayWord(when)}, ${time(when)}` : "—";
  $("place").disabled = lines.length === 0;
}

function render() {
  renderLines();
  renderSlots();
  renderSummary();
}

// ---------- place the order ----------
$("place").addEventListener("click", () => {
  const lines = KoufukuCart.getLines();
  const name = $("pickup-name").value.trim();
  const phone = $("pickup-phone").value.trim();
  const msg = $("msg");
  if (!lines.length) return;
  if (!name) { // edge case: no name, so the counter can't find the order
    msg.textContent = "Please add a name for pickup.";
    $("pickup-name").focus();
    return;
  }
  if (phone && phone.replace(/\D/g, "").length !== 10) { // edge case: phone typo
    msg.textContent = "That phone number doesn't look right. Use 10 digits, or leave it empty.";
    $("pickup-phone").focus();
    return;
  }
  msg.textContent = "";
  const order = {
    no: "K-" + Math.floor(1000 + Math.random() * 9000),
    name,
    phone,
    when: chosenSlot,
    lines: lines.map(({ name, detail, price, qty, look }) => ({ name, detail, price, qty, look })),
    total: KoufukuCart.total(),
    placedAt: Date.now(),
    pickedUp: false,
  };
  saveOrder(order);
  KoufukuCart.clear();
  showStatus(order);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- order status ----------
// DEMO SPEED: received → preparing after 4 s → ready after 14 s.
const STEPS = ["received", "preparing", "ready", "picked"];
let statusTimer = null;

function currentStep(order) {
  if (order.pickedUp) return "picked";
  const s = (Date.now() - order.placedAt) / 1000;
  if (s < 4) return "received";
  if (s < 14) return "preparing";
  return "ready";
}

function showStatus(order) {
  $("checkout").hidden = true;
  $("status").hidden = false;
  const when = new Date(order.when);
  const holdUntil = new Date(when.getTime() + 30 * 60000);
  $("order-no").textContent = order.no;
  $("pickup-when").textContent = `${dayWord(when)}, ${time(when)}`;
  $("pickup-who").textContent = order.name;
  $("pickup-no").textContent = order.no;

  const ul = $("order-lines");
  ul.innerHTML = "";
  for (const l of order.lines) {
    const li = document.createElement("li");
    li.appendChild(thumb(l.look));
    const info = document.createElement("div");
    info.className = "info";
    info.innerHTML = "<strong></strong><small></small>";
    info.querySelector("strong").textContent = `${l.name} × ${l.qty}`;
    info.querySelector("small").textContent = l.detail || "";
    const price = document.createElement("span");
    price.className = "line-price";
    price.textContent = money(l.price * l.qty);
    li.append(info, price);
    ul.appendChild(li);
  }
  $("order-total").textContent = money(order.total);

  const update = () => {
    const step = currentStep(order);
    const idx = STEPS.indexOf(step);
    document.querySelectorAll("#tracker li").forEach((li, i) => {
      li.className = i < idx ? "done" : i === idx ? "now" : "";
    });
    const texts = {
      received: ["We got your order", "Koufuku is starting on it now."],
      preparing: ["Your order is being prepared", `正在准备中 · It will be ready by ${time(when)}.`],
      ready: ["Ready for pickup!", `可以来取啦 · Come to the counter any time before ${time(holdUntil)}.` +
        (order.phone ? ` We'd text ${order.phone} now (simulated).` : "")],
      picked: ["Enjoy your meal!", "Thanks for shopping at Koufuku 幸福."],
    };
    $("status-title").textContent = texts[step][0];
    $("status-sub").textContent = texts[step][1];
    $("picked-up").hidden = step === "picked";
    $("new-order").hidden = step !== "picked";
    if (step === "picked") clearInterval(statusTimer);
  };
  update();
  clearInterval(statusTimer);
  statusTimer = setInterval(update, 1000);

  $("picked-up").onclick = () => { order.pickedUp = true; saveOrder(order); update(); };
}

$("new-order").addEventListener("click", () => {
  try { localStorage.removeItem(ORDER_KEY); } catch { /* nothing saved */ }
  $("status").hidden = true;
  $("checkout").hidden = false;
  render();
});

// ---------- start ----------
KoufukuCart.onChange(render);
const saved = loadOrder();
if (saved && !saved.pickedUp) showStatus(saved);
else render();
