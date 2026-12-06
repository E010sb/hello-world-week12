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
  // Phones get fewer products so the pile doesn't overflow the small screen
  const shown = width < 600 ? PRODUCTS.filter((_, i) => i % 2 === 0) : PRODUCTS;
  spawnQueue = [...shown].sort((a, b) => (a.kind === "bento" ? -1 : 1));
  spawnQueue.forEach((p, i) => setTimeout(() => addItem(p), 180 * i));

  buildProductList();
  document.getElementById("card-close").addEventListener("click", hideCard);
  document.getElementById("card-add").addEventListener("click", () => {
    const p = currentProduct;
    if (p && !p.soldOut) KoufukuCart.add({
      id: "shelf:" + p.name, name: p.name, price: p.sale, detail: "Today's deal",
      look: { name: p.name, kind: p.kind, color: p.color, w: p.w, h: p.h }, // to draw it on the cart page
    });
  });
  document.addEventListener("koufuku:cart-open", hideCard);
  document.addEventListener("keydown", e => { if (e.key === "Escape") hideCard(); });
}

function scaleFactor() {
  // Big products so the pile fills the lower half of the screen
  return constrain(width / 1000, 0.6, 1.35);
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
  items.push({ body, product, w, h, open: 0, isOpen: false, art: makeArt(product, w, h) });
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
  if (over && !grab) drawHoverTag(over);

  if (grab) grab.constraint.pointA = { x: mouseX, y: mouseY };
}

function drawItem(it) {
  const { body, product, w, h, art } = it;
  // Ease the lid toward open (1) or closed (0) a little every frame
  it.open = lerp(it.open || 0, it.isOpen ? 1 : 0, 0.15);
  const ctx = drawingContext; // draw the pre-made illustration canvases directly

  push();
  translate(body.position.x, body.position.y);
  rotate(body.angle);

  if (art.still) {
    ctx.drawImage(art.still, -w / 2, -h / 2, w, h);
  } else {
    // Bento: crossfade from frosted (closed) to clear (open) food...
    ctx.globalAlpha = 1 - it.open;
    ctx.drawImage(art.frosted, -w / 2, -h / 2, w, h);
    ctx.globalAlpha = it.open;
    ctx.drawImage(art.clear, -w / 2, -h / 2, w, h);
    ctx.globalAlpha = 1;
    // ...while the lid lifts up and tips back
    translate(0, -it.open * h * 0.55);
    rotate(-it.open * 0.25);
    ctx.drawImage(art.lid, -w / 2, -h / 2, w, h * 0.32);
  }
  pop();
}

// Name tag next to the cursor, since the illustrations have no printed labels
function drawHoverTag(it) {
  const label = it.product.name + (it.product.soldOut ? " · sold out" : "");
  push();
  textFont("Arial");
  textStyle(BOLD);
  textSize(13);
  const tw = textWidth(label) + 20;
  const x = constrain(mouseX + 14, 8, width - tw - 8);
  const y = mouseY - 34;
  noStroke();
  fill("#2b1d14");
  rect(x, y, tw, 24, 12);
  fill("#fff6d6");
  textAlign(LEFT, CENTER);
  text(label, x + 10, y + 12);
  pop();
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
  if (!it) { hideCard(); return; } // tapping the empty background closes the card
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
  // The first time this press moves far enough, it's a drag, not a tap:
  // close any open card so it doesn't stay behind while you play with the shelf.
  if (!grab.dragging && dist(mouseX, mouseY, grab.startX, grab.startY) > TAP_MOVE) {
    grab.dragging = true;
    hideCard();
    if (!hasDragged) {
      hasDragged = true;
      document.getElementById("hint").classList.add("gone");
    }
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

let currentProduct = null;

function showCard(product) {
  currentProduct = product;
  KoufukuCart.close();
  const money = KoufukuCart.money;
  const off = Math.round((1 - product.sale / product.price) * 100);
  // Red SALE badge, the old price struck through, the new price in red
  const priceEl = document.getElementById("card-price");
  priceEl.innerHTML = "";
  const badge = document.createElement("span");
  badge.className = "sale-badge";
  badge.textContent = `SALE −${off}%`;
  const was = document.createElement("s");
  was.className = "was";
  was.textContent = money(product.price);
  was.setAttribute("aria-label", `was ${money(product.price)}`);
  const now = document.createElement("strong");
  now.className = "now";
  now.textContent = money(product.sale);
  priceEl.append(badge, was, now);

  const add = document.getElementById("card-add");
  if (product.soldOut) {
    add.disabled = true;
    add.textContent = "Sold out today (sample)";
  } else {
    add.disabled = false;
    add.textContent = "Add to cart";
  }
  document.getElementById("card-kind").textContent =
    product.kind === "bento" ? "Bento · today's deal" : "Market · today's deal";
  document.getElementById("card-name").textContent = product.name;
  document.getElementById("card-line").textContent = product.line;
  document.getElementById("card-link").hidden = product.kind !== "bento";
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
