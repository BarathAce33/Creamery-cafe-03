const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: "popular" | "seasonal";
};

export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "coffee",
    label: "Coffee",
    blurb: "Single-origin beans, slow roasted in-house.",
    items: [
      {
        id: "cappuccino",
        name: "Classic Cappuccino",
        description: "Velvety micro-foam over a double shot of our signature house roast.",
        price: 140,
        image: u("photo-1509042239860-f550ce710b93"),
        badge: "popular",
      },
      {
        id: "espresso",
        name: "Espresso",
        description: "A bold, single-origin shot pulled to a perfect 25 seconds.",
        price: 110,
        image: u("photo-1514432324607-a09d9b4aefdd"),
      },
      {
        id: "latte",
        name: "Café Latte",
        description: "Slow-steamed milk and silky crema, the way mornings should begin.",
        price: 160,
        image: u("photo-1541167760496-1628856ab772"),
      },
      {
        id: "cold-brew",
        name: "Cold Brew Tonic",
        description: "Slow-steeped for 18 hours, served over citrus tonic and ice.",
        price: 190,
        image: u("photo-1461023058943-07fcbe16d735"),
        badge: "seasonal",
      },
      {
        id: "vietnamese-iced",
        name: "Vietnamese Iced Coffee",
        description: "Condensed-milk sweetness cutting through deep roasted strength.",
        price: 180,
        image: u("photo-1517701604599-bb29b565090c"),
      },
      {
        id: "mocha-hazelnut",
        name: "Mocha Hazelnut",
        description: "Espresso, Belgian cocoa and roasted hazelnut, crowned with cream.",
        price: 210,
        image: u("photo-1495474472287-4d71bcdd2085"),
        badge: "popular",
      },
    ],
  },
  {
    id: "tea",
    label: "Tea",
    blurb: "Loose-leaf blends brewed the slow way.",
    items: [
      {
        id: "masala-chai",
        name: "Masala Chai",
        description: "Hand-milled spices simmered with fresh milk and Assam leaves.",
        price: 110,
        image: u("photo-1571934811356-5cc061b6821f"),
        badge: "popular",
      },
      {
        id: "english-breakfast",
        name: "Classic English Breakfast",
        description: "A brisk, malty cup with a bright amber finish.",
        price: 130,
        image: u("photo-1597481499750-3e6b22637e12"),
      },
      {
        id: "kahwa",
        name: "Kashmiri Kahwa",
        description: "Green tea with saffron, almonds and a whisper of rose.",
        price: 150,
        image: u("photo-1536098561742-ca998e48cbcc"),
        badge: "seasonal",
      },
      {
        id: "iced-peach",
        name: "Iced Peach Green Tea",
        description: "Sun-steeped green tea shaken with stone-fruit and mint.",
        price: 170,
        image: u("photo-1544145945-f90425340c7e"),
      },
      {
        id: "chamomile",
        name: "Blueberry Chamomile",
        description: "A calming floral cup with a soft berry undertone.",
        price: 160,
        image: u("photo-1594631252845-29fc4cc8cde9"),
      },
      {
        id: "moroccan-mint",
        name: "Moroccan Mint",
        description: "Spearmint folded through gunpowder green tea.",
        price: 140,
        image: u("photo-1597318181409-cf64d0b5d8a2"),
      },
    ],
  },
  {
    id: "milkshakes",
    label: "Milkshakes",
    blurb: "The Gold Standard in Milkshakes. Thick, hand-crafted, unforgettable.",
    items: [
      {
        id: "lotus-biscoff",
        name: "Lotus Biscoff Thickshake",
        description: "Caramelised biscuit blended into thick vanilla soft serve.",
        price: 249,
        image: u("photo-1641848421816-54345bb1fb47"),
        badge: "popular",
      },
      {
        id: "oreo-cream",
        name: "Oreo Cream Shake",
        description: "Crushed cookie crumb and feather-light cream swirls.",
        price: 219,
        image: u("photo-1553787499-6f9133860278"),
        badge: "popular",
      },
      {
        id: "kitkat",
        name: "KitKat Crunch Shake",
        description: "Crisp chocolate wafers folded through vanilla ice cream.",
        price: 229,
        image: u("photo-1563729784474-d77dbb933a9e"),
      },
      {
        id: "belgian-chocolate",
        name: "Belgian Chocolate Shake",
        description: "Single-origin dark chocolate melted into dairy-rich cream.",
        price: 239,
        image: u("photo-1572490122747-3968b75cc699"),
      },
      {
        id: "salted-caramel",
        name: "Salted Caramel Shake",
        description: "Sea-salt caramel ribbon with a hint of warm toffee.",
        price: 239,
        image: u("photo-1579954115545-a95591f28bfc"),
        badge: "seasonal",
      },
      {
        id: "strawberry-cheesecake",
        name: "Strawberry Cheesecake Shake",
        description: "Baked cheesecake bites in a rosy strawberry shake.",
        price: 259,
        image: u("photo-1553787499-6f9133860278"),
      },
      {
        id: "nutella",
        name: "Nutella Dream Shake",
        description: "Hazelnut cocoa blended with roasted hazelnut praline.",
        price: 259,
        image: u("photo-1551782450-40537687757d"),
        badge: "popular",
      },
    ],
  },
  {
    id: "ice-cream",
    label: "Ice Cream",
    blurb: "Small-batch, churned slowly every morning.",
    items: [
      {
        id: "belgian-scoop",
        name: "Belgian Chocolate Scoop",
        description: "Deep cocoa from 70% dark Belgian couverture.",
        price: 120,
        image: u("photo-1563805042-7684c019e1cb"),
      },
      {
        id: "mango-scoop",
        name: "Mango Alphonso Scoop",
        description: "Saffron-laced, churned with Alphonso pulp.",
        price: 130,
        image: u("photo-1488900128323-21503983a07e"),
        badge: "seasonal",
      },
      {
        id: "vanilla",
        name: "Classic Vanilla Bean",
        description: "Madagascan vanilla flecks in rich double cream.",
        price: 110,
        image: u("photo-1505394033641-40c6ad1178d7"),
      },
      {
        id: "caramel-sundae",
        name: "Caramel Crunch Sundae",
        description: "Swirls of caramel, crushed praline and chantilly.",
        price: 199,
        image: u("photo-1563805042-7684c019e1cb"),
        badge: "popular",
      },
      {
        id: "hot-fudge",
        name: "Hot Fudge Sundae",
        description: "Warm fudge over vanilla soft serve with roasted almonds.",
        price: 219,
        image: u("photo-1557142046-c704a3adf364"),
      },
      {
        id: "brownie-fudge",
        name: "Brownie Fudge Sundae",
        description: "Baked fudge brownie, ice cream, warm chocolate ripple.",
        price: 249,
        image: u("photo-1606313564200-e75d5e30476c"),
        badge: "popular",
      },
      {
        id: "fresh-fruit-cream",
        name: "Fresh Fruit Cream",
        description: "Seasonal fruits folded into whipped cream and vanilla.",
        price: 169,
        image: u("photo-1484723091739-30a097e8f929"),
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    blurb: "Baked this morning, plated with love.",
    items: [
      {
        id: "molten-lava",
        name: "Molten Chocolate Lava",
        description: "Warm dark centres that pour out with the first cut.",
        price: 189,
        image: u("photo-1606313564200-e75d5e30476c"),
        badge: "popular",
      },
      {
        id: "sizzling-brownie",
        name: "Sizzling Brownie",
        description: "Walnut brownie sizzling on a skillet with vanilla ice cream.",
        price: 229,
        image: u("photo-1563729784474-d77dbb933a9e"),
        badge: "popular",
      },
      {
        id: "cheesecake",
        name: "New York Cheesecake",
        description: "Dense, creamy and finished with a buttery biscuit base.",
        price: 249,
        image: u("photo-1533134242443-d4fd215305ad"),
        badge: "seasonal",
      },
      {
        id: "tiramisu",
        name: "Tiramisu",
        description: "Mascarpone layers, coffee-soaked savoiardi, cocoa dust.",
        price: 239,
        image: u("photo-1551024506-0bccd828d307"),
      },
      {
        id: "waffle-stack",
        name: "Blueberry Waffle Stack",
        description: "Crisp waffles, vanilla bean ice cream and warm blueberry compote.",
        price: 259,
        image: u("photo-1562376552-0d160a2f238d"),
        badge: "popular",
      },
      {
        id: "pancake-stack",
        name: "Caramel Pancake Stack",
        description: "Buttermilk pancakes, salted caramel and shards of toffee.",
        price: 249,
        image: u("photo-1567620905732-2d1ec7ab7445"),
      },
      {
        id: "french-toast",
        name: "French Toast Royale",
        description: "Brioche custard with crème brûlée caramel and berries.",
        price: 229,
        image: u("photo-1484723091739-30a097e8f929"),
      },
    ],
  },
  {
    id: "snacks",
    label: "Snacks",
    blurb: "Gourmet comfort food, made to order.",
    items: [
      {
        id: "creamery-burger",
        name: "Creamery Crunch Burger",
        description: "Char-grilled patty layered with fire-roasted vegetables and cheese smoke.",
        price: 189,
        image: u("photo-1568901346375-23c9450c58cd"),
        badge: "popular",
      },
      {
        id: "peri-burger",
        name: "Peri-Peri Chicken Burger",
        description: "Juicy spatchcocked chicken with lemon-herb peri-peri mayo.",
        price: 219,
        image: u("photo-1550547660-d9450f859349"),
      },
      {
        id: "veggie-supreme",
        name: "Veggie Supreme Burger",
        description: "Spiced chickpea patty, pickled vegetables and garlic aioli.",
        price: 179,
        image: u("photo-1528735602780-2552fd46c7af"),
      },
      {
        id: "chicken-momos",
        name: "Steamed Chicken Momos",
        description: "Hand-folded, served with a fiery chilli coconut dip.",
        price: 169,
        image: u("photo-1757445060057-f86bbb3de1e2"),
        badge: "popular",
      },
      {
        id: "peri-fries",
        name: "Peri-Peri Fries",
        description: "Gluten-crisped fries tossed in smoky peri-peri salt.",
        price: 149,
        image: u("photo-1573080496219-bb080dd4f877"),
      },
      {
        id: "garlic-bread",
        name: "Cheesy Garlic Bread",
        description: "Baked sourdough with triple-melt cheese and roasted garlic.",
        price: 159,
        image: u("photo-1751199592465-f142293a8cc6"),
      },
      {
        id: "margherita",
        name: "Classic Margherita Pizza",
        description: "Blistered base, San Marzano, fresh basil and burrata.",
        price: 249,
        image: u("photo-1565299624946-b28f40a0ae38"),
      },
    ],
  },
];

export const signatureProducts = [
  {
    id: "lotus-biscoff",
    name: "Lotus Biscoff Thickshake",
    kicker: "The Gold Standard in Milkshakes",
    description:
      "Our most-loved creation — caramelised Biscoff folded into thick, hand-churned vanilla soft serve, finished with whipped cream, cookie crumbs and a whole biscuit on top.",
    price: 249,
    image: u("photo-1641848421816-54345bb1fb47", 1000),
    tag: "Bestseller",
  },
  {
    id: "sizzling-brownie",
    name: "Sizzling Brownie",
    kicker: "Hot & Cold, on a Skillet",
    description:
      "A warm walnut brownie meets vanilla bean ice cream, pouring molten chocolate across a sizzling iron skillet at your table. Pure theatre, pure comfort.",
    price: 229,
    image: u("photo-1606313564200-e75d5e30476c", 1000),
    tag: "Signature",
  },
  {
    id: "pour-over",
    name: "Pour-Over Ritual",
    kicker: "Brewed to Order",
    description:
      "Single-origin beans hand-poured in a slow bloom. Nutty, never bitter — a quiet ceremony in every cup, served at the window with the street beyond.",
    price: 190,
    image: u("photo-1541167760496-1628856ab772", 1000),
    tag: "House Honour",
  },
  {
    id: "sundae",
    name: "Caramel Crunch Sundae",
    kicker: "Melted Gold",
    description:
      "Layers of vanilla bean soft serve, warm caramel, honey praline and chantilly cream. Built to be eaten slowly, then licked clean.",
    price: 199,
    image: u("photo-1563805042-7684c019e1cb", 1000),
    tag: "Fan Favourite",
  },
] as const;