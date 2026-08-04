import { Badge } from "@/components/ui/badge";
import { type MenuItem } from "@/data/menu";

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lifted">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {item.badge && (
          <div className="absolute left-4 top-4 flex flex-col gap-2">
            {item.badge === "popular" && (
              <Badge
                variant="default"
                className="bg-caramel-600 text-cream-50 shadow-soft"
              >
                Popular
              </Badge>
            )}
            {item.badge === "seasonal" && (
              <Badge
                variant="success"
                className="bg-[#1FAF5A]/90 text-white shadow-soft"
              >
                Seasonal
              </Badge>
            )}
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-espresso-900">
            {item.name}
          </h3>
          <span className="shrink-0 rounded-full bg-caramel-400/15 px-3 py-1 font-display text-[0.95rem] font-semibold text-caramel-700">
            ₹{item.price}
          </span>
        </div>
        <p className="mt-2 text-[0.84rem] leading-relaxed text-creamtext">
          {item.description}
        </p>
      </div>
    </article>
  );
}