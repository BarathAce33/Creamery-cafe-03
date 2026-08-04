import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={cn(
            "h-4 w-4",
            i < Math.round(count)
              ? "fill-caramel-400 text-caramel-400"
              : "fill-border text-border"
          )}
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setIndex((v) => (v + 1) % testimonials.length),
      5200
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const current = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-cream-100 py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-caramel-400/10 blur-3xl" />
      <div className="container relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Love Notes"
          title="Words from the"
          accent="regulars"
          description="Real reviews from the people who keep our churn warm."
        />

        <Reveal delay={0.12}>
          <div
            className="relative mx-auto mt-14 max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative min-h-[22rem] sm:min-h-[18rem]">
              <div className="pointer-events-none absolute -top-7 left-6 h-14 w-14 rounded-2xl bg-caramel-400/15 text-caramel-600" />
              <AnimatePresence mode="wait">
                <motion.figure
                  key={current.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="relative flex h-full flex-col items-center rounded-[2rem] border border-border/70 bg-card px-7 py-10 text-center shadow-soft sm:px-14"
                >
                  <Quote className="mb-4 h-8 w-8 text-caramel-400" aria-hidden="true" />
                  <blockquote className="font-display text-lg leading-relaxed text-espresso-900 italic sm:text-[1.35rem] sm:leading-relaxed">
                    "{current.quote}"
                  </blockquote>
                  <div className="mt-7 flex flex-col items-center gap-2.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso-900 font-display text-sm font-semibold text-caramel-300">
                      {current.initials}
                    </span>
                    <figcaption>
                      <p className="text-[0.95rem] font-bold text-espresso-900">
                        {current.name}
                      </p>
                      <p className="text-[0.8rem] text-creamtext">
                        {current.role}
                      </p>
                    </figcaption>
                    <Stars count={current.rating} />
                  </div>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-9 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() =>
                  setIndex((v) => (v - 1 + testimonials.length) % testimonials.length)
                }
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-espresso-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel-400/50 hover:text-caramel-600"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-500",
                      i === index ? "w-8 bg-caramel-500" : "w-2 bg-caramel-400/40 hover:bg-caramel-400/70"
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setIndex((v) => (v + 1) % testimonials.length)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-espresso-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel-400/50 hover:text-caramel-600"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}