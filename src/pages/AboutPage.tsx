import { Link } from "react-router-dom";
import {
  ArrowRight,
  Coffee,
  CupSoda,
  Heart,
  IceCream,
  Sparkles,
  Star,
} from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal, RevealScale } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig, whatsappLink } from "@/config/siteConfig";

const values = [
  {
    icon: CupSoda,
    title: "Thick by choice",
    text: "We'd rather a spoon stand up in your shake than water it down for speed.",
  },
  {
    icon: Coffee,
    title: "Slow over fast",
    text: "Espresso pulled with patience, chai simmered to order — flavour cannot be rushed.",
  },
  {
    icon: IceCream,
    title: "Real ingredients",
    text: "Local cream, Alphonso mangoes, single-origin beans. No powders, no shortcuts.",
  },
  {
    icon: Sparkles,
    title: "Made in the moment",
    text: "Nothing sits on a shelf. Your order is prepared the second it's placed.",
  },
];

const milestones = [
  { year: "Chapter One", title: "The first churn", text: "A small counter, one machine, and a stubborn belief in thick shakes." },
  { year: "Chapter Two", title: "The window seats", text: "We grew into the room you see today — warm light and all." },
  { year: "Chapter Three", title: "House roasts", text: "Coffee moved to the centre of the bar, roasted for our own cups." },
  { year: "Chapter Four", title: "Peelamedu's favourite", text: "A neighbourhood ritual for students, families and first dates." },
];

const stats = [
  { value: "40+", label: "Handcrafted items" },
  { value: "100%", label: "Fresh & local" },
  { value: "7", label: "Days open weekly" },
  { value: "∞", label: "Happy moments" },
];

export function AboutPage() {
  return (
    <>
      <Seo
        title="About Us | Creamery Café — Our Story in Peelamedu, Coimbatore"
        description="The story of Creamery Café — handcrafted milkshakes, artisanal coffee and warm hospitality in Peelamedu, Coimbatore."
      />
      <PageHero
        eyebrow="Our Story"
        title="Years of"
        accent="honest flavour"
        description="How a tiny milkshake counter in Peelamedu became a neighbourhood ritual."
        image="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=80"
        crumb="About"
      />

      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="container mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal direction="right">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="arch-frame overflow-hidden shadow-lifted">
                  <img
                    src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1100&q=80"
                    alt="Inside the café — warm wood, soft light and a busy bar"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-7 left-6 flex items-center gap-3 rounded-2xl glass-light px-6 py-4 shadow-lifted">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Heart className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-espresso-900">
                      Made with love
                    </p>
                    <p className="text-[0.75rem] font-semibold uppercase tracking-widest text-creamtext">
                      Since 2014
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <span className="eyebrow">Who we are</span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.15] tracking-tight text-espresso-900 sm:text-4xl">
                  Creamery is what happens when a family{" "}
                  <em className="font-normal italic text-caramel-500">
                    refuses to compromise
                  </em>
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 text-[1rem] leading-relaxed text-creamtext">
                  We started with a simple question: why can't a café serve a
                  milkshake that tastes like real ice cream and real milk?
                  Years on, the answer is still our entire philosophy — keep
                  it thick, keep it honest, and keep it warm.
                </p>
                <p className="mt-4 text-[1rem] leading-relaxed text-creamtext">
                  Today, the barista who pulls your espresso is the same person
                  who greets you by name. The family recipes haven't changed,
                  and neither has the smile that comes with every plate.
                </p>
              </Reveal>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((s, i) => (
                  <RevealScale key={s.label} delay={i * 0.06}>
                    <div className="rounded-2xl border border-border/60 bg-card p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                      <p className="font-display text-2xl font-semibold text-caramel-600">
                        {s.value}
                      </p>
                      <p className="mt-1 text-[0.72rem] font-semibold uppercase tracking-wider text-creamtext">
                        {s.label}
                      </p>
                    </div>
                  </RevealScale>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream-100 py-24 sm:py-28">
        <div className="container mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What we stand for"
            title="Four promises we"
            accent="never break"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <RevealScale key={v.title} delay={(i % 4) * 0.07}>
                <div className="group h-full rounded-3xl border border-border/70 bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lifted">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-caramel-400/15 text-caramel-600 transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                    <v.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-espresso-900">
                    {v.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-creamtext">
                    {v.text}
                  </p>
                </div>
              </RevealScale>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 sm:py-28">
        <div className="container mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The journey"
            title="Moments that"
            accent="made us"
          />
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="pointer-events-none absolute left-[1.35rem] top-0 h-full w-px bg-gradient-to-b from-caramel-400/60 via-caramel-400/30 to-transparent sm:left-1/2" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={
                    i % 2 === 0
                      ? "relative sm:flex sm:justify-start"
                      : "relative sm:flex sm:justify-end"
                  }
                >
                  <Reveal
                    direction={i % 2 === 0 ? "right" : "left"}
                    className={i % 2 === 0 ? "sm:w-1/2 sm:pr-12" : "sm:w-1/2 sm:pl-12"}
                  >
                    <div
                      className={
                        i % 2 === 0
                          ? "ml-12 rounded-2xl border border-border/60 bg-card p-6 shadow-soft sm:ml-0 sm:text-right"
                          : "ml-12 rounded-2xl border border-border/60 bg-card p-6 shadow-soft sm:ml-0"
                      }
                    >
                      <p className="font-display text-lg font-semibold text-caramel-600">
                        {m.year}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-espresso-900">
                        {m.title}
                      </h3>
                      <p className="mt-2 text-[0.9rem] leading-relaxed text-creamtext">
                        {m.text}
                      </p>
                    </div>
                  </Reveal>
                  <span className="absolute left-0 top-7 flex h-11 w-11 items-center justify-center rounded-full border-2 border-caramel-400/40 bg-background sm:left-1/2 sm:-translate-x-1/2">
                    <Star className="h-4 w-4 fill-caramel-400 text-caramel-400" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 sm:py-28">
        <div className="container mx-auto max-w-7xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso-900 px-8 py-16 text-center text-cream-50 sm:px-16">
              <div className="texture-grain pointer-events-none absolute inset-0" />
              <Reveal delay={0.05}>
                <h2 className="mx-auto max-w-xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  Come taste it for yourself —{" "}
                  <em className="font-normal italic text-caramel-300">
                    the first sip is on us
                  </em>
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    to="/reservations"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[0.9rem] font-bold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-caramel-600"
                  >
                    Reserve a Table
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={whatsappLink("Hi Creamery Café! Tell me about today's specials.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center rounded-full border border-cream-200/25 px-7 text-[0.9rem] font-bold text-cream-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel-400 hover:text-caramel-300"
                  >
                    Say hello on WhatsApp
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <p className="mt-6 text-[0.82rem] text-cream-200/55">
                  {siteConfig.fullAddress}
                </p>
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}