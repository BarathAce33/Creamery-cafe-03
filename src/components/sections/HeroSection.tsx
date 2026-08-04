import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, UtensilsCrossed, CalendarDays } from "lucide-react";

const heroImage =
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80";

const tags = ["Handcrafted", "Artisanal Coffee", "Thick Milkshakes", "Desserts"];

export function HeroSection() {
  const reduce = useReducedMotion();
  const [activeTag, setActiveTag] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setActiveTag((v) => (v + 1) % tags.length),
      2600
    );
    return () => window.clearInterval(id);
  }, []);

  const ease = [0.21, 0.47, 0.32, 0.98] as const;

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-espresso-950">
      <div className="absolute inset-0">
        <motion.img
          src={heroImage}
          alt="The warm, golden-lit interior of Creamery Café"
          className="h-full w-full scale-105 object-cover"
          initial={{ scale: 1.18, opacity: 0.35 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-espresso-950/62" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/55 via-espresso-950/25 to-espresso-950" />
        <div className="absolute inset-0 shadow-[inset_0_0_160px_rgba(20,13,8,0.65)]" />
      </div>
      <div className="texture-grain pointer-events-none absolute inset-0" />

      <div className="relative container mx-auto max-w-7xl px-5 pb-28 pt-36 sm:px-6 sm:pb-32 sm:pt-40 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="mb-7 inline-flex items-center gap-3 rounded-full glass-dark px-5 py-2.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-caramel-300 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-caramel-300" />
            </span>
            <span className="text-[0.72rem] font-semibold uppercase tracking-widest2 text-cream-100">
              Open Today · Peelamedu, Coimbatore
            </span>
          </motion.div>

          <h1 className="font-display text-[2.7rem] leading-[1.05] font-semibold tracking-tight text-cream-50 text-glow-title sm:text-6xl lg:text-7xl">
            <motion.span
              className="block"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease }}
            >
              Crafted with <em className="font-normal italic text-caramel-300">Passion.</em>
            </motion.span>
            <motion.span
              className="block"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.42, ease }}
            >
              Served with <em className="font-normal italic text-caramel-300">Happiness.</em>
            </motion.span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.56, ease }}
            className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-cream-200/80 sm:text-lg"
          >
            A premium café experience with handcrafted beverages, desserts and
            unforgettable moments — served warm in the heart of Peelamedu.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <Link
              to="/menu"
              className="inline-flex h-[3.4rem] items-center gap-2.5 rounded-full bg-primary px-8 text-[0.95rem] font-bold text-primary-foreground shadow-lifted transition-all duration-300 hover:-translate-y-0.5 hover:bg-caramel-600"
            >
              <UtensilsCrossed className="h-[18px] w-[18px]" />
              View Menu
            </Link>
            <Link
              to="/reservations"
              className="inline-flex h-[3.4rem] items-center gap-2.5 rounded-full bg-cream-50/95 px-8 text-[0.95rem] font-bold text-espresso-900 shadow-lifted transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              <CalendarDays className="h-[18px] w-[18px] text-caramel-600" />
              Reserve Table
            </Link>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mt-14 flex items-center gap-3"
            aria-hidden="true"
          >
            <span className="text-[0.68rem] font-bold uppercase tracking-widest2 text-cream-200/55">
              Handcrafted
            </span>
            <span className="h-px w-10 bg-cream-200/25" />
            <AnimatePresence mode="wait">
              <motion.span
                key={activeTag}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease }}
                className="text-[0.78rem] font-semibold tracking-wide text-caramel-300"
              >
                {tags[activeTag]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2"
      >
        <a
          href="#story"
          aria-label="Scroll to explore"
          className="flex flex-col items-center gap-1.5 text-cream-200/60 transition-colors hover:text-cream-100"
        >
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.3em]">
            Explore
          </span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}