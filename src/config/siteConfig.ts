export const siteConfig = {
  name: "Creamery Café",
  legalName: "Creamery The Classic Cafe",
  tagline: "Crafted with Passion. Served with Happiness.",
  description:
    "Premium café in Peelamedu, Coimbatore — handcrafted milkshakes, artisanal coffee, ice creams, desserts and snacks.",
  url: "https://creamery-cbe.com",
  logo: "/images/logo-256.png",
  phone: "+917305503185",
  phoneDisplay: "+91 73055 03185",
  whatsappNumber: "917305503185",
  address: "124, Ram Lakshman Nagar, Peelamedu",
  city: "Coimbatore",
  state: "Tamil Nadu",
  pincode: "641004",
  fullAddress: "124, Ram Lakshman Nagar, Peelamedu, Coimbatore, Tamil Nadu 641004",
  hours: [
    { day: "Monday – Friday", time: "11:00 AM – 11:30 PM" },
    { day: "Saturday", time: "11:00 AM – 11:30 PM" },
    { day: "Sunday", time: "11:00 AM – 11:30 PM" },
  ],
  mapsEmbed:
    "https://maps.google.com/maps?q=Creamery+Caf%C3%A9+Coimbatore&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Creamery+Caf%C3%A9+Coimbatore",
  instagram: "https://www.instagram.com/creamery_cbe/",
  instagramHandle: "@creamery_cbe",
  zomato: "https://www.zomato.com/coimbatore/creamery-the-classic-cafe-peelamedu",
  email: "hello@creamery-cbe.com",
  social: {
    instagram: "https://www.instagram.com/creamery_cbe/",
    facebook: "https://www.facebook.com/creamerycbe",
    google: "https://www.google.com/maps/search/?api=1&query=Creamery+Caf%C3%A9+Coimbatore",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reservations", href: "/reservations" },
  { label: "Contact", href: "/contact" },
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
