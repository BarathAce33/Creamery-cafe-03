import { ArrowDown } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { experienceSteps } from "@/data/instagram";

export function ExperienceSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Creamery Way"
          title="A visit, from"
          accent="first click to last sip"
          description="Five small steps stand between you and a table by the window."
        />

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-caramel-400/50 via-caramel-400/20 to-transparent lg:block" />
          <div className="flex flex-col items-center gap-10 lg:gap-0">
            {experienceSteps.map((step, i) => (
              <div
                key={step.step}
                className="relative flex w-full max-w-2xl flex-col items-center lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-10 lg:py-6"
              >
                {i > 0 && (
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 lg:hidden">
                    <ArrowDown className="h-5 w-5 text-caramel-400 animate-bounce" />
                  </div>
                )}
                <Reveal
                  delay={i % 2 === 0 ? 0 : 0.1}
                  className={i % 2 === 0 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-3 lg:row-start-1"}
                >
                  <div
                    className={
                      i % 2 === 0
                        ? "rounded-3xl border border-border/60 bg-card p-7 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted lg:text-right"
                        : "rounded-3xl border border-border/60 bg-card p-7 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted lg:text-left"
                    }
                  >
                    <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-caramel-600">
                      Step {step.step}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-espresso-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-creamtext">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
                <div className="relative z-10 my-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-caramel-400/40 bg-background font-display text-lg font-semibold text-caramel-600 shadow-soft lg:col-start-2 lg:row-start-1 lg:my-0">
                  <span className="absolute inset-0 rounded-full border border-caramel-400/30" />
                  {step.step}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}