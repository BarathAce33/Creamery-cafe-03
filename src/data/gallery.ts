const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  label: string;
  span: "tall" | "wide" | "square";
};

export const galleryItems: GalleryItem[] = [
  {
    id: "interior",
    src: u("photo-1445116572660-236099ec97a0"),
    alt: "The warm, golden-lit interiors of Creamery Café",
    label: "Our Room",
    span: "tall",
  },
  {
    id: "latte-art",
    src: u("photo-1541167760496-1628856ab772"),
    alt: "Barista pouring silky latte art",
    label: "Latte Art",
    span: "square",
  },
  {
    id: "biscoff",
    src: u("photo-1641848421816-54345bb1fb47"),
    alt: "Spinning a Lotus Biscoff thickshake",
    label: "Biscoff Shake",
    span: "square",
  },
  {
    id: "sundae",
    src: u("photo-1563805042-7684c019e1cb"),
    alt: "Hot fudge sundae with crushed nuts",
    label: "Sundaes",
    span: "square",
  },
  {
    id: "window",
    src: "/images/insta-window.jpg",
    alt: "Morning light through the café window",
    label: "Morning Light",
    span: "tall",
  },
  {
    id: "pancakes",
    src: u("photo-1567620905732-2d1ec7ab7445"),
    alt: "Soft pancake stack with fresh berries",
    label: "Brunch Stack",
    span: "square",
  },
  {
    id: "espresso",
    src: u("photo-1509042239860-f550ce710b93"),
    alt: "A quiet espresso on a wooden table",
    label: "Slow Mornings",
    span: "square",
  },
  {
    id: "dessert",
    src: u("photo-1759277513352-43807c83205a"),
    alt: "Gourmet dessert plated with caramel sauce and edible flowers",
    label: "The Pass",
    span: "tall",
  },
  {
    id: "burger",
    src: u("photo-1568901346375-23c9450c58cd"),
    alt: "Creamery Crunch burger stacked high",
    label: "Crunch Burger",
    span: "square",
  },
  {
    id: "croissant",
    src: u("photo-1555507036-ab1f4038808a"),
    alt: "Freshly baked flaky croissant",
    label: "Bakery",
    span: "square",
  },
  {
    id: "fireplace",
    src: u("photo-1554118811-1e0d58224f24"),
    alt: "Warm café ambience at dusk",
    label: "Golden Hour",
    span: "tall",
  },
  {
    id: "milk-pour",
    src: u("photo-1521017432531-fbd92d768814"),
    alt: "Fresh beans and cream ready for the morning churn",
    label: "Fresh Daily",
    span: "square",
  },
] as const;