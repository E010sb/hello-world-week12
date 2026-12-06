// SAMPLE DATA (stand-in). Not confirmed with the store.
// Snack names come from NYC Tourism's description of Koufuku Mart;
// bento names are placeholders until I check the real menu in the store.
//
// kind: "bento" = heavier, bigger box (goes to the Bento section later)
//       "snack" = lighter item (goes to the Market section later)
// w, h: size in pixels (scaled with the screen)
// price: SAMPLE price in USD, not the store's real price
// soldOut: true = shows how the site behaves when something is gone for the day

const PRODUCTS = [
  { name: "Chicken Katsu Bento", price: 12.99, kind: "bento", line: "Placeholder: check the real bento menu in store.", color: "#c0392b", w: 190, h: 120 },
  { name: "Salmon Bento", price: 13.99,        kind: "bento", line: "Placeholder: check the real bento menu in store.", color: "#e67e22", w: 190, h: 120 },
  { name: "Curry Bento", price: 11.99, soldOut: true,         kind: "bento", line: "Placeholder: check the real bento menu in store.", color: "#8e5a2b", w: 190, h: 120 },
  { name: "Matcha Kit Kat", price: 4.49,      kind: "snack", line: "Green tea wafers, a Koufuku favorite.",          color: "#5b8c3a", w: 120, h: 70 },
  { name: "Mango Hi-Chew", price: 1.99,       kind: "snack", line: "Chewy mango candy.",                               color: "#f39c12", w: 60,  h: 130 },
  { name: "Spicy Shrimp Chips", price: 2.99,  kind: "snack", line: "Crunchy shrimp chips with a kick.",                color: "#d35400", w: 110, h: 150 },
  { name: "Sriracha Popcorn", price: 3.49,    kind: "snack", line: "Popcorn with sriracha heat.",                      color: "#b03a2e", w: 100, h: 140 },
  { name: "Melon Soda", price: 2.49,          kind: "snack", line: "Placeholder drink: check what sells best.",        color: "#27ae60", w: 50,  h: 150 },
  { name: "Onigiri", price: 2.99,             kind: "snack", line: "Placeholder: check which rice balls they carry.",  color: "#34495e", w: 90,  h: 80 },
  { name: "Pocky", price: 2.29,               kind: "snack", line: "Placeholder: check flavors in store.",            color: "#c0392b", w: 45,  h: 140 },
  { name: "Yakult", price: 1.49,              kind: "snack", line: "Placeholder drink: check in store.",              color: "#e84393", w: 40,  h: 80 },
  { name: "Cup Ramen", price: 1.99,           kind: "snack", line: "Placeholder: check which brands they carry.",     color: "#b7791f", w: 90,  h: 100 },
];
