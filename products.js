// SAMPLE DATA (stand-in). Not confirmed with the store.
// line = one short description shown on the product card
// Snack names come from NYC Tourism's description of Koufuku Mart;
// bento names are placeholders until I check the real menu in the store.
//
// kind: "bento" = heavier, bigger box (goes to the Bento section later)
//       "snack" = lighter item (goes to the Market section later)
// w, h: size in pixels (scaled with the screen)
// price: SAMPLE regular price in USD, not the store's real price
// sale:  SAMPLE sale price. Everything on the homepage shelf is a deal.
// soldOut: true = shows how the site behaves when something is gone for the day

const PRODUCTS = [
  { name: "Chicken Katsu Bento", price: 12.99, sale: 10.39, kind: "bento", line: "Crispy breaded chicken cutlet over rice with cabbage.", color: "#c0392b", w: 190, h: 120 },
  { name: "Salmon Bento", price: 13.99, sale: 11.19,        kind: "bento", line: "Grilled salmon over rice with a slice of lemon.", color: "#e67e22", w: 190, h: 120 },
  { name: "Curry Bento", price: 11.99, sale: 9.59, soldOut: true,         kind: "bento", line: "Japanese curry with carrots over rice.", color: "#8e5a2b", w: 190, h: 120 },
  { name: "Matcha Kit Kat", price: 4.49, sale: 3.59,      kind: "snack", line: "Green tea wafers, a Koufuku favorite.",          color: "#5b8c3a", w: 120, h: 70 },
  { name: "Mango Hi-Chew", price: 1.99, sale: 1.59,       kind: "snack", line: "Chewy mango candy.",                               color: "#f39c12", w: 60,  h: 130 },
  { name: "Spicy Shrimp Chips", price: 2.99, sale: 2.39,  kind: "snack", line: "Crunchy shrimp chips with a kick.",                color: "#d35400", w: 110, h: 150 },
  { name: "Sriracha Popcorn", price: 3.49, sale: 2.79,    kind: "snack", line: "Popcorn with sriracha heat.",                      color: "#b03a2e", w: 100, h: 140 },
  { name: "Melon Soda", price: 2.49, sale: 1.99,          kind: "snack", line: "Bright green, fizzy melon-flavored soda.",        color: "#27ae60", w: 50,  h: 150 },
  { name: "Onigiri", price: 2.99, sale: 2.39,             kind: "snack", line: "Rice ball wrapped in seaweed, an easy snack.",  color: "#34495e", w: 90,  h: 80 },
  { name: "Pocky", price: 2.29, sale: 1.89,               kind: "snack", line: "Thin biscuit sticks dipped in chocolate.",            color: "#c0392b", w: 45,  h: 140 },
  { name: "Yakult", price: 1.49, sale: 1.19,              kind: "snack", line: "A small, sweet probiotic yogurt drink.",              color: "#e84393", w: 40,  h: 80 },
  { name: "Cup Ramen", price: 1.99, sale: 1.59,           kind: "snack", line: "Instant noodles, ready with hot water.",     color: "#b7791f", w: 90,  h: 100 },
  { name: "Teriyaki Bento", price: 12.49, sale: 9.99,       kind: "bento", line: "Sweet soy-glazed chicken over rice with broccoli.", color: "#2f9e44", w: 190, h: 120 },
  { name: "Daifuku Mochi", price: 3.99, sale: 3.19,          kind: "snack", line: "Soft, chewy rice cakes with a sweet filling.", color: "#f8c8d8", w: 90,  h: 70 },
  { name: "Dorayaki", price: 2.49, sale: 1.99,               kind: "snack", line: "Two small pancakes with sweet red bean filling.",   color: "#c97b3a", w: 100, h: 70 },
  { name: "Strawberry Milk", price: 2.99, sale: 2.39,        kind: "snack", line: "Sweet, pink strawberry-flavored milk.",      color: "#ff8fab", w: 60,  h: 110 },
  { name: "Soy Sauce", price: 4.99, sale: 3.99,              kind: "snack", line: "The everyday seasoning for cooking and dipping.",                        color: "#3b1f14", w: 55,  h: 150 },
  { name: "Seaweed Snack", price: 1.99, sale: 1.59,          kind: "snack", line: "Thin, crispy sheets of roasted seaweed.",           color: "#1b4332", w: 120, h: 60 },
  { name: "Rice Crackers", price: 3.49, sale: 2.79,          kind: "snack", line: "Crunchy senbei with a sweet soy glaze.",    color: "#e9c46a", w: 100, h: 130 },
  { name: "Frozen Dumplings", price: 7.99, sale: 6.39,       kind: "snack", line: "Pork and cabbage dumplings to boil or pan-fry.",                       color: "#4dabf7", w: 140, h: 110 },
  { name: "Green Tea", price: 2.29, sale: 1.89,              kind: "snack", line: "Unsweetened bottled green tea.",                         color: "#94d82d", w: 50,  h: 150 },
];
