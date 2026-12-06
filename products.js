// SAMPLE DATA (stand-in). Not confirmed with the store.
// Snack names come from NYC Tourism's description of Koufuku Mart;
// bento names are placeholders until I check the real menu in the store.
//
// kind: "bento" = heavier, bigger box (goes to the Bento section later)
//       "snack" = lighter item (goes to the Market section later)
// w, h: size in pixels at a 1280px-wide screen (scaled on smaller screens)

const PRODUCTS = [
  { name: "Chicken Katsu Bento", kind: "bento", line: "Placeholder: check the real bento menu in store.", color: "#c0392b", w: 190, h: 120 },
  { name: "Salmon Bento",        kind: "bento", line: "Placeholder: check the real bento menu in store.", color: "#e67e22", w: 190, h: 120 },
  { name: "Curry Bento",         kind: "bento", line: "Placeholder: check the real bento menu in store.", color: "#8e5a2b", w: 190, h: 120 },
  { name: "Matcha Kit Kat",      kind: "snack", line: "Green tea wafers, a Koufuku favorite.",          color: "#5b8c3a", w: 120, h: 70 },
  { name: "Mango Hi-Chew",       kind: "snack", line: "Chewy mango candy.",                               color: "#f39c12", w: 60,  h: 130 },
  { name: "Spicy Shrimp Chips",  kind: "snack", line: "Crunchy shrimp chips with a kick.",                color: "#d35400", w: 110, h: 150 },
  { name: "Sriracha Popcorn",    kind: "snack", line: "Popcorn with sriracha heat.",                      color: "#b03a2e", w: 100, h: 140 },
  { name: "Melon Soda",          kind: "snack", line: "Placeholder drink: check what sells best.",        color: "#27ae60", w: 50,  h: 150 },
  { name: "Onigiri",             kind: "snack", line: "Placeholder: check which rice balls they carry.",  color: "#34495e", w: 90,  h: 80 },
  { name: "Pocky",               kind: "snack", line: "Placeholder: check flavors in store.",            color: "#c0392b", w: 45,  h: 140 },
  { name: "Yakult",              kind: "snack", line: "Placeholder drink: check in store.",              color: "#e84393", w: 40,  h: 80 },
  { name: "Cup Ramen",           kind: "snack", line: "Placeholder: check which brands they carry.",     color: "#b7791f", w: 90,  h: 100 },
];
