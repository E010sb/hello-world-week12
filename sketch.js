// Koufuku Happiness Shelf: homepage prototype
// p5.js draws everything; Matter.js handles gravity, collisions and dragging.

const { Engine, Bodies, Body, Composite, Constraint, Query } = Matter;

let engine;
let items = [];        // { body, product }
let walls = [];
let grab = null;       // { constraint, item, startX, startY, startTime }
let spawnQueue = [];
let hasDragged = false;

const FLOOR_GAP = 36;  // leave room for the footer
const TAP_MOVE = 6;    // px: less movement than this = a tap, not a drag
const TAP_TIME = 300;  // ms
const MAX_SPEED = 35;  // stops fast throws from passing through walls

function setup() {
  const c = createCanvas(windowWidth, windowHeight);
  c.parent("shelf");
  textFont("Arial");

  engine = Engine.create();
  engine.gravity.y = 1;
  buildWalls();

  // Drop products in one at a time, bento boxes first so snacks land on top
  spawnQueue = [...PRODUCTS].sort((a, b) => (a.kind === "bento" ? -1 : 1));
  spawnQueue.forEach((p, i) => setTimeout(() => addItem(p), 250 * i));

  buildProductList();
  document.getElementById("card-close").addEventListener("click", hideCard);
  setupCart();
  document.addEventListener("keydown", e => { if (e.key === "Escape") { hideCard(); closeCart(); } });
}

function scaleFactor() {
  // Bigger than before so the pile fills more of the screen
  return constrain(width / 1100, 0.55, 1.25);
}

function buildWalls() {
  walls.forEach(w => Composite.remove(engine.world, w));
  const t = 200; // thick walls are harder to pass through
  const opts = { isStatic: true, friction: 0.8 };
  walls = [
    Bodies.rectangle(width / 2, height - FLOOR_GAP + t / 2, width * 2, t, opts), // floor
    Bodies.rectangle(-t / 2, height / 2, t, height * 4, opts),                    // left
    Bodies.rectangle(width + t / 2, height / 2, t, height * 4, opts),             // right
  ];
  Composite.add(engine.world, walls);
}

function addItem(product) {
  const s = scaleFactor();
  const w = product.w * s;
  const h = product.h * s;
  const x = random(w, width - w);
  const y = -h - random(50, 200);
  const body = Bodies.rectangle(x, y, w, h, {
    chamfer: { radius: 10 * s },
    density: product.kind === "bento" ? 0.004 : 0.001, // bento feels heavier
    friction: 0.6,
    restitution: product.kind === "bento" ? 0.05 : 0.3, // snacks bounce more
  });
  Body.setAngle(body, random(-0.3, 0.3));
  Composite.add(engine.world, body);
  items.push({ body, product, w, h, open: 0, isOpen: false });
}

function draw() {
  clear();
  limitSpeed();
  Engine.update(engine, 1000 / 60);
  respawnLostItems();

  // Draw an open bento last so its contents aren't hidden under other items
  for (const it of items) if (!it.isOpen && it.open < 0.05) drawItem(it);
  for (const it of items) if (it.isOpen || it.open >= 0.05) drawItem(it);

  // Cursor feedback
  const over = itemAt(mouseX, mouseY);
  cursor(grab ? "grabbing" : over ? "grab" : "default");

  if (grab) grab.constraint.pointA = { x: mouseX, y: mouseY };
}

function drawItem(it) {
  const { body, product, w, h } = it;
  // Ease the lid toward open (1) or closed (0) a little every frame
  it.open = lerp(it.open || 0, it.isOpen ? 1 : 0, 0.15);

  push();
  translate(body.position.x, body.position.y);
  rotate(body.angle);
  rectMode(CENTER);
  stroke("#2b1d14");
  strokeWeight(2);

  if (product.kind === "bento") {
    if (it.open > 0.02) drawBentoInside(w, h);
    // The lid lifts up and away as the box opens
    translate(0, -it.open * h * 0.85);
    fill(product.color);
    rect(0, 0, w, h, 10);
    // Lid line and a label band, so bento boxes read differently from snacks
    line(-w / 2, -h / 4, w / 2, -h / 4);
    noStroke();
    fill("#fff6d6");
    rect(0, h / 8, w * 0.8, h * 0.35, 6);
    fill("#2b1d14");
  } else {
    fill(product.color);
    rect(0, 0, w, h, 10);
    noStroke();
    fill("#fff6d6");
  }

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(constrain(min(w, h) * 0.16, 9, 17));
  const label = product.name;
  const tall = h > w * 1.3; // tall packages get sideways text
  const textY = !tall && product.kind === "bento" ? h / 8 : 0;
  translate(0, textY);
  if (tall) rotate(-HALF_PI);
  // Never draw a label upside down: if the item has turned past 90°,
  // spin the text half a turn so it still reads from left to right.
  if (isUpsideDown(body.angle + (tall ? -HALF_PI : 0))) rotate(PI);
  if (tall) text(label, 0, 0, h * 0.9, w * 0.9);
  else text(label, 0, 0, w * 0.85, h * 0.8);
  pop();
}

// What you see when a bento box is open.
// STAND-IN: generic compartments, not the store's real dishes.
function drawBentoInside(w, h) {
  fill("#2b1d14");
  rect(0, 0, w, h, 10);                                   // tray
  stroke("#2b1d14");
  strokeWeight(1.5);
  fill("#fffaf0");
  rect(-w * 0.22, 0, w * 0.42, h * 0.78, 6);              // rice
  noStroke();
  fill("#c0392b");
  circle(-w * 0.22, 0, min(w, h) * 0.14);                 // pickled plum
  stroke("#2b1d14");
  fill("#d98b3a");
  rect(w * 0.21, -h * 0.2, w * 0.4, h * 0.36, 6);         // main dish
  fill("#6aa84f");
  rect(w * 0.105, h * 0.2, w * 0.19, h * 0.34, 6);        // greens
  fill("#f1c232");
  rect(w * 0.315, h * 0.2, w * 0.19, h * 0.34, 6);        // egg
}

function isUpsideDown(angle) {
  const a = Math.atan2(Math.sin(angle), Math.cos(angle)); // wrap to -PI..PI
  return Math.abs(a) > HALF_PI;
}

// ---------- dragging and tapping ----------

function itemAt(x, y) {
  const found = Query.point(items.map(i => i.body), { x, y });
  if (!found.length) return null;
  // the most recently added body is drawn on top, so pick the last match
  return items.filter(i => found.includes(i.body)).pop();
}

function mousePressed(event) {
  // Ignore clicks on the card, cart and menu that sit on top of the shelf
  if (event && event.target && event.target.tagName !== "CANVAS") return;
  const it = itemAt(mouseX, mouseY);
  if (!it) return;
  const local = Matter.Vector.rotate(
    { x: mouseX - it.body.position.x, y: mouseY - it.body.position.y },
    -it.body.angle
  );
  const constraint = Constraint.create({
    pointA: { x: mouseX, y: mouseY },
    bodyB: it.body,
    pointB: local,
    stiffness: 0.2,
    damping: 0.1,
    length: 0,
  });
  Composite.add(engine.world, constraint);
  grab = { constraint, item: it, startX: mouseX, startY: mouseY, startTime: millis() };
  return false; // stop the page from scrolling on touch
}

function mouseDragged() {
  if (!grab) return;
  if (!hasDragged && dist(mouseX, mouseY, grab.startX, grab.startY) > TAP_MOVE) {
    hasDragged = true;
    document.getElementById("hint").classList.add("gone");
  }
  return false;
}

function mouseReleased() {
  if (!grab) return;
  Composite.remove(engine.world, grab.constraint);
  const moved = dist(mouseX, mouseY, grab.startX, grab.startY);
  const quick = millis() - grab.startTime < TAP_TIME;
  if (moved < TAP_MOVE && quick) openItem(grab.item);
  grab = null;
  return false;
}

// ---------- edge cases ----------

function limitSpeed() {
  for (const { body } of items) {
    const v = body.velocity;
    const speed = Math.hypot(v.x, v.y);
    if (speed > MAX_SPEED) {
      Body.setVelocity(body, { x: (v.x / speed) * MAX_SPEED, y: (v.y / speed) * MAX_SPEED });
    }
  }
}

// If something is thrown off the screen anyway, drop it back in from the top.
function respawnLostItems() {
  for (const it of items) {
    const p = it.body.position;
    const lost = p.y > height + 300 || p.x < -300 || p.x > width + 300 || p.y < -2000;
    if (lost && (!grab || grab.item !== it)) {
      Body.setPosition(it.body, { x: random(it.w, width - it.w), y: -it.h });
      Body.setVelocity(it.body, { x: 0, y: 0 });
      Body.setAngularVelocity(it.body, 0);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  buildWalls();
  // Keep everything inside the new width
  for (const it of items) {
    const x = constrain(it.body.position.x, it.w / 2, width - it.w / 2);
    Body.setPosition(it.body, { x, y: Math.min(it.body.position.y, height - FLOOR_GAP - it.h) });
  }
}

// ---------- info card and accessible list ----------

// Tapping opens the info card; a bento box also opens its lid.
function openItem(it) {
  for (const other of items) other.isOpen = false;
  if (it.product.kind === "bento") it.isOpen = true;
  showCard(it.product);
}

function showCard(product) {
  currentProduct = product;
  document.getElementById("cart").hidden = true;
  const add = document.getElementById("card-add");
  if (product.soldOut) {
    add.disabled = true;
    add.textContent = "Sold out today (sample)";
  } else {
    add.disabled = false;
    add.textContent = `Add to cart · $${product.price.toFixed(2)}`;
  }
  document.getElementById("card-kind").textContent =
    product.kind === "bento" ? "Bento · goes to Bento section (planned)" : "Market · goes to Market section (planned)";
  document.getElementById("card-name").textContent = product.name;
  document.getElementById("card-line").textContent = product.line;
  document.getElementById("card").hidden = false;
}

function hideCard() {
  document.getElementById("card").hidden = true;
  for (const it of items) it.isOpen = false; // close any open bento
}

function buildProductList() {
  const ul = document.getElementById("product-list");
  for (const p of PRODUCTS) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.textContent = `${p.name} (${p.kind})`;
    btn.addEventListener("click", () => {
      const it = items.find(i => i.product === p);
      if (it) openItem(it); else showCard(p);
    });
    li.appendChild(btn);
    ul.appendChild(li);
  }
}

// ---------- cart: order online, pick up in store ----------
// SIMULATED: the cart lives only in this browser tab. No payment is taken,
// nothing is sent to the store, and a page reload empties it.

let currentProduct = null;
const cart = new Map(); // product name -> { product, qty }

function setupCart() {
  document.getElementById("card-add").addEventListener("click", () => {
    if (currentProduct) addToCart(currentProduct);
  });
  document.getElementById("cart-btn").addEventListener("click", openCart);
  document.getElementById("cart-close").addEventListener("click", closeCart);
  document.getElementById("place-order").addEventListener("click", placeOrder);
}

function addToCart(product) {
  if (product.soldOut) return; // edge case: can't add a sold-out item
  const line = cart.get(product.name) || { product, qty: 0 };
  line.qty += 1;
  cart.set(product.name, line);
  updateCartCount();
  showToast(`Added ${product.name}`);
}

function changeQty(name, delta) {
  const line = cart.get(name);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart.delete(name);
  updateCartCount();
  renderCart();
}

function updateCartCount() {
  let n = 0;
  for (const { qty } of cart.values()) n += qty;
  document.getElementById("cart-count").textContent = n;
}

function openCart() {
  hideCard();
  document.getElementById("cart-done").hidden = true;
  document.getElementById("cart-msg").textContent = "";
  renderCart();
  document.getElementById("cart").hidden = false;
}

function closeCart() {
  document.getElementById("cart").hidden = true;
}

function renderCart() {
  const ul = document.getElementById("cart-lines");
  ul.innerHTML = "";
  let total = 0;
  for (const [name, { product, qty }] of cart) {
    total += product.price * qty;
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.className = "name";
    label.textContent = `${name} × ${qty}`;
    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.setAttribute("aria-label", `One less ${name}`);
    minus.addEventListener("click", () => changeQty(name, -1));
    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.setAttribute("aria-label", `One more ${name}`);
    plus.addEventListener("click", () => changeQty(name, 1));
    li.append(label, minus, plus);
    ul.appendChild(li);
  }
  const empty = cart.size === 0;
  document.getElementById("cart-empty").hidden = !empty;
  document.getElementById("cart-checkout").hidden = empty;
  document.getElementById("cart-total").textContent = `$${total.toFixed(2)}`;
}

function placeOrder() {
  const time = document.getElementById("pickup-time").value;
  const msg = document.getElementById("cart-msg");
  if (cart.size === 0) return;
  if (!time) { // edge case: no pickup time chosen
    msg.textContent = "Please choose a pickup time first.";
    return;
  }
  msg.textContent = "";
  cart.clear();
  updateCartCount();
  renderCart();
  document.getElementById("cart-empty").hidden = true;
  const done = document.getElementById("cart-done");
  done.textContent = `Order placed for ${time} (simulated: nothing was sent and nothing was charged).`;
  done.hidden = false;
  document.getElementById("pickup-time").value = "";
}

let toastTimer = null;
function showToast(text) {
  const t = document.getElementById("toast");
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 1600);
}
