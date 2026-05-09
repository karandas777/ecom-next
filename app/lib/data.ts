export const products = [
  {
    slug: "linen-field-jacket",
    name: "Linen Field Jacket",
    category: "Outerwear",
    price: 148,
    rating: 4.8,
    stock: 42,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
    color: "Moss",
    description:
      "A relaxed utility jacket cut from breathable linen with oversized patch pockets and corozo buttons.",
  },
  {
    slug: "arc-weekender-bag",
    name: "Arc Weekender Bag",
    category: "Travel",
    price: 116,
    rating: 4.7,
    stock: 25,
    image:
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80",
    color: "Ink",
    description:
      "Structured canvas weekender with recycled trim, a padded laptop sleeve, and easy-access side pockets.",
  },
  {
    slug: "terra-ceramic-set",
    name: "Terra Ceramic Set",
    category: "Home",
    price: 74,
    rating: 4.9,
    stock: 63,
    image:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80",
    color: "Clay",
    description:
      "Four stackable stoneware bowls with a satin glaze, made for weekday breakfasts and dinner tables.",
  },
  {
    slug: "runner-knit-sneaker",
    name: "Runner Knit Sneaker",
    category: "Footwear",
    price: 132,
    rating: 4.6,
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    color: "Ivory",
    description:
      "Lightweight knit trainers with a cushioned natural rubber sole and a clean everyday silhouette.",
  },
  {
    slug: "studio-task-lamp",
    name: "Studio Task Lamp",
    category: "Home Office",
    price: 98,
    rating: 4.5,
    stock: 31,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    color: "Graphite",
    description:
      "Adjustable aluminum desk lamp with warm dimming, a weighted base, and a low-glare shade.",
  },
  {
    slug: "daily-carry-wallet",
    name: "Daily Carry Wallet",
    category: "Accessories",
    price: 46,
    rating: 4.8,
    stock: 87,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80",
    color: "Cognac",
    description:
      "Slim leather card wallet with six slots, a central cash pocket, and a soft waxed finish.",
  },
];

export const orders = [
  { id: "ORD-1048", customer: "Maya Chen", status: "Delivered", total: 322, date: "May 7, 2026" },
  { id: "ORD-1047", customer: "Noah Patel", status: "Processing", total: 148, date: "May 6, 2026" },
  { id: "ORD-1046", customer: "Emma Brooks", status: "Shipped", total: 214, date: "May 5, 2026" },
  { id: "ORD-1045", customer: "Liam Stone", status: "Pending", total: 74, date: "May 4, 2026" },
];

export const users = [
  { name: "Maya Chen", email: "maya@example.com", role: "Customer", spent: 1284 },
  { name: "Noah Patel", email: "noah@example.com", role: "Customer", spent: 612 },
  { name: "Ava Rivera", email: "ava@example.com", role: "Admin", spent: 0 },
  { name: "Emma Brooks", email: "emma@example.com", role: "Customer", spent: 918 },
];
