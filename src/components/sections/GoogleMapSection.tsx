import { ExternalLink, MapPin, Clock, Phone } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig } from "@/config/siteConfig";

export function GoogleMapSection() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Find Us"
          title="Right in the heart"
          accent="of Peelamedu"
          description="Easy to reach on Avinashi Road — look for the warm light and the milkshake machine churning in the window."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal direction="right">
            <div className="flex h-full flex-col gap-5">
              <div className="flex items-start gap-4 rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-caramel-400/15 text-caramel-600">
                  <MapPin className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-espresso-900">
                    Our Address
                  </h3>
                  <p className="mt-1 text-[0.92rem] leading-relaxed text-creamtext">
                    {siteConfig.fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5 rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-caramel-400/15 text-caramel-600">
                  <Clock className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-espresso-900">
                    Opening Hours
                  </h3>
                  <ul className="mt-1 space-y-1 text-[0.92rem] text-creamtext">
                    {siteConfig.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-6">
                        <span>{h.day}</span>
                        <span className="font-semibold text-espresso-800">
                          {h.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-5 rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-caramel-400/15 text-caramel-600">
                  <Phone className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-espresso-900">
                    Call Ahead
                  </h3>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="mt-1 block text-[0.92rem] font-semibold text-caramel-600 hover:text-caramel-700"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>

              <a
                href={siteConfig.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-espresso-900 text-cream-50 text-sm font-bold shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso-800 hover:shadow-lifted"
              >
                Get Directions
                <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="relative h-[26rem] overflow-hidden rounded-[2rem] border border-border/60 shadow-lifted lg:h-full lg:min-h-[30rem]">
              <iframe
                title="Creamery Café location on Google Maps"
                src={siteConfig.mapsEmbed}
                className="absolute inset-0 h-full w-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}