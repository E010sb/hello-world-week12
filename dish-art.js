// dish-art.js: original top-down dish illustrations for the Bento page.
// Style direction (not copied): plates seen from above, flat food shapes,
// soft shading and grain. Every dish is drawn from simple shapes below.
//
// dishImage(id) returns a PNG data URL; each picture is drawn once and cached.

const DishArt = (() => {
  const SIZE = 200; // drawn at 200px, shown smaller so it stays sharp
  const cache = {};
  // fill = true: no plate, food covers the whole square (for the bento tray)
  let fill = false;
  const FILL_ZOOM = 1.8; // food is drawn this much bigger in a compartment

  // Same "random" layout every time for the same dish
  function seeded(str) {
    let h = 1779033703;
    for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 3432918353);
    return () => {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }

  const grainTile = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const g = c.getContext("2d");
    const d = g.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = Math.random() * 255;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = Math.random() * 50;
    }
    g.putImageData(d, 0, 0);
    return c;
  })();

  // ---------- helpers ----------
  const C = SIZE / 2;   // plate center
  const FOOD = 54;      // radius food is scattered within

  function blob(g, x, y, rx, ry, rot, fill) {
    g.beginPath();
    g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    g.fillStyle = fill;
    g.fill();
  }
  function rect(g, x, y, w, h, rot, r, fill) {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.beginPath();
    g.roundRect(-w / 2, -h / 2, w, h, r);
    g.fillStyle = fill;
    g.fill();
    g.restore();
  }
  function stick(g, x, y, len, width, rot, color) {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.lineCap = "round";
    g.lineWidth = width;
    g.strokeStyle = color;
    g.beginPath();
    g.moveTo(-len / 2, 0);
    g.lineTo(len / 2, 0);
    g.stroke();
    g.restore();
  }
  function shine(g, x, y, r) {
    blob(g, x - r * 0.3, y - r * 0.35, r * 0.35, r * 0.18, -0.6, "rgba(255,255,255,0.45)");
  }
  // n points spread inside the food circle
  function spots(rand, n, radius = FOOD) {
    const pts = [];
    if (fill) {
      // spread over the whole (zoomed-in) square, with enough pieces to leave no gaps
      const half = C / FILL_ZOOM + 8;
      for (let i = 0; i < Math.round(n * 1.3); i++) {
        pts.push([C + (rand() * 2 - 1) * half, C + (rand() * 2 - 1) * half, rand() * Math.PI]);
      }
      return pts;
    }
    for (let i = 0; i < n; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * radius;
      pts.push([C + Math.cos(a) * r, C + Math.sin(a) * r, rand() * Math.PI]);
    }
    return pts;
  }
  function scallions(g, rand, n = 8) {
    for (const [x, y] of spots(rand, n)) {
      blob(g, x, y, 4.5, 4.5, 0, "#69db7c");
      blob(g, x, y, 2, 2, 0, "#d8f5a2");
    }
  }
  function sesame(g, rand, n = 14) {
    for (const [x, y, a] of spots(rand, n)) blob(g, x, y, 2.4, 1.2, a, "#fff8e1");
  }
  function chilis(g, rand, n = 5) {
    for (const [x, y, a] of spots(rand, n)) {
      rect(g, x, y, 16, 6, a, 3, "#e03131");
      rect(g, x + Math.cos(a) * 8, y + Math.sin(a) * 8, 4, 4, a, 1, "#2b8a3e");
    }
  }
  function sauce(g, color, r = FOOD + 8) {
    if (fill) { g.fillStyle = color; g.fillRect(0, 0, SIZE, SIZE); return; }
    blob(g, C, C, r, r * 0.92, 0.3, color);
  }

  // ---------- the dishes ----------
  const FOODS = {
    m1(g, rand) { // braised pork belly
      sauce(g, "rgba(156,61,26,0.35)");
      for (const [x, y, a] of spots(rand, 9, 44)) {
        rect(g, x, y, 26, 24, a, 6, "#8b2f14");
        rect(g, x, y - 4, 24, 6, a, 3, "#f4c095"); // a layer of fat
        shine(g, x, y, 13);
      }
      scallions(g, rand, 6);
    },
    m2(g, rand) { // kung pao chicken
      for (const [x, y, a] of spots(rand, 16)) rect(g, x, y, 14, 13, a, 4, "#d9480f");
      for (const [x, y, a] of spots(rand, 12)) blob(g, x, y, 7, 4.5, a, "#f1d3a0"); // peanuts
      chilis(g, rand, 5);
      scallions(g, rand, 6);
    },
    m3(g, rand) { // sweet & sour pork
      for (const [x, y, a] of spots(rand, 11, 48)) {
        blob(g, x, y, 13, 11, a, "#e8590c");
        shine(g, x, y, 12);
      }
      for (const [x, y, a] of spots(rand, 6)) rect(g, x, y, 12, 10, a, 2, "#ffe066"); // pineapple
      for (const [x, y, a] of spots(rand, 5)) rect(g, x, y, 14, 7, a, 3, "#40c057"); // pepper
    },
    m4(g, rand) { // black pepper beef
      for (const [x, y, a] of spots(rand, 14)) stick(g, x, y, 26, 9, a, "#5c3a21");
      for (const [x, y, a] of spots(rand, 5)) stick(g, x, y, 22, 6, a, "#f03e3e");
      for (const [x, y, a] of spots(rand, 5)) stick(g, x, y, 22, 6, a, "#37b24d");
      for (const [x, y] of spots(rand, 30)) blob(g, x, y, 1.4, 1.4, 0, "#111");
    },
    m5(g, rand) { // teriyaki chicken: sliced fillet in a row
      sauce(g, "rgba(122,58,14,0.35)", 50);
      const n = fill ? 3 : 2, len = fill ? SIZE : 70;
      for (let i = -n; i <= n; i++) {
        rect(g, C + i * 17, C, 15, len, 0.15, 6, "#c97b28");
        rect(g, C + i * 17 + 2, C, 5, len - 8, 0.15, 3, "#7a3a0e"); // grill mark / glaze
      }
      sesame(g, rand, 16);
      scallions(g, rand, 5);
    },
    m6(g, rand) { // salt & pepper shrimp: curled shrimp
      for (const [x, y, a] of spots(rand, 7, 42)) {
        g.save();
        g.translate(x, y);
        g.rotate(a * 2);
        g.lineCap = "round";
        g.lineWidth = 12;
        g.strokeStyle = "#ff8c42";
        g.beginPath();
        g.arc(0, 0, 11, 0.2, Math.PI * 1.5);
        g.stroke();
        g.lineWidth = 3;
        g.strokeStyle = "#ffc078";
        g.beginPath();
        g.arc(0, 0, 11, 0.4, Math.PI * 1.3);
        g.stroke();
        rect(g, 10, -10, 9, 6, 0.6, 2, "#e8590c"); // tail
        g.restore();
      }
      for (const [x, y] of spots(rand, 26)) blob(g, x, y, 1.5, 1.5, 0, "#343a40"); // pepper
      chilis(g, rand, 3);
    },
    m7(g, rand) { // mapo tofu
      sauce(g, "#c92a2a");
      blob(g, C - 10, C - 12, 30, 18, 0.4, "rgba(255,120,80,0.35)"); // chili oil sheen
      for (const [x, y, a] of spots(rand, 11, 46)) rect(g, x, y, 17, 17, a * 0.3, 3, "#fff8e7");
      for (const [x, y] of spots(rand, 18)) blob(g, x, y, 2.5, 2, 0, "#5c1a10"); // minced pork
      scallions(g, rand, 7);
    },
    m8(g, rand) { // cola chicken wings
      sauce(g, "rgba(122,58,14,0.3)");
      for (const [x, y, a] of spots(rand, 7, 44)) {
        blob(g, x, y, 20, 12, a, "#7a3a0e");
        blob(g, x + Math.cos(a) * 12, y + Math.sin(a) * 12, 9, 8, a, "#8f4a17");
        shine(g, x, y, 16);
      }
      sesame(g, rand, 12);
    },
    v1(g, rand) { // stir-fried bok choy
      for (const [x, y, a] of spots(rand, 8, 40)) {
        blob(g, x, y, 22, 12, a, "#2f9e44");
        blob(g, x - Math.cos(a) * 10, y - Math.sin(a) * 10, 11, 7, a, "#d8f5a2"); // stem
        stick(g, x, y, 24, 1.5, a, "rgba(216,245,162,0.8)"); // vein
      }
      for (const [x, y] of spots(rand, 8)) blob(g, x, y, 3, 2.5, 0, "#fff3bf"); // garlic
    },
    v2(g, rand) { // garlic broccoli
      for (const [x, y, a] of spots(rand, 9, 46)) {
        rect(g, x + Math.cos(a) * 10, y + Math.sin(a) * 10, 8, 16, a + Math.PI / 2, 3, "#a9e34b");
        for (let k = 0; k < 6; k++) {
          blob(g, x + Math.cos(k) * 8, y + Math.sin(k) * 8, 8, 8, 0, k % 2 ? "#2b8a3e" : "#37b24d");
        }
      }
      for (const [x, y] of spots(rand, 14)) blob(g, x, y, 3, 2.4, 0, "#fff3bf");
    },
    v3(g, rand) { // tomato & egg
      for (const [x, y, a] of spots(rand, 10, 46)) blob(g, x, y, 16, 12, a, "#ffd43b");
      for (const [x, y, a] of spots(rand, 9, 44)) {
        blob(g, x, y, 13, 9, a, "#f03e3e");
        blob(g, x, y, 6, 3.5, a, "#ffa8a8"); // seeds
      }
      scallions(g, rand, 5);
    },
    v4(g, rand) { // dry-fried green beans
      for (const [x, y, a] of spots(rand, 18, 44)) {
        stick(g, x, y, 40, 9, a, "#5c940d");
        stick(g, x, y, 34, 3, a, "#94d82d");
      }
      chilis(g, rand, 4);
      for (const [x, y] of spots(rand, 14)) blob(g, x, y, 2.5, 2, 0, "#5c1a10");
    },
    v5(g, rand) { // fish-fragrant eggplant
      sauce(g, "rgba(201,42,42,0.4)");
      for (const [x, y, a] of spots(rand, 10, 44)) {
        rect(g, x, y, 34, 13, a, 6, "#862e9c");
        rect(g, x, y + 2, 30, 6, a, 3, "#e5dbff"); // flesh side
      }
      scallions(g, rand, 6);
      for (const [x, y] of spots(rand, 8)) blob(g, x, y, 3, 2.5, 0, "#fff3bf");
    },
    v6(g, rand) { // hot & sour potato strips
      for (const [x, y, a] of spots(rand, 46, 48)) stick(g, x, y, 34, 3.5, a, "#fcc419");
      for (const [x, y, a] of spots(rand, 10, 46)) stick(g, x, y, 22, 2.5, a, "#e03131");
      for (const [x, y, a] of spots(rand, 6, 46)) stick(g, x, y, 18, 2.5, a, "#40c057");
    },
    v7(g, rand) { // vinegar napa cabbage
      sauce(g, "rgba(224,120,60,0.28)");
      for (const [x, y, a] of spots(rand, 12, 46)) {
        rect(g, x, y, 28, 16, a, 6, "#f8f9e8");
        rect(g, x, y - 5, 28, 6, a, 3, "#c0eb75"); // leafy edge
      }
      chilis(g, rand, 4);
    },
    v8(g, rand) { // stir-fried bean sprouts
      sauce(g, "rgba(190,130,60,0.3)");
      for (const [x, y, a] of spots(rand, 34, 48)) {
        g.save();
        g.translate(x, y);
        g.rotate(a);
        g.lineCap = "round";
        g.lineWidth = 3.5;
        g.strokeStyle = "#fffdf0";
        g.beginPath();
        g.moveTo(-14, 0);
        g.quadraticCurveTo(0, -6, 14, 0);
        g.stroke();
        blob(g, 15, 0, 3.5, 2.8, 0, "#ffe066");
        g.restore();
      }
      scallions(g, rand, 8);
    },

    // ---- bases
    rice(g, rand) {
      if (fill) { g.fillStyle = "#ffffff"; g.fillRect(0, 0, SIZE, SIZE); }
      else blob(g, C, C, FOOD + 4, FOOD, 0, "#ffffff");
      // many small grains in a compartment, fewer bigger ones on a plate
      const grains = fill ? 260 : 90, gw = fill ? 2.6 : 4, gh = fill ? 1.3 : 2;
      for (const [x, y, a] of spots(rand, grains)) blob(g, x, y, gw, gh, a, "#ebe5d6");
      blob(g, C + 8, C - 6, fill ? 4 : 7, fill ? 4 : 7, 0, "#c92a2a"); // pickled plum
    },
    friedNoodles(g, rand) {
      for (let i = 0; i < (fill ? 40 : 26); i++) {
        const r = 10 + rand() * (fill ? 70 : 42);
        const s = rand() * Math.PI * 2;
        g.lineWidth = 4;
        g.strokeStyle = i % 2 ? "#e8a33d" : "#c97b28";
        g.beginPath();
        g.arc(C + (rand() - 0.5) * 16, C + (rand() - 0.5) * 16, r, s, s + 1.6 + rand() * 2);
        g.stroke();
      }
      for (const [x, y, a] of spots(rand, 6)) rect(g, x, y, 12, 6, a, 2, "#40c057");
      for (const [x, y, a] of spots(rand, 6)) rect(g, x, y, 10, 7, a, 2, "#ff8787");
    },
    noodles(g, rand) {
      sauce(g, "#f4d8a6");
      for (let i = 0; i < (fill ? 40 : 28); i++) {
        const r = 8 + rand() * (fill ? 70 : 44);
        const s = rand() * Math.PI * 2;
        g.lineWidth = 3.5;
        g.strokeStyle = i % 2 ? "#fff3d6" : "#f6e2b3";
        g.beginPath();
        g.arc(C + (rand() - 0.5) * 12, C + (rand() - 0.5) * 12, r, s, s + 2 + rand() * 2);
        g.stroke();
      }
      scallions(g, rand, 8);
    },
  };

  // Plate rim colors, so neighbouring dishes don't all look the same
  const RIMS = ["#4c6ef5", "#f4c84a", "#e64980", "#20c997", "#fd7e14"];

  // What's under the food when it fills a bento compartment
  const BED = {
    m1: "#b5532a", m2: "#e3a56b", m3: "#f08c3c", m4: "#8a5a3a", m5: "#a85d24", m6: "#f6c08a",
    m7: "#c92a2a", m8: "#9a5320", v1: "#5fb35f", v2: "#4f9a4f", v3: "#f7c948", v4: "#6f9e3a",
    v5: "#b55a8a", v6: "#f2cf6b", v7: "#efe3c8", v8: "#e2c896",
    rice: "#ffffff", friedNoodles: "#d99a45", noodles: "#f4d8a6",
  };

  function draw(key, asFill) {
    const c = document.createElement("canvas");
    c.width = c.height = SIZE;
    const g = c.getContext("2d");
    const rand = seeded(key);
    fill = asFill;
    if (fill) {
      g.fillStyle = BED[key] || "#e9dcc4";
      g.fillRect(0, 0, SIZE, SIZE);
    } else {
      // shadow, plate, rim
      blob(g, C + 6, C + 8, 88, 88, 0, "rgba(10,12,60,0.35)");
      blob(g, C, C, 88, 88, 0, "#fbf8f1");
      g.lineWidth = 4;
      g.strokeStyle = RIMS[Math.floor(rand() * RIMS.length)];
      g.beginPath();
      g.arc(C, C, 80, 0, Math.PI * 2);
      g.stroke();
      blob(g, C, C, 72, 72, 0, "#f3eee2");
    }
    // food is drawn a bit larger than its layout so it looks full
    g.save();
    const zoom = fill ? FILL_ZOOM : 1.3;
    g.translate(C, C);
    g.scale(zoom, zoom);
    g.translate(-C, -C);
    (FOODS[key] || FOODS.rice)(g, rand);
    g.restore();
    fill = false;
    // grain over everything drawn
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = g.createPattern(grainTile, "repeat");
    g.fillRect(0, 0, SIZE, SIZE);
    return c.toDataURL("image/png");
  }

  // On a plate (menu cards) or filling a compartment (the bento tray)
  function dishImage(key) {
    return cache[key] || (cache[key] = draw(key, false));
  }
  function fillImage(key) {
    const k = "fill:" + key;
    return cache[k] || (cache[k] = draw(key, true));
  }

  // "Rice 米饭" → rice, "Fried noodles 炒面" → friedNoodles, "Noodles 面条" → noodles
  function baseKey(base) {
    if (base.startsWith("Rice")) return "rice";
    if (base.startsWith("Fried")) return "friedNoodles";
    return "noodles";
  }

  return { dishImage, fillImage, baseKey };
})();
