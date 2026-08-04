const u = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export type InstagramTile = {
  id: string;
  src: string;
  alt: string;
};

export const instagramFeed: InstagramTile[] = [
  { id: "ig1", src: u("photo-1445116572660-236099ec97a0"), alt: "Creamery Café interior" },
  { id: "ig2", src: u("photo-1641848421816-54345bb1fb47"), alt: "Lotus Biscoff thickshake" },
  { id: "ig3", src: "/images/insta-dessert.jpg", alt: "Plated dessert from Creamery" },
  { id: "ig4", src: u("photo-1509042239860-f550ce710b93"), alt: "Espresso at Creamery" },
  { id: "ig5", src: u("photo-1563805042-7684c019e1cb"), alt: "Hot fudge sundae" },
  { id: "ig6", src: "/images/insta-window.jpg", alt: "Creamery Café window light" },
] as const;

export const experienceSteps = [
  {
    step: "01",
    title: "Browse the Menu",
    description: "Explore handcrafted shakes, coffee and bakes.",
  },
  {
    step: "02",
    title: "Reserve a Table",
    description: "Book in seconds — we'll hold your corner.",
  },
  {
    step: "03",
    title: "Visit the Café",
    description: "Find us in Peelamedu, warm light and all.",
  },
  {
    step: "04",
    title: "Enjoy",
    description: "Sip, share, stay a little longer.",
  },
  {
    step: "05",
    title: "Share the Experience",
    description: "Tag us — your story becomes the menu's story.",
  },
] as const;