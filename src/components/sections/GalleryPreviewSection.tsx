import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { galleryItems } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryPreviewSection() {
  const featured = galleryItems.slice(0, 8);
  const spans: Record<string, string> = {
    tall: "row-span-2",
    wide: "col-span-2",
    square: "",
  };

  return (
    <section className="relative overflow-hidden bg-cream-100 py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Gallery"
          title="A little look"
          accent="inside"
          description="Golden light, chocolate dials and tables mid-laughter — glimpses from a day at Creamery."
        />

        <div className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-4 sm:auto-rows-[13rem] lg:grid-cols-4">
          {featured.map((item, i) => (
            <Reveal
              key={item.id}
              delay={(i % 4) * 0.06}
              className={cn(
                "group relative overflow-hidden rounded-2xl",
                spans[item.span]
              )}
            >
              <Link to="/gallery" aria-label={`View ${item.label} in the gallery`}>
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-[0.7rem] font-bold uppercase tracking-widest2 text-caramel-300">
                    Creamery
                  </p>
                  <p className="font-display text-lg font-medium text-cream-50">
                    {item.label}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-[0.88rem] font-bold text-espresso-900 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel-400/50 hover:text-caramel-700 hover:shadow-lifted"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}