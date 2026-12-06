// aisles.js: the Market page products, one list per aisle (category).
// SAMPLE products and prices, not the store's real stock.
//
// Each product names an illustration: either one of the hand-made drawings
// in art.js (by product name) or a shape from the kit in art.js (shape + colors).
// w, h = size on the shelf in pixels.

const AISLES = [
  {
    id: "snacks", en: "Snacks", zh: "零食",
    items: [
      { name: "Matcha Kit Kat", zh: "抹茶威化", price: 5.49, sale: 4.39, w: 120, h: 70 },
      { name: "Mango Hi-Chew", zh: "芒果软糖", price: 1.99, w: 52, h: 120 },
      { name: "Spicy Shrimp Chips", zh: "辣味虾条", price: 2.99, w: 100, h: 140 },
      { name: "Sriracha Popcorn", zh: "是拉差爆米花", price: 3.49, w: 96, h: 132 },
      { name: "Pocky", zh: "百奇", price: 2.29, w: 44, h: 130 },
      { name: "Rice Crackers", zh: "仙贝", price: 3.49, sale: 2.79, w: 96, h: 124 },
      { name: "Seaweed Snack", zh: "海苔", price: 1.99, w: 120, h: 60 },
      { name: "Dorayaki", zh: "铜锣烧", price: 2.49, w: 96, h: 66 },
      { name: "White Rabbit Candy", zh: "大白兔奶糖", price: 3.99, shape: "bag", colors: ["#ffffff", "#cfe3ff", "#e03131"], w: 92, h: 120 },
    ],
  },
  {
    id: "drinks", en: "Drinks", zh: "饮料",
    items: [
      { name: "Melon Soda", zh: "蜜瓜汽水", price: 2.49, w: 50, h: 140 },
      { name: "Green Tea", zh: "绿茶", price: 2.29, w: 48, h: 140 },
      { name: "Strawberry Milk", zh: "草莓牛奶", price: 2.99, w: 58, h: 104 },
      { name: "Yakult", zh: "养乐多", price: 1.49, w: 38, h: 76 },
      { name: "Canned Coffee", zh: "罐装咖啡", price: 1.99, sale: 1.49, shape: "can", colors: ["#3d2b1f", "#8b5e3c", "#f4c84a"], w: 50, h: 92 },
      { name: "Lychee Juice", zh: "荔枝汁", price: 2.29, shape: "can", colors: ["#ffd6e0", "#e64980", "#40c057"], w: 50, h: 92 },
      { name: "Barley Tea", zh: "大麦茶", price: 2.49, shape: "bottle", colors: ["#f8e2b0", "#c08a3e", "#7a4a1a"], w: 48, h: 140 },
      { name: "Soy Milk", zh: "豆浆", price: 3.29, shape: "carton", colors: ["#fffaf0", "#f2e2b8", "#2f9e44"], w: 62, h: 116 },
    ],
  },
  {
    id: "pantry", en: "Pantry", zh: "调料干货",
    items: [
      { name: "Soy Sauce", zh: "酱油", price: 4.99, w: 54, h: 146 },
      { name: "Chili Crisp", zh: "辣椒油", price: 6.49, sale: 5.49, shape: "jar", colors: ["#c92a2a", "#7a1414", "#f4c84a"], w: 76, h: 96 },
      { name: "Rice Vinegar", zh: "米醋", price: 3.99, shape: "bottle", colors: ["#fff9db", "#f2cf6b", "#2b8a3e"], w: 50, h: 140 },
      { name: "Miso Paste", zh: "味噌", price: 5.99, shape: "tub", colors: ["#e9b872", "#a86b2d", "#c92a2a"], w: 104, h: 70 },
      { name: "Curry Blocks", zh: "咖喱块", price: 4.49, shape: "box", colors: ["#ffd43b", "#e8590c", "#7a3a0e"], w: 110, h: 76 },
      { name: "Jasmine Rice", zh: "茉莉香米", price: 18.99, shape: "sack", colors: ["#fffaf0", "#e8dcc0", "#2f9e44"], w: 118, h: 150 },
      { name: "Cup Ramen", zh: "杯面", price: 1.99, w: 86, h: 96 },
    ],
  },
  {
    id: "frozen", en: "Frozen", zh: "冷冻",
    items: [
      { name: "Frozen Dumplings", zh: "冷冻饺子", price: 7.99, w: 132, h: 104 },
      { name: "Mochi Ice Cream", zh: "雪见大福", price: 5.99, sale: 4.79, shape: "tub", colors: ["#ffe3ec", "#f783ac", "#4dabf7"], w: 104, h: 66 },
      { name: "Pork Buns", zh: "叉烧包", price: 8.49, shape: "bag", colors: ["#d0ebff", "#1c7ed6", "#fffaf0"], w: 126, h: 104 },
      { name: "Fish Balls", zh: "鱼丸", price: 6.99, shape: "bag", colors: ["#e7f5ff", "#4c6ef5", "#ffffff"], w: 110, h: 120 },
      { name: "Matcha Ice Cream", zh: "抹茶雪糕", price: 4.99, shape: "tub", colors: ["#d8f5a2", "#5c940d", "#fffaf0"], w: 92, h: 62 },
    ],
  },
  {
    id: "beauty", en: "Beauty", zh: "美妆个护",
    items: [
      { name: "Sheet Mask", zh: "面膜", price: 2.99, sale: 1.99, shape: "packet", colors: ["#e5dbff", "#9775fa", "#ffffff"], w: 80, h: 118 },
      { name: "Hand Cream", zh: "护手霜", price: 4.49, shape: "tube", colors: ["#fff0f6", "#f783ac", "#ffffff"], w: 46, h: 120 },
      { name: "Shampoo", zh: "洗发水", price: 9.99, shape: "pump", colors: ["#e3fafc", "#15aabf", "#ffffff"], w: 64, h: 150 },
      { name: "Sunscreen", zh: "防晒霜", price: 12.99, shape: "tube", colors: ["#fff9db", "#fab005", "#1c7ed6"], w: 46, h: 120 },
      { name: "Lip Balm", zh: "润唇膏", price: 3.49, shape: "pen", colors: ["#ffc9c9", "#fa5252", "#ffffff"], w: 22, h: 70 },
    ],
  },
  {
    id: "stationery", en: "Stationery", zh: "文具",
    items: [
      { name: "Gel Pens", zh: "中性笔", price: 3.99, shape: "pens", colors: ["#4c6ef5", "#e64980", "#20c997"], w: 72, h: 120 },
      { name: "Notebook", zh: "笔记本", price: 2.99, shape: "notebook", colors: ["#ffd43b", "#f08c00", "#ffffff"], w: 92, h: 120 },
      { name: "Sticky Notes", zh: "便利贴", price: 1.99, sale: 1.49, shape: "notes", colors: ["#ffe066", "#ff8787", "#74c0fc"], w: 84, h: 70 },
      { name: "Eraser", zh: "橡皮", price: 0.99, shape: "box", colors: ["#ffffff", "#4dabf7", "#1864ab"], w: 64, h: 36 },
    ],
  },
  {
    id: "kitchen", en: "Kitchen", zh: "厨房用品",
    items: [
      { name: "Rice Bowl", zh: "饭碗", price: 4.99, shape: "bowl", colors: ["#fffaf0", "#4c6ef5", "#e8dcc0"], w: 110, h: 70 },
      { name: "Chopsticks Set", zh: "筷子套装", price: 6.99, shape: "chopsticks", colors: ["#c08a3e", "#e03131", "#e8dcc0"], w: 120, h: 40 },
      { name: "Empty Bento Box", zh: "便当盒", price: 9.99, sale: 7.99, shape: "lunchbox", colors: ["#ff8a2a", "#e8590c", "#d6e4ff"], w: 130, h: 86 },
      { name: "Kitchen Sponge", zh: "厨房海绵", price: 2.49, shape: "sponge", colors: ["#ffd43b", "#40c057", "#2b8a3e"], w: 80, h: 46 },
    ],
  },
];
