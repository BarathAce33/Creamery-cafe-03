import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Instagram } from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { galleryItems } from "@/data/gallery";
import { siteConfig } from "@/config/siteConfig";

export function GalleryPage() {
  const reduce = useReducedMotion();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(
    () =>
      setLightbox((v) =>
        v === null ? null : (v - 1 + galleryItems.length) % galleryItems.length
      ),
    []
  );
  const next = useCallback(
    () =>
      setLightbox((v) =>
        v === null ? null : (v + 1) % galleryItems.length
      ),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, prev, next]);

  return (
    <>
      <Seo
        title="Gallery | Inside Creamery Café — Peelamedu, Coimbatore"
        description="A visual walk through Creamery Café — golden interiors, handcrafted milkshakes, plated desserts and coffee moments from Peelamedu, Coimbatore."
      />
      <PageHero
        eyebrow="The Gallery"
        title="Moments,"
        accent="plated and poured"
        description="Golden light, chocolate drips and tables paused mid-laughter — a living scrapbook of life at Creamery."
        image="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1600&q=80"
        crumb="Gallery"
      />

      <section className="relative py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="columns-2 gap-4 [column-fill:balance] lg:columns-3 [&>*]:mb-4">
            {galleryItems.map((item, i) => (
              <Reveal
                key={item.id}
                delay={(i % 3) * 0.06}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  aria-label={`Open image: ${item.alt}`}
                  className="group relative block w-full overflow-hidden rounded-2xl shadow-soft"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-espresso-950/75 via-espresso-950/10 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <p className="text-[0.68rem] font-bold uppercase tracking-widest2 text-caramel-300">
                      Creamery
                    </p>
                    <p className="font-display text-lg font-medium text-cream-50">
                      {item.label}
                    </p>
                  </div>
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full glass-dark text-cream-50 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 flex items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card p-6 sm:px-10">
              <div>
                <h2 className="font-display text-xl font-semibold text-espresso-900 sm:text-2xl">
                  See it live every day
                </h2>
                <p className="mt-1 text-[0.88rem] text-creamtext">
                  New plates, new pours — follow the daily feed.
                </p>
              </div>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-espresso-900 px-5 text-[0.82rem] font-bold text-cream-50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso-800"
              >
                <Instagram className="h-4 w-4 text-caramel-300" />
                {siteConfig.instagramHandle}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 flex flex-col bg-espresso-950/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={galleryItems[lightbox].alt}
            onClick={close}
          >
            <div className="relative flex flex-1 items-center justify-center p-4 sm:p-10">
              <button
                type="button"
                onClick={close}
                aria-label="Close gallery"
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full glass-dark text-cream-50 transition-all hover:text-caramel-300 sm:right-6 sm:top-6"
              >
                <span className="relative h-5 w-5">
                  <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 rotate-45 bg-current" />
                  <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 -rotate-45 bg-current" />
                </span>
                <span className="sr-only">Close</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full glass-dark text-cream-50 transition-all hover:text-caramel-300 sm:left-8"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.figure
                key={lightbox}
                initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="max-h-full max-w-4xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={galleryItems[lightbox].src}
                  alt={galleryItems[lightbox].alt}
                  className="max-h-[74vh] w-auto rounded-2xl object-contain shadow-lifted"
                />
                <figcaption className="mt-5 text-center">
                  <p className="font-display text-lg text-cream-50">
                    {galleryItems[lightbox].label}
                  </p>
                  <p className="mt-1 text-[0.8rem] text-cream-200/60">
                    {lightbox + 1} / {galleryItems.length}
                  </p>
                </figcaption>
              </motion.figure>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full glass-dark text-cream-50 transition-all hover:text-caramel-300 sm:right-8"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}