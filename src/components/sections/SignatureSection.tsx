import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { signatureProducts } from "@/data/menu";
import { cn } from "@/lib/utils";

export function SignatureSection() {
  return (
    <section className="relative overflow-hidden bg-espresso-950 py-24 text-cream-50 sm:py-32">
      <div className="texture-grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-caramel-600/15 blur-3xl" />

      <div className="container relative mx-auto max-w-7xl">
        <SectionHeading
          dark
          eyebrow="Signature Creations"
          title="The dishes people"
          accent="drive across town for"
          description="Four icons of the Creamery menu — each one plated the same way, every single day."
        />

        <div className="mt-14 flex flex-col gap-7">
          {signatureProducts.map((product, i) => (
            <Reveal
              key={product.id}
              delay={(i % 2) * 0.08}
              direction={i % 2 === 0 ? "right" : "left"}
            >
              <article
                className={cn(
                  "group relative grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition-all duration-500 hover:border-caramel-400/40 hover:bg-white/[0.06] sm:grid-cols-2",
                  i % 2 === 1 && "sm:grid-flow-dense"
                )}
              >
                <div
                  className={cn(
                    "relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[24rem]",
                    i % 2 === 1 && "sm:col-start-2"
                  )}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/70 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-espresso-950/40" />
                  <span className="absolute left-5 top-5 rounded-full glass-dark px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-widest2 text-caramel-300">
                    {product.tag}
                  </span>
                </div>

                <div
                  className={cn(
                    "flex flex-col justify-center p-8 sm:p-12",
                    i % 2 === 1 && "sm:col-start-1 sm:row-start-1"
                  )}
                >
                  <p className="text-[0.72rem] font-bold uppercase tracking-widest2 text-caramel-300">
                    {product.kicker}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-cream-50 sm:text-3xl">
                    {product.name}
                  </h3>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-cream-200/70">
                    {product.description}
                  </p>
                  <div className="mt-7 flex items-center gap-5">
                    <span className="font-display text-2xl font-semibold text-caramel-300">
                      ₹{product.price}
                    </span>
                    <Link
                      to="/reservations"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-cream-200/25 px-5 text-[0.82rem] font-bold text-cream-100 transition-all duration-300 hover:border-caramel-400 hover:text-caramel-300"
                    >
                      Reserve yours
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}