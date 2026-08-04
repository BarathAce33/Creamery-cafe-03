import { Instagram } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { instagramFeed } from "@/data/instagram";
import { siteConfig } from "@/config/siteConfig";

export function InstagramSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <span className="eyebrow">Stay Close</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-espresso-900 sm:text-4xl">
              Follow the{" "}
              <em className="font-normal italic text-caramel-500">daily pour</em>
            </h2>
            <p className="mt-3 max-w-md text-[0.95rem] text-creamtext">
              Fresh bakes, limited seasonal shakes and the occasional behind-the-counter chaos.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-espresso-900 px-6 text-[0.88rem] font-bold text-cream-50 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso-800 hover:shadow-lifted"
            >
              <Instagram className="h-[18px] w-[18px] text-caramel-300" />
              {siteConfig.instagramHandle}
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {instagramFeed.map((post, i) => (
            <Reveal key={post.id} delay={(i % 6) * 0.05}>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Instagram post: ${post.alt}`}
                className="group relative block overflow-hidden rounded-2xl"
              >
                <img
                  src={post.src}
                  alt={post.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-espresso-950/0 opacity-0 transition-all duration-500 group-hover:bg-espresso-950/55 group-hover:opacity-100">
                  <Instagram className="h-7 w-7 text-cream-50" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}