import { Link } from "react-router-dom";
import { ArrowRight, Award, Heart, Sparkles } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";

const storyImage =
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80";

const reasons = [
  {
    icon: Award,
    title: "Premium ingredients",
    text: "Locally sourced cream, single-origin beans and real fruit — nothing artificial.",
  },
  {
    icon: Sparkles,
    title: "Freshly prepared",
    text: "Every shake, brew and bake is made to order, moments before it reaches you.",
  },
  {
    icon: Heart,
    title: "Cozy ambience",
    text: "Warm light, soft corners and music at just the right volume.",
  },
  {
    icon: Heart,
    title: "Quality service",
    text: "A team that remembers your name — and your regular order.",
  },
];

export function StorySection() {
  return (
    <section id="story" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-16 h-72 w-72 rounded-full bg-caramel-400/10 blur-3xl" />
      <div className="container mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="right" className="relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="overflow-hidden rounded-[2rem] rounded-tl-[9rem] shadow-lifted">
                <img
                  src={storyImage}
                  alt="Inside Creamery Café — warm wooden interiors and soft light"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 hidden rounded-3xl glass-light px-7 py-6 shadow-lifted sm:block lg:-right-8">
                <p className="font-display text-4xl font-semibold text-caramel-600">
                  100%
                </p>
                <p className="mt-1 text-[0.78rem] font-semibold uppercase tracking-widest text-creamtext">
                  Handcrafted, always
                </p>
              </div>
              <div className="absolute -top-6 left-6 animate-float-slow">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lifted">
                  <Award className="h-7 w-7" />
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow">Our Story</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-3xl leading-[1.15] font-semibold tracking-tight text-espresso-900 sm:text-4xl lg:text-[2.75rem]">
                A small café with a{" "}
                <em className="font-normal italic text-caramel-500">
                  big heart
                </em>{" "}
                for milkshakes
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-[1rem] leading-relaxed text-creamtext">
                Creamery began as a tiny counter in Peelamedu with one ice
                cream machine, a borrowed milk churn and an idea — that a
                milkshake, made honestly with real cream and real flavour,
                could become the best part of someone's day.
              </p>
              <p className="mt-4 text-[1rem] leading-relaxed text-creamtext">
                And today, we're still churning the same way. Every cup is
                handcrafted, every dessert plated with care, and every guest is
                treated like a regular we've known for years.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <Reveal key={r.title} delay={0.1 + i * 0.07}>
                  <div className="group flex h-full items-start gap-4 rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-caramel-400/15 text-caramel-600 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <r.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-[1.02rem] font-semibold text-espresso-900">
                        {r.title}
                      </h3>
                      <p className="mt-1 text-[0.84rem] leading-relaxed text-creamtext">
                        {r.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.35}>
              <Link
                to="/about"
                className="group mt-9 inline-flex items-center gap-2 text-[0.92rem] font-bold text-caramel-600 transition-colors hover:text-caramel-700"
              >
                Read the full story
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}