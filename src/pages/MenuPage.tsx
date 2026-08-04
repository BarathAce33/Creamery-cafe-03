import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Search, SearchX } from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { PageHero } from "@/components/shared/PageHero";
import { MenuCard } from "@/components/shared/MenuCard";
import { Reveal } from "@/components/shared/Reveal";
import { menuCategories, type MenuItem } from "@/data/menu";
import { whatsappLink } from "@/config/siteConfig";
import { cn } from "@/lib/utils";

export function MenuPage() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    let groups = menuCategories
      .map((cat) => ({ ...cat, items: cat.items.slice(0, 100) }))
      .filter(() => true);

    if (active !== "all") {
      groups = groups.filter((g) => g.id === active);
    }

    const q = query.trim().toLowerCase();
    if (q) {
      const match = (item: MenuItem) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      groups = groups
        .map((g) => ({ ...g, items: g.items.filter(match) }))
        .filter((g) => g.items.length > 0);
    }

    return groups;
  }, [active, query]);

  const totalShown = filtered.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <Seo
        title="Menu | Creamery Café — Milkshakes, Coffee, Desserts & More in Coimbatore"
        description="Browse the full Creamery Café menu — artisanal coffee, the Gold Standard milkshakes, small-batch ice cream, desserts and handcrafted snacks. Reserve or order on WhatsApp."
      />
      <PageHero
        eyebrow="The Menu"
        title="Crafted"
        accent="for every craving"
        description="Coffee that's been pulled patiently. Shakes that are thick by choice. Desserts baked this morning. Browse or search your next favourite."
        image="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80"
        crumb="Menu"
      />

      <section className="relative py-16 sm:py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="hide-scrollbar flex gap-2.5 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Menu categories"
            >
              {[{ id: "all", label: "All Items" }, ...menuCategories].map((cat) => (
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

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the menu…"
                aria-label="Search the menu"
                className="h-12 w-full rounded-full border border-input bg-card pl-11 pr-4 text-[0.9rem] shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {totalShown === 0 ? (
            <div className="mt-16 flex flex-col items-center py-16 text-center">
              <SearchX className="h-12 w-12 text-caramel-400" />
              <h2 className="mt-5 font-display text-2xl font-semibold text-espresso-900">
                Nothing matches "{query}"
              </h2>
              <p className="mt-2 max-w-sm text-[0.92rem] text-creamtext">
                Try "shake", "biscoff" or "brownie" — or message us and we'll
                point you to a favourite.
              </p>
            </div>
          ) : (
            <div className="mt-10 space-y-16">
              {filtered.map((category) => (
                <div key={category.id}>
                  <Reveal>
                    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border/70 pb-4">
                      <div>
                        <h2 className="font-display text-2xl font-semibold text-espresso-900 sm:text-3xl">
                          {category.label}
                        </h2>
                        <p className="mt-1 text-[0.85rem] text-creamtext">
                          {category.blurb}
                        </p>
                      </div>
                      <span className="rounded-full bg-caramel-400/15 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-widest text-caramel-700">
                        {category.items.length}{" "}
                        {category.items.length === 1 ? "item" : "items"}
                      </span>
                    </div>
                  </Reveal>
                  <motion.div
                    layout
                    className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    <AnimatePresence mode="popLayout">
                      {category.items.map((item) => (
                        <motion.div
                          key={item.id}
                          layout={!reduce}
                          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                          <MenuCard item={item} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              ))}
            </div>
          )}

          <Reveal delay={0.1}>
            <div className="mt-20 overflow-hidden rounded-[2rem] bg-espresso-900 px-8 py-12 text-center text-cream-50 sm:px-14">
              <div className="texture-grain pointer-events-none absolute inset-0" />
              <div className="relative">
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  Can't decide?{" "}
                  <em className="font-normal italic text-caramel-300">
                    Let us recommend.
                  </em>
                </h2>
                <p className="mx-auto mt-3 max-w-md text-[0.92rem] text-cream-200/65">
                  Message what you're craving and our team will suggest the
                  perfect shake, dessert or meal for today.
                </p>
                <a
                  href={whatsappLink(
                    "Hi Creamery Café! Can you suggest something for me today?"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-[#1FAF5A] px-7 text-[0.9rem] font-bold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#178E49]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}