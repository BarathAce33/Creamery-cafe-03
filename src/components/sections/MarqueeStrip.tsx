const words = [
  "Fresh Daily",
  "Handcrafted Shakes",
  "Single-Origin Coffee",
  "Small-Batch Ice Cream",
  "Baked this Morning",
  "Peelamedu's Favourite",
];

export function MarqueeStrip() {
  const row = [...words, ...words];
  return (
    <section className="relative overflow-hidden border-y border-caramel-400/20 bg-espresso-900 py-5">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-[0.95rem] font-medium uppercase tracking-[0.22em] text-cream-200/70">
              {word}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-caramel-400" />
          </span>
        ))}
      </div>
    </section>
  );
}