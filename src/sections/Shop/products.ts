// Placeholder products shown in the Shop section.
// Replaced by the real product list (and later the API) in task 4.

export type Category = { id: string; label: string };

export type Product = {
  id: string;
  category: string;
  name: string;
  meta: string;
  // Photo is a crop of a larger picture; leave `img` out when there is none yet
  img?: string;
  alt?: string;
  crop?: { width: string; left: string; top: string };
  lowStock?: boolean;
  hasGrindOption?: boolean;
};

export const CATEGORIES: Category[] = [
  { id: "all", label: "All" },
  { id: "bars", label: "Chocolate bars" },
  { id: "spreads", label: "Spreads and jars" },
  { id: "coffee", label: "Coffee beans" },
  { id: "gifts", label: "Snacks and gifts" },
  { id: "ware", label: "Drinkware" },
];

const SHELVES = "/img/shelves.jpg";
const BAR = "/img/pastries.jpg";

export const PRODUCTS: Product[] = [
  {
    id: "bar",
    category: "bars",
    name: "Artisan Dark Bar",
    meta: "Single origin · [cacao %] · [weight]",
    img: BAR,
    alt: "Artisan chocolate bar in kraft wrapper",
    crop: { width: "220%", left: "-40.2%", top: "-24.3%" },
  },
  {
    id: "boxbars",
    category: "bars",
    name: "Milk Chocolate Bar Box",
    meta: "[Count] bars · [tasting notes]",
    img: SHELVES,
    alt: "Boxes of chocolate bars on a shelf",
    crop: { width: "420%", left: "-210.4%", top: "-168.4%" },
  },
  {
    id: "jar",
    category: "spreads",
    name: "Chocolate Spread Jar",
    meta: "[Flavour] · [weight]",
    img: SHELVES,
    alt: "Row of chocolate spread jars",
    crop: { width: "420%", left: "-212.5%", top: "-86.3%" },
  },
  {
    id: "tub",
    category: "spreads",
    name: "Family Chocolate Tub",
    meta: "For sharing · [weight]",
    img: SHELVES,
    alt: "Red tubs of chocolate spread",
    crop: { width: "420%", left: "-210.4%", top: "-127.3%" },
    lowStock: true,
  },
  {
    id: "beans",
    category: "coffee",
    name: "House Espresso Beans",
    meta: "[Region], Ethiopia · [notes] · [weight]",
    img: BAR,
    alt: "Roasted coffee beans on marble",
    crop: { width: "280%", left: "-146%", top: "-58.2%" },
    hasGrindOption: true,
  },
  {
    id: "pouch",
    category: "gifts",
    name: "Chocolate Snack Pouch",
    meta: "[Variety] · [weight]",
    img: SHELVES,
    alt: "Colourful snack pouches on a shelf",
    crop: { width: "320%", left: "-30%", top: "-52.4%" },
  },
  {
    id: "gift",
    category: "gifts",
    name: "Gift Assortment",
    meta: "Boxed selection · [count] pieces",
    img: SHELVES,
    alt: "Red and purple gift boxes of chocolate",
    crop: { width: "420%", left: "-298.6%", top: "-168.4%" },
  },
  {
    id: "cup",
    category: "ware",
    name: "Sweet World Cup",
    meta: "Ceramic · [volume]",
  },
];
