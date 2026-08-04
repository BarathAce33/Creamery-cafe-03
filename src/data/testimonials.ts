export type Testimonial = {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Ananya R",
    role: "Regular since opening day",
    rating: 5,
    initials: "AR",
    quote:
      "The Lotus Biscoff thickshake is genuinely the best I've had in Coimbatore — thick enough to need a while to sip, and packed with real flavour. The staff remember our order every single visit.",
  },
  {
    id: "t2",
    name: "Karthik S",
    role: "College crew · Tuesday nights",
    rating: 5,
    initials: "KS",
    quote:
      "Cozy lighting, warm interiors and burgers that actually taste home-made. We basically live here now. The sizzling brownie moment never gets old.",
  },
  {
    id: "t3",
    name: "Meghna V",
    role: "Milkshake connoisseur",
    rating: 5,
    initials: "MV",
    quote:
      "Someone finally takes cold coffee seriously. Their cold brew tonic is a revelation — citrusy, smooth and not a hint of bitterness. Beautifully plated every time.",
  },
  {
    id: "t4",
    name: "Arjun & Nithya",
    role: "Anniversary table",
    rating: 4.5,
    initials: "AN",
    quote:
      "We booked a quiet corner table for our anniversary and they made it feel like an event — candlelight, a complimentary dessert on the house. Simply lovely.",
  },
  {
    id: "t5",
    name: "Dev M",
    role: "Family Sunday ritual",
    rating: 5,
    initials: "DM",
    quote:
      "Kid-friendly chairs, quick service and ice cream that the whole family fights over. The fruit cream is a Coimbatore classic done right.",
  },
  {
    id: "t6",
    name: "Sneha P",
    role: "Instagram find",
    rating: 5,
    initials: "SP",
    quote:
      "Found them on Instagram and the photos don't lie — the space is warm, the coffee is steady and the momos with the chilli dip are unreal. My new study spot.",
  },
] as const;