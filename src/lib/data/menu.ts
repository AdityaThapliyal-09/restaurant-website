export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image?: string;
  isChefRecommended?: boolean;
  dietary?: DietaryTag[];
  isNew?: boolean;
};

export type MenuCategory =
  | "starters"
  | "mains"
  | "desserts"
  | "tasting"
  | "wines";

export type DietaryTag = "vegetarian" | "vegan" | "gluten-free" | "dairy-free";

export const menuCategories: { id: MenuCategory; label: string }[] = [
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Main Courses" },
  { id: "desserts", label: "Desserts" },
  { id: "tasting", label: "Tasting Menu" },
  { id: "wines", label: "Wine Selection" },
];

export const menuItems: MenuItem[] = [
  // ─── Starters ───
  {
    id: "s1",
    name: "Yellowfin Tuna Tartare",
    description:
      "Hand-cut yellowfin tuna with avocado mousse, yuzu gel, crispy shallots, and toasted sesame. Finished with wasabi cream and gold leaf.",
    price: 32,
    category: "starters",
    image: "/images/dish-starter.jpg",
    isChefRecommended: true,
    dietary: ["gluten-free", "dairy-free"],
  },
  {
    id: "s2",
    name: "Foie Gras Torchon",
    description:
      "Torchon of Hudson Valley foie gras with Sauternes gelée, brioche toast, and fig compote. A study in refined decadence.",
    price: 38,
    category: "starters",
  },
  {
    id: "s3",
    name: "Burrata & Heirloom Tomato",
    description:
      "Creamy Pugliese burrata with heritage tomatoes, aged balsamic, basil oil, and fleur de sel. The essence of summer.",
    price: 28,
    category: "starters",
    dietary: ["vegetarian", "gluten-free"],
  },
  {
    id: "s4",
    name: "Hokkaido Scallop Crudo",
    description:
      "Thinly sliced Hokkaido scallops with Meyer lemon, chive oil, and Osetra caviar. Served on a bed of crushed ice.",
    price: 36,
    category: "starters",
    isChefRecommended: true,
    dietary: ["gluten-free"],
  },
  {
    id: "s5",
    name: "Wild Mushroom Velouté",
    description:
      "Silky velouté of foraged porcini and chanterelle mushrooms with truffle cream and chervil. Earthy elegance in every spoonful.",
    price: 24,
    category: "starters",
    dietary: ["vegetarian"],
    isNew: true,
  },
  {
    id: "s6",
    name: "Hamachi Carpaccio",
    description:
      "Paper-thin yellowtail with jalapeño, cilantro, ponzu, and crispy garlic. A delicate balance of heat and umami.",
    price: 30,
    category: "starters",
    dietary: ["gluten-free", "dairy-free"],
  },

  // ─── Mains ───
  {
    id: "m1",
    name: "A5 Wagyu Ribeye",
    description:
      "Japanese A5 Wagyu ribeye, 6oz, seared to perfection. Served with black truffle pomme purée, roasted bone marrow, and red wine jus.",
    price: 185,
    category: "mains",
    image: "/images/dish-wagyu.jpg",
    isChefRecommended: true,
    dietary: ["gluten-free"],
  },
  {
    id: "m2",
    name: "Butter-Poached Lobster",
    description:
      "Maine lobster tail, butter-poached and glazed, served over saffron risotto with charred corn, tarragon, and a champagne beurre blanc.",
    price: 78,
    category: "mains",
    image: "/images/dish-lobster.jpg",
    dietary: ["gluten-free"],
  },
  {
    id: "m3",
    name: "Roasted Duck Breast",
    description:
      "Dry-aged Moulard duck breast with cherry gastrique, confit leg croquette, turnip purée, and wilted greens. Crisp skin, tender flesh.",
    price: 62,
    category: "mains",
    isChefRecommended: true,
  },
  {
    id: "m4",
    name: "Pan-Seared Chilean Sea Bass",
    description:
      "Chilean sea bass with dashi broth, bok choy, shiitake mushrooms, and ginger. A harmonious ode to the Pacific.",
    price: 68,
    category: "mains",
    dietary: ["gluten-free", "dairy-free"],
  },
  {
    id: "m5",
    name: "Truffle Risotto",
    description:
      "Carnaroli rice, Parmigiano-Reggiano, black winter truffle, and aged butter. The quintessence of Italian comfort, elevated.",
    price: 48,
    category: "mains",
    dietary: ["vegetarian", "gluten-free"],
  },
  {
    id: "m6",
    name: "Lamb Rack en Croûte",
    description:
      "Colorado lamb rack wrapped in puff pastry with mushroom duxelles, served with rosemary jus and seasonal vegetables.",
    price: 72,
    category: "mains",
  },

  // ─── Desserts ───
  {
    id: "d1",
    name: "Chocolate Soufflé",
    description:
      "Valrhona dark chocolate soufflé with crème anglaise and gold-dusted cocoa nibs. Please allow 20 minutes for preparation.",
    price: 22,
    category: "desserts",
    image: "/images/dish-dessert.jpg",
    isChefRecommended: true,
    dietary: ["vegetarian"],
  },
  {
    id: "d2",
    name: "Tarte Tatin",
    description:
      "Classic French apple tarte Tatin with Calvados caramel and Tahitian vanilla bean ice cream. A timeless indulgence.",
    price: 20,
    category: "desserts",
    dietary: ["vegetarian"],
  },
  {
    id: "d3",
    name: "Crème Brûlée",
    description:
      "Madagascar vanilla crème brûlée with a perfect caramel crust. Accompanied by lavender shortbread and fresh berries.",
    price: 18,
    category: "desserts",
    dietary: ["vegetarian", "gluten-free"],
  },
  {
    id: "d4",
    name: "Yuzu Panna Cotta",
    description:
      "Delicate yuzu-infused panna cotta with passion fruit coulis, coconut tuile, and tropical micro-herbs.",
    price: 19,
    category: "desserts",
    dietary: ["vegetarian", "gluten-free"],
    isNew: true,
  },

  // ─── Tasting Menu ───
  {
    id: "t1",
    name: "The Aurum Experience — 7 Courses",
    description:
      "A curated journey through Chef Laurent's most celebrated creations. Includes amuse-bouche, two starters, fish course, meat course, pre-dessert, and grand dessert. Wine pairing available.",
    price: 225,
    category: "tasting",
    isChefRecommended: true,
  },
  {
    id: "t2",
    name: "Seasonal Discovery — 5 Courses",
    description:
      "A celebration of the season's finest ingredients, guided by what the market offers that morning. A spontaneous culinary narrative.",
    price: 165,
    category: "tasting",
    isNew: true,
  },
  {
    id: "t3",
    name: "Vegetarian Odyssey — 6 Courses",
    description:
      "An entirely plant-driven tasting menu that proves vegetables deserve the spotlight. From root to leaf, garden to plate.",
    price: 145,
    category: "tasting",
    dietary: ["vegetarian"],
  },

  // ─── Wines ───
  {
    id: "w1",
    name: "Château Margaux 2015",
    description:
      "Premier Grand Cru Classé. Deep garnet with notes of blackcurrant, violet, and cedar. Extraordinary length and silky tannins.",
    price: 480,
    category: "wines",
    isChefRecommended: true,
  },
  {
    id: "w2",
    name: "Dom Pérignon 2012",
    description:
      "Legendary vintage champagne with brioche, citrus, and mineral complexity. The definition of celebration.",
    price: 320,
    category: "wines",
  },
  {
    id: "w3",
    name: "Opus One 2019",
    description:
      "Napa Valley icon. A Bordeaux-style blend of power and elegance, with dark fruit, espresso, and velvety texture.",
    price: 420,
    category: "wines",
  },
  {
    id: "w4",
    name: "Puligny-Montrachet 2020",
    description:
      "Premier Cru white Burgundy. Citrus blossom, hazelnut, and minerality. Perfectly balanced acidity with a long, graceful finish.",
    price: 185,
    category: "wines",
  },
];
