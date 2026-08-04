import {
  Leaf,
  Flame,
  Timer,
  Armchair,
  Users,
  Coffee,
  CakeSlice,
  CupSoda,
  type LucideIcon,
} from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const features: Feature[] = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Sourced daily from local farms and neighbourhood markets.",
  },
  {
    icon: Flame,
    title: "Special Recipes",
    description: "House-famous recipes perfected over years of pouring.",
  },
  {
    icon: Timer,
    title: "Fast Service",
    description: "Made to order, yet faster than you'd expect.",
  },
  {
    icon: Armchair,
    title: "Comfort Seating",
    description: "Plush corners made for lazy afternoons and long talks.",
  },
  {
    icon: Users,
    title: "Family Friendly",
    description: "A warm room for tiny hands finding their first thickshake.",
  },
  {
    icon: Coffee,
    title: "Premium Coffee",
    description: "Single-origin beans, roasted and pulled with care.",
  },
  {
    icon: CakeSlice,
    title: "Desserts",
    description: "Baked this morning, plated with love for you.",
  },
  {
    icon: CupSoda,
    title: "Milkshakes",
    description: "Thick, hand-crafted and honestly unapologetic.",
  },
];