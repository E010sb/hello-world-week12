// art.js: original product illustrations drawn in code.
// Style direction (not copied): saturated flat color, soft gradients,
// grain texture, frosted translucent bento boxes. See README "Credits".
//
// Each product gets its picture drawn once into an offscreen canvas
// (makeArt), then sketch.js stamps that canvas onto its physics body.

const ART_RES = 2; // draw at 2x for sharp edges on retina screens

// One shared noise tile for the grain texture
const GRAIN = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 200;
  const g = c.getContext("2d");
  const d = g.createImageData(200, 200);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = Math.random() * 255;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    d.data[i + 3] = Math.random() * 55;
  }
  g.putImageData(d, 0, 0);
  return c;
})();

function newCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.ceil(w * ART_RES);
  c.height = Math.ceil(h * ART_RES);
  const g = c.getContext("2d");
  g.scale(ART_RES, ART_RES);
  return { c, g };
}

// ---------- small drawing helpers ----------

function lin(g, x0, y0, x1, y1, stops) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((col, i) => gr.addColorStop(i / (stops.length - 1), col));
  return gr;
}

function rad(g, x, y, r, inner, outer) {
  const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  gr.addColorStop(0, inner);
  gr.addColorStop(1, outer);
  return gr;
}

function rrect(g, x, y, w, h, r, fill) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fillStyle = fill;
  g.fill();
}

function ellipseFill(g, x, y, rx, ry, rot, fill) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}

// Grain only where something is already drawn
function grain(g, w, h) {
  g.save();
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = g.createPattern(GRAIN, "repeat");
  g.fillRect(0, 0, w, h);
  g.restore();
}

// A soft white sheen down the left side, like light on plastic
function sheen(g, x, y, w, h) {
  g.save();
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = lin(g, x, 0, x + w * 0.35, 0, ["rgba(255,255,255,0.45)", "rgba(255,255,255,0)"]);
  g.fillRect(x, y, w * 0.35, h);
  g.restore();
}

// Snack bag with crimped ends (vertical = crimps top and bottom)
function bag(g, w, h, top, bottom, vertical = true) {
  rrect(g, 0, 0, w, h, Math.min(w, h) * 0.12, lin(g, 0, 0, vertical ? 0 : w, vertical ? h : 0, [top, bottom]));
  g.save();
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = "rgba(0,0,0,0.18)";
  if (vertical) {
    g.fillRect(0, 0, w, h * 0.07);
    g.fillRect(0, h * 0.93, w, h * 0.07);
  } else {
    g.fillRect(0, 0, w * 0.08, h);
    g.fillRect(w * 0.92, 0, w * 0.08, h);
  }
  g.restore();
}

// ---------- the products ----------

const ART = {
  "Matcha Kit Kat"(g, w, h) {
    bag(g, w, h, "#b6e37a", "#3d8b3d", false);
    // a wafer bar seen through a window in the wrapper
    rrect(g, w * 0.2, h * 0.28, w * 0.6, h * 0.44, h * 0.1, lin(g, 0, h * 0.28, 0, h * 0.72, ["#e9f7d0", "#9fd174"]));
    for (let i = 1; i < 4; i++) {
      g.fillStyle = "rgba(60,110,40,0.35)";
      g.fillRect(w * 0.2 + (w * 0.6 * i) / 4 - 1, h * 0.3, 2, h * 0.4);
    }
    sheen(g, 0, 0, w, h);
  },

  "Mango Hi-Chew"(g, w, h) {
    bag(g, w, h, "#ffe066", "#ff8a00");
    ellipseFill(g, w * 0.5, h * 0.55, w * 0.32, h * 0.17, -0.4, rad(g, w * 0.5, h * 0.55, w * 0.4, "#fff3a0", "#ff9f1c"));
    ellipseFill(g, w * 0.62, h * 0.38, w * 0.12, h * 0.04, -0.8, "#3fa34d"); // leaf
    sheen(g, 0, 0, w, h);
  },

  "Spicy Shrimp Chips"(g, w, h) {
    bag(g, w, h, "#ff8a5c", "#c0262d");
    // a curled shrimp
    g.save();
    g.lineCap = "round";
    g.lineWidth = w * 0.16;
    g.strokeStyle = lin(g, w * 0.3, h * 0.35, w * 0.7, h * 0.65, ["#ffd3c4", "#ff6a3d"]);
    g.beginPath();
    g.arc(w * 0.5, h * 0.48, w * 0.2, -0.6, Math.PI * 1.3);
    g.stroke();
    g.restore();
    // chips
    ellipseFill(g, w * 0.32, h * 0.76, w * 0.17, h * 0.06, 0.3, lin(g, 0, h * 0.7, 0, h * 0.82, ["#fff1b8", "#f0c35a"]));
    ellipseFill(g, w * 0.66, h * 0.78, w * 0.15, h * 0.05, -0.4, lin(g, 0, h * 0.73, 0, h * 0.83, ["#fff1b8", "#e8b04a"]));
    sheen(g, 0, 0, w, h);
  },

  "Sriracha Popcorn"(g, w, h) {
    bag(g, w, h, "#ff4d4d", "#7d1420");
    const pts = [[0.3, 0.62], [0.5, 0.56], [0.7, 0.62], [0.38, 0.76], [0.62, 0.76], [0.5, 0.7], [0.25, 0.8], [0.75, 0.8]];
    for (const [x, y] of pts) {
      const r = w * 0.13;
      g.beginPath();
      g.arc(w * x, h * y, r, 0, Math.PI * 2);
      g.fillStyle = rad(g, w * x, h * y, r, "#fffaf0", "#f2c46d");
      g.fill();
    }
    // sauce drops
    ellipseFill(g, w * 0.32, h * 0.3, w * 0.05, h * 0.035, 0, "#ffd0c7");
    ellipseFill(g, w * 0.62, h * 0.26, w * 0.07, h * 0.045, 0, "#ffd0c7");
    sheen(g, 0, 0, w, h);
  },

  "Melon Soda"(g, w, h) {
    // bottle silhouette
    g.beginPath();
    g.moveTo(w * 0.36, h * 0.08);
    g.lineTo(w * 0.64, h * 0.08);
    g.lineTo(w * 0.64, h * 0.26);
    g.quadraticCurveTo(w * 0.98, h * 0.34, w * 0.96, h * 0.5);
    g.lineTo(w * 0.96, h * 0.94);
    g.quadraticCurveTo(w * 0.96, h, w * 0.86, h);
    g.lineTo(w * 0.14, h);
    g.quadraticCurveTo(w * 0.04, h, w * 0.04, h * 0.94);
    g.lineTo(w * 0.04, h * 0.5);
    g.quadraticCurveTo(w * 0.02, h * 0.34, w * 0.36, h * 0.26);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, ["#d9ffc9", "#58d68d", "#11823b"]);
    g.fill();
    rrect(g, w * 0.32, 0, w * 0.36, h * 0.1, 3, lin(g, 0, 0, 0, h * 0.1, ["#ff6b6b", "#c0392b"])); // cap
    // bubbles
    for (const [x, y, r] of [[0.4, 0.7, 0.07], [0.6, 0.6, 0.05], [0.5, 0.82, 0.06]]) {
      g.beginPath();
      g.arc(w * x, h * y, w * r, 0, Math.PI * 2);
      g.fillStyle = "rgba(255,255,255,0.45)";
      g.fill();
    }
    sheen(g, 0, 0, w, h);
  },

  Onigiri(g, w, h) {
    g.beginPath();
    g.moveTo(w * 0.5, h * 0.02);
    g.quadraticCurveTo(w * 0.62, h * 0.02, w * 0.98, h * 0.82);
    g.quadraticCurveTo(w, h, w * 0.82, h);
    g.lineTo(w * 0.18, h);
    g.quadraticCurveTo(0, h, w * 0.02, h * 0.82);
    g.quadraticCurveTo(w * 0.38, h * 0.02, w * 0.5, h * 0.02);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, ["#ffffff", "#e7e1d3"]);
    g.fill();
    g.save();
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = lin(g, 0, h * 0.55, 0, h, ["#2c3e50", "#0f1a1f"]); // nori
    g.fillRect(w * 0.3, h * 0.55, w * 0.4, h * 0.45);
    g.restore();
    for (const [x, y] of [[0.42, 0.35], [0.55, 0.28], [0.6, 0.42]]) {
      ellipseFill(g, w * x, h * y, 1.6, 1, 0.5, "#c9b88f"); // sesame
    }
  },

  Pocky(g, w, h) {
    // sticks poking out of the top
    for (let i = 0; i < 4; i++) {
      const x = w * (0.18 + i * 0.2);
      rrect(g, x, h * 0.02 + (i % 2) * h * 0.03, w * 0.12, h * 0.3, w * 0.06, "#e9bd77");
      rrect(g, x, h * 0.12 + (i % 2) * h * 0.03, w * 0.12, h * 0.2, w * 0.06, "#6b3a22");
    }
    rrect(g, 0, h * 0.24, w, h * 0.76, w * 0.12, lin(g, 0, h * 0.24, 0, h, ["#ff5a5f", "#a8102a"]));
    sheen(g, 0, h * 0.24, w, h * 0.76);
  },

  Yakult(g, w, h) {
    g.beginPath();
    g.moveTo(w * 0.15, h * 0.16);
    g.lineTo(w * 0.85, h * 0.16);
    g.quadraticCurveTo(w * 0.98, h * 0.3, w * 0.8, h * 0.48);
    g.quadraticCurveTo(w * 0.7, h * 0.56, w * 0.92, h * 0.7);
    g.lineTo(w * 0.92, h * 0.94);
    g.quadraticCurveTo(w * 0.92, h, w * 0.8, h);
    g.lineTo(w * 0.2, h);
    g.quadraticCurveTo(w * 0.08, h, w * 0.08, h * 0.94);
    g.lineTo(w * 0.08, h * 0.7);
    g.quadraticCurveTo(w * 0.3, h * 0.56, w * 0.2, h * 0.48);
    g.quadraticCurveTo(w * 0.02, h * 0.3, w * 0.15, h * 0.16);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, ["#ffffff", "#ffd6e0", "#f7a1b8"]);
    g.fill();
    rrect(g, w * 0.12, 0, w * 0.76, h * 0.18, 4, lin(g, 0, 0, 0, h * 0.18, ["#ff5c8a", "#d6336c"]));
    sheen(g, 0, 0, w, h);
  },

  "Cup Ramen"(g, w, h) {
    g.beginPath();
    g.moveTo(w * 0.04, h * 0.14);
    g.lineTo(w * 0.96, h * 0.14);
    g.lineTo(w * 0.84, h);
    g.lineTo(w * 0.16, h);
    g.closePath();
    g.fillStyle = lin(g, 0, h * 0.14, 0, h, ["#fffaf0", "#ffd59e"]);
    g.fill();
    g.save();
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = lin(g, 0, 0, w, 0, ["#ff6b4a", "#e03131"]);
    g.fillRect(0, h * 0.42, w, h * 0.22); // red band
    g.restore();
    rrect(g, 0, h * 0.06, w, h * 0.12, 4, lin(g, 0, 0, w, 0, ["#f1f3f5", "#adb5bd", "#f8f9fa"])); // foil lid
    sheen(g, 0, h * 0.14, w, h * 0.86);
  },
  "Daifuku Mochi"(g, w, h) {
    // three soft mochi on a little tray
    rrect(g, 0, h * 0.62, w, h * 0.38, 8, lin(g, 0, h * 0.62, 0, h, ["#ffe3ec", "#f3a6bd"]));
    for (const [x, c1, c2] of [[0.22, "#ffffff", "#f1e3e9"], [0.5, "#ffe0ea", "#f59fbb"], [0.78, "#e9f7d0", "#a9d18e"]]) {
      ellipseFill(g, w * x, h * 0.55, w * 0.17, h * 0.3, 0, rad(g, w * x, h * 0.55, w * 0.2, c1, c2));
    }
  },

  Dorayaki(g, w, h) {
    ellipseFill(g, w * 0.5, h * 0.66, w * 0.48, h * 0.3, 0, lin(g, 0, h * 0.4, 0, h, ["#e8a25a", "#8a4b1c"]));
    rrect(g, w * 0.08, h * 0.42, w * 0.84, h * 0.16, h * 0.08, lin(g, 0, 0, w, 0, ["#5a1f1f", "#7a2e2e"])); // red bean
    ellipseFill(g, w * 0.5, h * 0.34, w * 0.48, h * 0.3, 0, lin(g, 0, 0, 0, h * 0.64, ["#f6c27a", "#b5651d"]));
    ellipseFill(g, w * 0.4, h * 0.26, w * 0.18, h * 0.07, -0.2, "rgba(255,255,255,0.3)");
  },

  "Strawberry Milk"(g, w, h) {
    // carton with a gable top
    g.beginPath();
    g.moveTo(w * 0.05, h * 0.28);
    g.lineTo(w * 0.5, h * 0.06);
    g.lineTo(w * 0.95, h * 0.28);
    g.lineTo(w * 0.95, h);
    g.lineTo(w * 0.05, h);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, ["#fff0f5", "#ffc2d4"]);
    g.fill();
    rrect(g, w * 0.4, 0, w * 0.2, h * 0.1, 2, "#ff8fab"); // spout fold
    // strawberry
    g.beginPath();
    g.moveTo(w * 0.5, h * 0.84);
    g.quadraticCurveTo(w * 0.14, h * 0.6, w * 0.32, h * 0.5);
    g.quadraticCurveTo(w * 0.5, h * 0.44, w * 0.68, h * 0.5);
    g.quadraticCurveTo(w * 0.86, h * 0.6, w * 0.5, h * 0.84);
    g.fillStyle = rad(g, w * 0.5, h * 0.62, w * 0.35, "#ff6b81", "#d6223b");
    g.fill();
    ellipseFill(g, w * 0.5, h * 0.48, w * 0.16, h * 0.04, 0, "#40c057");
    sheen(g, 0, 0, w, h);
  },

  "Soy Sauce"(g, w, h) {
    g.beginPath();
    g.moveTo(w * 0.38, h * 0.1);
    g.lineTo(w * 0.62, h * 0.1);
    g.lineTo(w * 0.62, h * 0.24);
    g.quadraticCurveTo(w, h * 0.3, w * 0.96, h * 0.42);
    g.lineTo(w * 0.96, h * 0.96);
    g.quadraticCurveTo(w * 0.96, h, w * 0.86, h);
    g.lineTo(w * 0.14, h);
    g.quadraticCurveTo(w * 0.04, h, w * 0.04, h * 0.96);
    g.lineTo(w * 0.04, h * 0.42);
    g.quadraticCurveTo(0, h * 0.3, w * 0.38, h * 0.24);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, ["#5c3a2e", "#1a0c08"]);
    g.fill();
    rrect(g, w * 0.34, 0, w * 0.32, h * 0.12, 3, lin(g, 0, 0, 0, h * 0.12, ["#ff6b6b", "#c92a2a"])); // red cap
    rrect(g, w * 0.12, h * 0.5, w * 0.76, h * 0.28, 4, lin(g, 0, 0, w, 0, ["#ffd43b", "#fab005"])); // label
    rrect(g, w * 0.24, h * 0.56, w * 0.52, h * 0.16, 3, "#c92a2a");
    sheen(g, 0, 0, w, h);
  },

  "Seaweed Snack"(g, w, h) {
    bag(g, w, h, "#2f9e44", "#0b3d2e", false);
    for (let i = 0; i < 3; i++) {
      rrect(g, w * (0.16 + i * 0.24), h * 0.24, w * 0.2, h * 0.52, 4, lin(g, 0, h * 0.24, 0, h * 0.76, ["#2b3a33", "#0d1511"]));
      g.fillStyle = "rgba(120,200,140,0.25)";
      g.fillRect(w * (0.18 + i * 0.24), h * 0.3, w * 0.03, h * 0.4);
    }
    sheen(g, 0, 0, w, h);
  },

  "Rice Crackers"(g, w, h) {
    bag(g, w, h, "#ffe8a3", "#e09f3e");
    for (const [x, y, r] of [[0.35, 0.42, 0.2], [0.65, 0.55, 0.18], [0.42, 0.72, 0.17]]) {
      ellipseFill(g, w * x, h * y, w * r, w * r, 0, rad(g, w * x, h * y, w * r, "#f7d08a", "#b5651d"));
      ellipseFill(g, w * x, h * y + w * r * 0.15, w * r * 0.7, w * r * 0.35, 0, "rgba(60,30,10,0.35)"); // soy glaze
    }
    sheen(g, 0, 0, w, h);
  },

  "Frozen Dumplings"(g, w, h) {
    bag(g, w, h, "#a5d8ff", "#1c7ed6");
    for (const [x, y] of [[0.3, 0.45], [0.62, 0.42], [0.46, 0.7]]) {
      g.beginPath();
      g.moveTo(w * (x - 0.17), h * y);
      g.quadraticCurveTo(w * x, h * (y - 0.32), w * (x + 0.17), h * y);
      g.quadraticCurveTo(w * x, h * (y + 0.14), w * (x - 0.17), h * y);
      g.fillStyle = lin(g, 0, h * (y - 0.2), 0, h * (y + 0.1), ["#ffffff", "#e3e0d6"]);
      g.fill();
    }
    // frost sparkles
    for (const [x, y] of [[0.15, 0.2], [0.85, 0.25], [0.8, 0.8]]) ellipseFill(g, w * x, h * y, 2.5, 2.5, 0, "#ffffff");
    sheen(g, 0, 0, w, h);
  },

  "Green Tea"(g, w, h) {
    rrect(g, w * 0.3, 0, w * 0.4, h * 0.1, 3, lin(g, 0, 0, 0, h * 0.1, ["#ffffff", "#ced4da"])); // cap
    g.beginPath();
    g.moveTo(w * 0.3, h * 0.1);
    g.lineTo(w * 0.7, h * 0.1);
    g.quadraticCurveTo(w, h * 0.2, w * 0.96, h * 0.34);
    g.lineTo(w * 0.96, h * 0.96);
    g.quadraticCurveTo(w * 0.96, h, w * 0.86, h);
    g.lineTo(w * 0.14, h);
    g.quadraticCurveTo(w * 0.04, h, w * 0.04, h * 0.96);
    g.lineTo(w * 0.04, h * 0.34);
    g.quadraticCurveTo(0, h * 0.2, w * 0.3, h * 0.1);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, ["#e9fac8", "#a9e34b", "#5c940d"]);
    g.fill();
    rrect(g, w * 0.04, h * 0.48, w * 0.92, h * 0.26, 2, lin(g, 0, 0, w, 0, ["#2b8a3e", "#69db7c"])); // label band
    ellipseFill(g, w * 0.5, h * 0.61, w * 0.16, h * 0.05, -0.5, "#e9fac8"); // leaf
    sheen(g, 0, 0, w, h);
  },
};

// ---------- bento boxes: frosted container, colored lid ----------

const BENTO = {
  "Chicken Katsu Bento": { lid: "#ff8a2a", lidDark: "#e8590c", food: katsuFood },
  "Salmon Bento": { lid: "#ff5d73", lidDark: "#d6336c", food: salmonFood },
  "Curry Bento": { lid: "#4c6ef5", lidDark: "#364fc7", food: curryFood },
  "Teriyaki Bento": { lid: "#40c057", lidDark: "#2b8a3e", food: teriyakiFood },
};

function rice(g, w, h) {
  ellipseFill(g, w * 0.3, h * 0.62, w * 0.22, h * 0.25, 0, rad(g, w * 0.3, h * 0.62, w * 0.25, "#ffffff", "#e9e4d8"));
}
function katsuFood(g, w, h) {
  rice(g, w, h);
  for (let i = 0; i < 3; i++) {
    g.save();
    g.translate(w * (0.56 + i * 0.12), h * 0.6);
    g.rotate(-0.25);
    rrect(g, -w * 0.06, -h * 0.2, w * 0.12, h * 0.4, 8, lin(g, 0, -h * 0.2, 0, h * 0.2, ["#ffd166", "#c9731c"]));
    g.restore();
  }
  ellipseFill(g, w * 0.85, h * 0.8, w * 0.07, h * 0.08, 0, "#69db7c"); // cabbage
}
function salmonFood(g, w, h) {
  rice(g, w, h);
  rrect(g, w * 0.5, h * 0.42, w * 0.36, h * 0.32, 14, lin(g, w * 0.5, 0, w * 0.86, 0, ["#ffc9b0", "#ff6b4a"]));
  ellipseFill(g, w * 0.82, h * 0.82, w * 0.07, w * 0.07, 0, rad(g, w * 0.82, h * 0.82, w * 0.07, "#fff9db", "#fcc419")); // lemon
}
function curryFood(g, w, h) {
  rice(g, w, h);
  ellipseFill(g, w * 0.66, h * 0.6, w * 0.24, h * 0.24, 0, rad(g, w * 0.66, h * 0.6, w * 0.26, "#c97b3a", "#6b3410"));
  for (const [x, y] of [[0.6, 0.55], [0.74, 0.66], [0.66, 0.72]]) {
    ellipseFill(g, w * x, h * y, w * 0.035, h * 0.04, 0.4, "#ff922b"); // carrot
  }
}

function teriyakiFood(g, w, h) {
  rice(g, w, h);
  for (const [x, y] of [[0.6, 0.5], [0.74, 0.58], [0.64, 0.7], [0.8, 0.74]]) {
    ellipseFill(g, w * x, h * y, w * 0.08, h * 0.1, 0.5, rad(g, w * x, h * y, w * 0.1, "#d9822b", "#7a3a0e"));
  }
  ellipseFill(g, w * 0.52, h * 0.82, w * 0.06, h * 0.06, 0, "#69db7c"); // broccoli
}

// Container body. frosted = closed (blurry food behind plastic); clear = lid off.
function bentoBody(name, w, h, frosted) {
  const { c, g } = newCanvas(w, h);
  const top = h * 0.14;
  const bodyPath = () => {
    g.beginPath();
    g.roundRect(w * 0.02, top, w * 0.96, h - top, [4, 4, 18, 18]);
  };
  bodyPath();
  g.fillStyle = frosted ? "rgba(214,228,255,0.92)" : "rgba(235,242,255,0.95)";
  g.fill();
  g.save();
  bodyPath();
  g.clip();
  if (frosted) g.filter = "blur(4px)";
  BENTO[name].food(g, w, h);
  g.filter = "none";
  if (frosted) {
    g.fillStyle = lin(g, 0, top, 0, h, ["rgba(255,255,255,0.35)", "rgba(160,190,240,0.3)"]);
    g.fillRect(0, 0, w, h);
  }
  // a vertical highlight on the plastic
  g.fillStyle = "rgba(255,255,255,0.7)";
  g.fillRect(w * 0.68, top + h * 0.08, 2, h * 0.6);
  g.restore();
  grain(g, w, h);
  return c;
}

// Lid with two clip tabs; drawn at the top of the box
function bentoLid(name, w, h) {
  const lidH = h * 0.32;
  const { c, g } = newCanvas(w, lidH);
  const { lid, lidDark } = BENTO[name];
  rrect(g, 0, 0, w, h * 0.17, 8, lin(g, 0, 0, 0, h * 0.17, [lid, lidDark]));
  rrect(g, w * 0.16, h * 0.1, w * 0.16, h * 0.2, 4, lid); // tabs
  rrect(g, w * 0.68, h * 0.1, w * 0.16, h * 0.2, 4, lid);
  sheen(g, 0, 0, w, h * 0.17);
  grain(g, w, lidH);
  return c;
}

// ---------- shape kit for the Market page ----------
// Generic packages drawn from 3 colors: [light, dark, accent].

function label(g, x, y, w, h, fill) { rrect(g, x, y, w, h, Math.min(w, h) * 0.18, fill); }

const KIT = {
  can(g, w, h, [a, b, c]) {
    rrect(g, 0, h * 0.06, w, h * 0.94, w * 0.18, lin(g, 0, 0, w, 0, [b, a, b]));
    ellipseFill(g, w / 2, h * 0.07, w / 2, h * 0.06, 0, lin(g, 0, 0, w, 0, ["#ced4da", "#f8f9fa", "#adb5bd"]));
    label(g, 0, h * 0.4, w, h * 0.22, c);
    sheen(g, 0, 0, w, h);
  },
  bottle(g, w, h, [a, b, c]) {
    rrect(g, w * 0.3, 0, w * 0.4, h * 0.1, 3, c);
    g.beginPath();
    g.moveTo(w * 0.3, h * 0.1);
    g.lineTo(w * 0.7, h * 0.1);
    g.quadraticCurveTo(w, h * 0.2, w * 0.96, h * 0.34);
    g.lineTo(w * 0.96, h * 0.96);
    g.quadraticCurveTo(w * 0.96, h, w * 0.86, h);
    g.lineTo(w * 0.14, h);
    g.quadraticCurveTo(w * 0.04, h, w * 0.04, h * 0.96);
    g.lineTo(w * 0.04, h * 0.34);
    g.quadraticCurveTo(0, h * 0.2, w * 0.3, h * 0.1);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, [a, b]);
    g.fill();
    label(g, w * 0.04, h * 0.5, w * 0.92, h * 0.24, c);
    sheen(g, 0, 0, w, h);
  },
  carton(g, w, h, [a, b, c]) {
    g.beginPath();
    g.moveTo(w * 0.05, h * 0.28);
    g.lineTo(w * 0.5, h * 0.06);
    g.lineTo(w * 0.95, h * 0.28);
    g.lineTo(w * 0.95, h);
    g.lineTo(w * 0.05, h);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, [a, b]);
    g.fill();
    rrect(g, w * 0.4, 0, w * 0.2, h * 0.1, 2, c);
    ellipseFill(g, w * 0.5, h * 0.64, w * 0.26, h * 0.14, 0, c);
    sheen(g, 0, 0, w, h);
  },
  jar(g, w, h, [a, b, c]) {
    rrect(g, w * 0.1, 0, w * 0.8, h * 0.2, 6, lin(g, 0, 0, 0, h * 0.2, [c, "#b08900"]));
    rrect(g, 0, h * 0.16, w, h * 0.84, w * 0.18, lin(g, 0, h * 0.16, 0, h, [a, b]));
    label(g, w * 0.12, h * 0.42, w * 0.76, h * 0.34, "#fffaf0");
    ellipseFill(g, w * 0.5, h * 0.59, w * 0.16, h * 0.08, 0, a);
    sheen(g, 0, 0, w, h);
  },
  tub(g, w, h, [a, b, c]) {
    g.beginPath();
    g.moveTo(w * 0.02, h * 0.2);
    g.lineTo(w * 0.98, h * 0.2);
    g.lineTo(w * 0.9, h);
    g.lineTo(w * 0.1, h);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, [a, b]);
    g.fill();
    rrect(g, 0, 0, w, h * 0.24, 6, lin(g, 0, 0, 0, h * 0.24, [c, b]));
    label(g, w * 0.3, h * 0.44, w * 0.4, h * 0.34, "#fffaf0");
    sheen(g, 0, 0, w, h);
  },
  box(g, w, h, [a, b, c]) {
    rrect(g, 0, 0, w, h, Math.min(w, h) * 0.12, lin(g, 0, 0, 0, h, [a, b]));
    label(g, w * 0.12, h * 0.3, w * 0.5, h * 0.4, c);
    ellipseFill(g, w * 0.8, h * 0.5, Math.min(w, h) * 0.14, Math.min(w, h) * 0.14, 0, "#fffaf0");
    sheen(g, 0, 0, w, h);
  },
  sack(g, w, h, [a, b, c]) {
    g.beginPath();
    g.moveTo(w * 0.12, 0);
    g.lineTo(w * 0.88, 0);
    g.quadraticCurveTo(w, h * 0.5, w * 0.96, h);
    g.lineTo(w * 0.04, h);
    g.quadraticCurveTo(0, h * 0.5, w * 0.12, 0);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, [a, b]);
    g.fill();
    label(g, w * 0.16, h * 0.34, w * 0.68, h * 0.36, c);
    for (let i = 0; i < 3; i++) ellipseFill(g, w * (0.36 + i * 0.14), h * 0.52, w * 0.04, h * 0.02, 0.4, "#fffaf0");
    sheen(g, 0, 0, w, h);
  },
  bag(g, w, h, [a, b, c]) {
    bag(g, w, h, a, b);
    ellipseFill(g, w * 0.5, h * 0.55, w * 0.28, h * 0.18, 0, c);
    sheen(g, 0, 0, w, h);
  },
  packet(g, w, h, [a, b, c]) {
    rrect(g, 0, 0, w, h, 8, lin(g, 0, 0, w, h, [a, b]));
    ellipseFill(g, w * 0.5, h * 0.5, w * 0.28, h * 0.26, 0, c); // a face shape
    ellipseFill(g, w * 0.4, h * 0.46, w * 0.05, h * 0.02, 0, b);
    ellipseFill(g, w * 0.6, h * 0.46, w * 0.05, h * 0.02, 0, b);
    sheen(g, 0, 0, w, h);
  },
  tube(g, w, h, [a, b, c]) {
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(w, 0);
    g.lineTo(w * 0.8, h * 0.82);
    g.lineTo(w * 0.2, h * 0.82);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, [a, b]);
    g.fill();
    rrect(g, w * 0.2, h * 0.8, w * 0.6, h * 0.2, 4, c); // cap
    label(g, w * 0.2, h * 0.3, w * 0.6, h * 0.22, c);
    sheen(g, 0, 0, w, h);
  },
  pump(g, w, h, [a, b, c]) {
    rrect(g, w * 0.42, 0, w * 0.4, h * 0.06, 3, c);
    rrect(g, w * 0.4, h * 0.04, w * 0.2, h * 0.16, 3, c);
    rrect(g, 0, h * 0.18, w, h * 0.82, w * 0.22, lin(g, 0, h * 0.18, 0, h, [a, b]));
    label(g, w * 0.14, h * 0.44, w * 0.72, h * 0.3, c);
    sheen(g, 0, h * 0.18, w, h);
  },
  pen(g, w, h, [a, b, c]) {
    rrect(g, 0, 0, w, h * 0.3, w * 0.4, lin(g, 0, 0, w, 0, [a, b]));
    rrect(g, 0, h * 0.28, w, h * 0.72, w * 0.3, lin(g, 0, 0, w, 0, [c, "#dee2e6"]));
    label(g, 0, h * 0.56, w, h * 0.12, b);
  },
  pens(g, w, h, colors) {
    colors.forEach((col, i) => {
      const x = w * (0.08 + i * 0.3);
      rrect(g, x, h * 0.06 * (i % 2), w * 0.24, h * 0.9, w * 0.1, lin(g, x, 0, x + w * 0.24, 0, ["#ffffff", "#dee2e6"]));
      rrect(g, x, h * 0.06 * (i % 2), w * 0.24, h * 0.22, w * 0.1, col); // cap
      rrect(g, x + w * 0.08, h * 0.5, w * 0.08, h * 0.3, 2, col); // ink
    });
  },
  notebook(g, w, h, [a, b, c]) {
    rrect(g, 0, 0, w, h, 6, lin(g, 0, 0, w, h, [a, b]));
    for (let i = 0; i < 6; i++) ellipseFill(g, w * 0.08, h * (0.12 + i * 0.15), w * 0.05, h * 0.025, 0, "#495057");
    label(g, w * 0.3, h * 0.24, w * 0.56, h * 0.2, c);
    sheen(g, 0, 0, w, h);
  },
  notes(g, w, h, colors) {
    colors.forEach((col, i) => rrect(g, w * 0.04 + i * w * 0.08, h * 0.04 + i * h * 0.12, w * 0.76, h * 0.72, 4, col));
    sheen(g, 0, 0, w, h);
  },
  bowl(g, w, h, [a, b, c]) {
    g.beginPath();
    g.moveTo(0, h * 0.12);
    g.quadraticCurveTo(w * 0.04, h * 0.86, w * 0.3, h * 0.9);
    g.lineTo(w * 0.7, h * 0.9);
    g.quadraticCurveTo(w * 0.96, h * 0.86, w, h * 0.12);
    g.closePath();
    g.fillStyle = lin(g, 0, 0, 0, h, [a, c]);
    g.fill();
    rrect(g, w * 0.3, h * 0.86, w * 0.4, h * 0.14, 4, c); // foot
    g.save();
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = b;
    g.fillRect(0, h * 0.32, w, h * 0.1); // blue band
    for (let i = 0; i < 5; i++) ellipseFill(g, w * (0.16 + i * 0.17), h * 0.6, w * 0.035, h * 0.05, 0, b);
    g.restore();
    ellipseFill(g, w / 2, h * 0.12, w / 2, h * 0.08, 0, "#f1ece0");
  },
  chopsticks(g, w, h, [a, b, c]) {
    rrect(g, w * 0.04, h * 0.1, w * 0.92, h * 0.22, h * 0.1, lin(g, 0, 0, w, 0, [a, b]));
    rrect(g, w * 0.04, h * 0.42, w * 0.92, h * 0.22, h * 0.1, lin(g, 0, 0, w, 0, [a, b]));
    rrect(g, w * 0.6, h * 0.62, w * 0.24, h * 0.36, 6, c); // rest
  },
  lunchbox(g, w, h, [a, b, c]) {
    rrect(g, 0, h * 0.14, w, h * 0.86, 14, c);
    rrect(g, 0, 0, w, h * 0.24, 8, lin(g, 0, 0, 0, h * 0.24, [a, b]));
    rrect(g, w * 0.16, h * 0.16, w * 0.16, h * 0.18, 4, a);
    rrect(g, w * 0.68, h * 0.16, w * 0.16, h * 0.18, 4, a);
    sheen(g, 0, 0, w, h);
  },
  sponge(g, w, h, [a, b, c]) {
    rrect(g, 0, 0, w, h * 0.62, 8, lin(g, 0, 0, 0, h * 0.62, ["#fff3bf", a]));
    rrect(g, 0, h * 0.58, w, h * 0.42, 8, lin(g, 0, 0, 0, h, [b, c]));
    for (let i = 0; i < 6; i++) ellipseFill(g, w * (0.14 + i * 0.14), h * (0.2 + (i % 2) * 0.16), 2.5, 2.5, 0, "rgba(176,137,0,0.4)");
  },
};

// Fallback for any product without its own drawing
function genericArt(g, w, h, product) {
  bag(g, w, h, product.color, "#2b1d14");
  sheen(g, 0, 0, w, h);
}

// Called once per item from sketch.js
function makeArt(product, w, h) {
  if (product.kind === "bento" && BENTO[product.name]) {
    return {
      frosted: bentoBody(product.name, w, h, true),
      clear: bentoBody(product.name, w, h, false),
      lid: bentoLid(product.name, w, h),
    };
  }
  const { c, g } = newCanvas(w, h);
  if (product.shape && KIT[product.shape]) KIT[product.shape](g, w, h, product.colors);
  else (ART[product.name] || ((g, w, h) => genericArt(g, w, h, product)))(g, w, h);
  grain(g, w, h);
  return { still: c };
}
