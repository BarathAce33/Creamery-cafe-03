import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { MenuCard } from "@/components/shared/MenuCard";
import { menuCategories } from "@/data/menu";
import { cn } from "@/lib/utils";

export function MenuPreviewSection() {
  const [active, setActive] = useState(menuCategories[0].id);
  const category =
    menuCategories.find((c) => c.id === active) ?? menuCategories[0];

  return (
    <section id="menu-preview" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-caramel-400/10 blur-3xl" />
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Menu"
          title="Crafted for every"
          accent="craving"
          description="From slow-poured coffee to the thickest thickshakes in town — explore what's waiting for you."
        />

        <Reveal delay={0.15}>
          <div
            className="hide-scrollbar mt-12 flex gap-2.5 overflow-x-auto pb-2 sm:justify-center"
            role="tablist"
            aria-label="Menu categories"
          >
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={active === cat.id}
                onClick={() => setActive(cat.id)}
                className={cn(
                  "shrink-0 rounded-full px-5 py-2.5 text-[0.85rem] font-bold transition-all duration-300",
                  active === cat.id
                    ? "bg-espresso-900 text-cream-50 shadow-soft"
                    : "border border-border bg-card text-creamtext hover:border-caramel-400/50 hover:text-espresso-900"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {category.items.slice(0, 6).map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.1}>
          <div className="mt-12 text-center">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-8 py-4 text-[0.92rem] font-bold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-caramel-600 hover:shadow-lifted"
            >
              Explore the Full Menu
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}