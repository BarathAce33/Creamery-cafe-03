import { Link } from "react-router-dom";
import { Clock, MessageCircle, Sparkles, Users } from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { ReservationForm } from "@/components/sections/ReservationForm";
import { siteConfig, whatsappLink } from "@/config/siteConfig";

const heroImage =
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80";

const reservationPerks = [
  "Walk-ins welcome — reservations simply guarantee your corner.",
  "We hold your table for 15 minutes past your slot.",
  "Free parking available right outside on Ram Lakshman Nagar.",
  "Kids are family — high chairs and kid-sized shakes on request.",
  "Birthdays: tell us ahead and a complimentary dessert rides the plate.",
];

export function ReservationsPage() {
  return (
    <>
      <Seo
        title="Reserve a Table | Creamery Café — Peelamedu, Coimbatore"
        description="Book your table at Creamery Café, Peelamedu, Coimbatore in under a minute. Pick your date, time and guests — we'll hold your spot."
      />
      <PageHero
        eyebrow="Reservations"
        title="Your table,"
        accent="is waiting"
        description="A window seat for two, a cozy corner for a celebration, or the whole room for a party — reserve in under a minute."
        image={heroImage}
        crumb="Reservations"
      />

      <section className="relative py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
            <div className="space-y-6">
              <Reveal>
                <span className="eyebrow">Reservation</span>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-espresso-900 sm:text-4xl">
                  A few details,{" "}
                  <em className="font-normal italic text-caramel-500">
                    five seconds
                  </em>
                </h2>
                <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-creamtext">
                  Fill in your details and we'll open a ready-to-send WhatsApp
                  message to our team. Your booking is in the moment you tap
                  send — usually confirmed within minutes.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                    <Sparkles className="h-6 w-6 text-caramel-600" />
                    <h3 className="mt-3 font-display text-lg font-semibold text-espresso-900">
                      Instant confirmation
                    </h3>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-creamtext">
                      No phone queues — your request lands on our team's phone
                      the second you send it.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                    <Clock className="h-6 w-6 text-caramel-600" />
                    <h3 className="mt-3 font-display text-lg font-semibold text-espresso-900">
                      Held for 15 minutes
                    </h3>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-creamtext">
                      Running late? A quick message and we'll keep the candles
                      burning.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="rounded-2xl bg-espresso-900 p-6 text-cream-50">
                  <div className="flex items-center gap-3">
                    <Users className="h-6 w-6 text-caramel-300" />
                    <h3 className="font-display text-lg font-semibold">
                      Group of 8+? Let's plan together.
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-cream-200/70">
                    We love hosting celebrations. Message us directly and we'll
                    arrange the layout, a custom cake and a playlist that fits.
                  </p>
                  <a
                    href={whatsappLink(
                      "Hi Creamery Café! I'd like to arrange a group booking."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-[#1FAF5A] px-5 text-[0.82rem] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#178E49]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Plan a celebration
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="rounded-2xl border border-border/60 bg-card p-6">
                  <h3 className="font-display text-lg font-semibold text-espresso-900">
                    Good to know
                  </h3>
                  <ul className="mt-4 space-y-3 text-[0.88rem] leading-relaxed text-creamtext">
                    {reservationPerks.map((perk) => (
                      <li key={perk} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-caramel-400" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-border/60 pt-5">
                    <p className="text-[0.82rem] font-semibold uppercase tracking-wider text-muted-foreground">
                      Opening hours
                    </p>
                    <div className="mt-2.5 space-y-1 text-[0.92rem]">
                      {siteConfig.hours.map((h) => (
                        <div key={h.day} className="flex justify-between">
                          <span className="text-creamtext">{h.day}</span>
                          <span className="font-semibold text-espresso-900">
                            {h.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal direction="left" delay={0.1}>
              <ReservationForm />
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-16 rounded-[2rem] border border-border/60 bg-gradient-to-br from-cream-100 to-cream-200 p-8 text-center sm:p-12">
              <h2 className="font-display text-2xl font-semibold text-espresso-900 sm:text-3xl">
                Prefer to just{" "}
                <em className="font-normal italic text-caramel-500">walk in?</em>
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-[0.92rem] text-creamtext">
                We always keep a few open tables for spontaneous visits. Browse
                the{" "}
                <Link
                  to="/menu"
                  className="font-semibold text-caramel-600 underline underline-offset-2"
                >
                  menu
                </Link>{" "}
                while you decide, or come taste the reason Peelamedu keeps
                coming back.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}