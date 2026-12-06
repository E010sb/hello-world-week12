// cart.js: one cart shared by every page (homepage shelf + Bento page).
// SIMULATED checkout: no payment is taken and nothing is sent to the store.
// The cart is saved in this browser (localStorage) so it survives moving
// between pages; it never leaves the visitor's computer.

const KoufukuCart = (() => {
  const KEY = "koufuku-cart-v1";
  let lines = load(); // [{ id, name, detail, price, qty }]

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* private mode: cart still works on this page */ }
  }

  const money = n => `$${n.toFixed(2)}`;
  const $ = id => document.getElementById(id);

  // The cart panel and toast are added to every page from here
  function inject() {
    document.body.insertAdjacentHTML("beforeend", `
      <aside id="cart" class="card cart" hidden aria-label="Your pickup order">
        <button class="card-close" id="cart-close" aria-label="Close cart">×</button>
        <p class="card-kind">Order online · pick up in store</p>
        <h2>Your pickup order</h2>
        <p id="cart-empty">Your cart is empty. Pick something from the shelf or build a bento.</p>
        <ul id="cart-lines" class="cart-lines"></ul>
        <div id="cart-checkout">
          <p class="cart-total">Total <span id="cart-total">$0.00</span></p>
          <label for="pickup-time">Pickup time (sample times)</label>
          <select id="pickup-time">
            <option value="">Choose a time</option>
            <option>Today 12:00 PM</option>
            <option>Today 12:30 PM</option>
            <option>Today 1:00 PM</option>
            <option>Today 6:00 PM</option>
          </select>
          <p id="cart-msg" class="cart-msg" role="status"></p>
          <button class="card-add" id="place-order">Place pickup order</button>
          <p class="cart-note">Simulated checkout: no payment is taken and nothing is sent to the store.</p>
        </div>
        <p id="cart-done" class="cart-done" hidden></p>
      </aside>
      <p id="toast" class="toast" role="status" hidden></p>`);
    $("cart-btn").addEventListener("click", open);
    $("cart-close").addEventListener("click", close);
    $("place-order").addEventListener("click", placeOrder);
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    updateCount();
  }

  function add(item) {
    const line = lines.find(l => l.id === item.id);
    if (line) line.qty += 1;
    else lines.push({ ...item, qty: 1 });
    save();
    updateCount();
    toast(`Added ${item.name}`);
  }

  function changeQty(id, delta) {
    const line = lines.find(l => l.id === id);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) lines = lines.filter(l => l !== line);
    save();
    updateCount();
    render();
  }

  function updateCount() {
    $("cart-count").textContent = lines.reduce((n, l) => n + l.qty, 0);
  }

  function open() {
    document.dispatchEvent(new Event("koufuku:cart-open")); // pages close their own popups
    $("cart-done").hidden = true;
    $("cart-msg").textContent = "";
    render();
    $("cart").hidden = false;
  }

  function close() {
    $("cart").hidden = true;
  }

  function render() {
    const ul = $("cart-lines");
    ul.innerHTML = "";
    let total = 0;
    for (const line of lines) {
      total += line.price * line.qty;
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
    const empty = lines.length === 0;
    $("cart-empty").hidden = !empty;
    $("cart-checkout").hidden = empty;
    $("cart-total").textContent = money(total);
  }

  function placeOrder() {
    const time = $("pickup-time").value;
    if (lines.length === 0) return;
    if (!time) { // edge case: no pickup time chosen
      $("cart-msg").textContent = "Please choose a pickup time first.";
      return;
    }
    $("cart-msg").textContent = "";
    lines = [];
    save();
    updateCount();
    render();
    $("cart-empty").hidden = true;
    $("cart-done").textContent = `Order placed for ${time} (simulated: nothing was sent and nothing was charged).`;
    $("cart-done").hidden = false;
    $("pickup-time").value = "";
  }

  let toastTimer = null;
  function toast(text) {
    const t = $("toast");
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 1600);
  }

  inject();
  return { add, open, close, toast, money };
})();
