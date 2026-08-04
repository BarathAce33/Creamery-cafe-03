import { motion, useReducedMotion } from "framer-motion";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  image: string;
  crumb: string;
};

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  image,
  crumb,
}: PageHeroProps) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-espresso-950 pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0">
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="h-full w-full scale-105 object-cover"
        />
        <div className="absolute inset-0 bg-espresso-950/78" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/60 via-transparent to-espresso-950" />
      </div>
      <div className="texture-grain absolute inset-0 pointer-events-none" />

      <div className="relative container mx-auto max-w-7xl text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <span className="eyebrow-centered text-caramel-300">
            {eyebrow}
          </span>
          <h1
            className={cn(
              "mt-6 font-display text-4xl leading-[1.1] font-semibold tracking-tight text-cream-50 sm:text-5xl lg:text-6xl text-glow-title"
            )}
          >
            {title}{" "}
            {accent && (
              <em className="font-normal italic text-caramel-300">{accent}</em>
            )}
          </h1>
          {description && (
            <p className="mx-auto mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-cream-200/75">
              {description}
            </p>
          )}
          <div className="mt-8 flex justify-center">
            <Breadcrumb crumb={crumb} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}