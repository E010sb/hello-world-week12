// cart.js: one cart shared by every page.
// Pages add items with KoufukuCart.add(); the Cart button opens a quick
// view (a drawer) with a link to the full checkout page, cart.html.
// SIMULATED: the cart and orders are saved only in this browser
// (localStorage). Nothing is sent to the store and nothing is charged.

const KoufukuCart = (() => {
  const KEY = "koufuku-cart-v1";
  let lines = load(KEY, []); // [{ id, name, detail, price, qty, look }]
  const listeners = [];

  function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function store(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: still works on this page */ }
  }
  function changed() {
    store(KEY, lines);
    updateCount();
    listeners.forEach(fn => fn(lines));
  }

  const money = n => `$${n.toFixed(2)}`;
  const $ = id => document.getElementById(id);
  const onCartPage = document.body.dataset.page === "cart";

  // ---------- public API ----------
  function add(item) {
    const line = lines.find(l => l.id === item.id);
    if (line) line.qty += 1;
    else lines.push({ ...item, qty: 1 });
    changed();
    toast(`Added ${item.name}`);
  }
  function changeQty(id, delta) {
    const line = lines.find(l => l.id === id);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) lines = lines.filter(l => l !== line);
    changed();
  }
  function remove(id) {
    lines = lines.filter(l => l.id !== id);
    changed();
  }
  function clear() {
    lines = [];
    changed();
  }
  const getLines = () => lines;
  const total = () => lines.reduce((n, l) => n + l.price * l.qty, 0);
  const onChange = fn => listeners.push(fn);

  // ---------- quick view drawer (every page except the cart page) ----------
  function inject() {
    document.body.insertAdjacentHTML("beforeend", `
      <aside id="cart" class="card cart" hidden aria-label="Your cart">
        <button class="card-close" id="cart-close" aria-label="Close cart">×</button>
        <p class="card-kind">Pickup only · 到店自取</p>
        <h2>Your cart</h2>
        <p id="cart-empty">Your cart is empty. Pick something from the shelf or build a bento.</p>
        <ul id="cart-lines" class="cart-lines"></ul>
        <div id="cart-checkout">
          <p class="cart-total">Total <span id="cart-total">$0.00</span></p>
          <a class="card-add as-link" href="cart.html">Checkout · choose pickup time</a>
        </div>
      </aside>
      <p id="toast" class="toast" role="status" hidden></p>`);
    $("cart-close").addEventListener("click", close);
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    onChange(() => { if (!$("cart").hidden) renderDrawer(); });
  }

  function open() {
    document.dispatchEvent(new Event("koufuku:cart-open")); // pages close their own popups
    renderDrawer();
    $("cart").hidden = false;
  }
  function close() {
    if ($("cart")) $("cart").hidden = true;
  }

  function renderDrawer() {
    const ul = $("cart-lines");
    ul.innerHTML = "";
    for (const line of lines) {
      const li = document.createElement("li");
      const text = document.createElement("span");
      text.className = "name";
      text.textContent = `${line.name} × ${line.qty} · ${money(line.price * line.qty)}`;
      if (line.detail) {
        const small = document.createElement("small");
        small.textContent = line.detail;
        text.appendChild(small);
      }
      const minus = document.createElement("button");
      minus.textContent = "−";
      minus.setAttribute("aria-label", `One less ${line.name}`);
      minus.addEventListener("click", () => changeQty(line.id, -1));
      const plus = document.createElement("button");
      plus.textContent = "+";
      plus.setAttribute("aria-label", `One more ${line.name}`);
      plus.addEventListener("click", () => changeQty(line.id, 1));
      li.append(text, minus, plus);
      ul.appendChild(li);
    }
    $("cart-empty").hidden = lines.length > 0;
    $("cart-checkout").hidden = lines.length === 0;
    $("cart-total").textContent = money(total());
  }

  function updateCount() {
    const el = $("cart-count");
    if (el) el.textContent = lines.reduce((n, l) => n + l.qty, 0);
  }

  let toastTimer = null;
  function toast(text) {
    let t = $("toast");
    if (!t) {
      document.body.insertAdjacentHTML("beforeend", `<p id="toast" class="toast" role="status" hidden></p>`);
      t = $("toast");
    }
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 1800);
  }

  if (!onCartPage) {
    inject();
    $("cart-btn").addEventListener("click", open);
  }
  updateCount();

  return { add, changeQty, remove, clear, getLines, total, onChange, open, close, toast, money };
})();
