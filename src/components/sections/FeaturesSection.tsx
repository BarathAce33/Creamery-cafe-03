import { RevealScale } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { features } from "@/data/features";
import { cn } from "@/lib/utils";

export function FeaturesSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Creamery"
          title="Everything you need for"
          accent="a perfect moment"
          description="More than a café — a warm corner to slow down, sip something handcrafted, and stay a little longer."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <RevealScale key={f.title} delay={(i % 4) * 0.06}>
              <div
                className={cn(
                  "group h-full rounded-3xl border border-border/70 bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-caramel-400/40 hover:shadow-lifted"
                )}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-caramel-400/20 to-caramel-400/5 text-caramel-600 transition-all duration-500 group-hover:from-primary group-hover:to-caramel-600 group-hover:text-primary-foreground group-hover:shadow-glow">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-espresso-900">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-creamtext">
                  {f.description}
                </p>
                <span className="mt-5 block h-px w-full bg-gradient-to-r from-caramel-400/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </RevealScale>
          ))}
        </div>
      </div>
    </section>
  );
}