// menu.js: TODAY'S bento menu. SAMPLE DATA, not the store's real menu.
// Koufuku cooks different dishes every day, so the store would update this
// file each morning: 8 meat dishes, 8 vegetable dishes, the bases and the
// drinks/soups. Prices are sample prices too.

const BENTO_SIZES = {
  small: {
    label: "Small bowl",
    zh: "小碗",
    price: 11.99,
    dishes: 2,
    desc: "2 dishes + rice or fried noodles + drink or soup",
    bases: ["Rice 米饭", "Fried noodles 炒面"],
  },
  large: {
    label: "Large bowl",
    zh: "大碗",
    price: 14.99,
    dishes: 3,
    desc: "3 dishes + rice or noodles + drink or soup",
    bases: ["Rice 米饭", "Noodles 面条"],
  },
};

// color = the main color of the dish, used for its little illustration
// desc  = one line so a first-time customer knows what the dish is (added after the user test)
// tags  = quick facts: Spicy, a meat, Vegetarian/Vegan, and common allergens
const TODAY_DISHES = [
  // ---- meat 肉类
  { id: "m1", type: "meat", en: "Braised pork belly", zh: "红烧肉", color: "#9c3d1a",
    desc: "Pork belly slow-cooked in soy sauce and sugar, sweet and rich", tags: ["Pork"] },
  { id: "m2", type: "meat", en: "Kung pao chicken", zh: "宫保鸡丁", color: "#d9480f",
    desc: "Diced chicken stir-fried with peanuts and dried chilies", tags: ["Chicken", "Spicy", "Peanuts"] },
  { id: "m3", type: "meat", en: "Sweet & sour pork", zh: "糖醋里脊", color: "#e8590c",
    desc: "Crispy pork in a tangy sweet-and-sour sauce with pineapple", tags: ["Pork"] },
  { id: "m4", type: "meat", en: "Black pepper beef", zh: "黑椒牛柳", color: "#5c3a21",
    desc: "Tender beef strips and peppers in black pepper sauce", tags: ["Beef"] },
  { id: "m5", type: "meat", en: "Teriyaki chicken", zh: "照烧鸡", color: "#b5651d",
    desc: "Grilled chicken with a sweet soy glaze and sesame", tags: ["Chicken", "Sesame"] },
  { id: "m6", type: "meat", en: "Salt & pepper shrimp", zh: "椒盐虾", color: "#ff6b4a",
    desc: "Crispy fried shrimp tossed with salt, pepper and chili", tags: ["Shellfish", "Spicy"], soldOut: true },
  { id: "m7", type: "meat", en: "Mapo tofu with pork", zh: "麻婆豆腐", color: "#c92a2a",
    desc: "Soft tofu and minced pork in a spicy Sichuan chili sauce", tags: ["Pork", "Spicy"] },
  { id: "m8", type: "meat", en: "Cola chicken wings", zh: "可乐鸡翅", color: "#7a3a0e",
    desc: "Chicken wings braised in cola and soy, sweet and sticky", tags: ["Chicken"] },
  // ---- vegetables 素菜
  { id: "v1", type: "veg", en: "Stir-fried bok choy", zh: "清炒小白菜", color: "#40c057",
    desc: "Baby bok choy stir-fried with garlic", tags: ["Vegan"] },
  { id: "v2", type: "veg", en: "Garlic broccoli", zh: "蒜蓉西兰花", color: "#2b8a3e",
    desc: "Broccoli stir-fried with plenty of garlic", tags: ["Vegan"] },
  { id: "v3", type: "veg", en: "Tomato & egg", zh: "番茄炒蛋", color: "#fa5252",
    desc: "Soft scrambled eggs with sweet, juicy tomatoes", tags: ["Vegetarian", "Egg"] },
  { id: "v4", type: "veg", en: "Dry-fried green beans", zh: "干煸四季豆", color: "#5c940d",
    desc: "Blistered green beans with chili and a little minced pork", tags: ["Pork", "Spicy"] },
  { id: "v5", type: "veg", en: "Fish-fragrant eggplant", zh: "鱼香茄子", color: "#862e9c",
    desc: "Eggplant in a sweet, sour, garlicky chili sauce (no fish)", tags: ["Vegetarian", "Spicy"] },
  { id: "v6", type: "veg", en: "Hot & sour potato strips", zh: "酸辣土豆丝", color: "#fcc419",
    desc: "Crunchy shredded potato with vinegar and chili", tags: ["Vegan", "Spicy"] },
  { id: "v7", type: "veg", en: "Vinegar napa cabbage", zh: "醋溜白菜", color: "#d8f5a2",
    desc: "Napa cabbage stir-fried with vinegar and dried chili", tags: ["Vegan", "Spicy"] },
  { id: "v8", type: "veg", en: "Stir-fried bean sprouts", zh: "炒豆芽", color: "#fff3bf",
    desc: "Quick-fried bean sprouts with scallions", tags: ["Vegan"] },
];

const TODAY_DRINKS = [
  "Seaweed egg soup 紫菜蛋花汤",
  "Miso soup 味噌汤",
  "Hot soy milk 豆浆",
  "Iced barley tea 大麦茶",
  "Green tea 绿茶",
];
