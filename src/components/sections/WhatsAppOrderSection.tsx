import { MessageCircle, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { whatsappLink } from "@/config/siteConfig";

export function WhatsAppOrderSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="container mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso-900 px-8 py-16 text-center text-cream-50 sm:px-16 sm:py-20">
            <div className="texture-grain pointer-events-none absolute inset-0" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1FAF5A]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-caramel-500/15 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <Reveal delay={0.05}>
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1FAF5A] text-white shadow-glow">
                  <MessageCircle className="h-8 w-8" />
                </span>
              </Reveal>
              <Reveal delay={0.12}>
                <h2 className="mt-7 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Order directly through{" "}
                  <em className="font-normal italic text-[#4ADE80]">WhatsApp</em>.
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mx-auto mt-5 max-w-lg text-[1rem] leading-relaxed text-cream-200/70">
                  One click opens WhatsApp. Tell us your table or takeaway order
                  and our team will have it ready before you arrive.
                </p>
              </Reveal>
              <Reveal delay={0.28}>
                <a
                  href={whatsappLink(
                    "Hi Creamery Café! I'd like to place an order. This is my menu:"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-9 inline-flex h-14 items-center gap-2.5 rounded-full bg-[#1FAF5A] px-8 text-[0.95rem] font-bold text-white shadow-lifted transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#178E49]"
                >
                  <MessageCircle className="h-5 w-5" />
                  Start an Order
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Reveal>
              <Reveal delay={0.34}>
                <p className="mt-5 text-[0.78rem] text-cream-200/50">
                  Usually replies within minutes · 11 AM – 11:30 PM
                </p>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}