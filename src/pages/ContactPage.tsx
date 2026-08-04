import { useState, type FormEvent } from "react";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { GoogleMapSection } from "@/components/sections/GoogleMapSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig, whatsappLink } from "@/config/siteConfig";

const contactCards = [
  {
    icon: Phone,
    label: "Call us",
    lines: [siteConfig.phoneDisplay, "Reservations & takeaway"],
    href: `tel:${siteConfig.phone}`,
  },
  {
    icon: Mail,
    label: "Write to us",
    lines: [siteConfig.email, "For events & partnerships"],
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: MapPin,
    label: "Visit us",
    lines: [siteConfig.address, `${siteConfig.city}, ${siteConfig.pincode}`],
    href: siteConfig.mapsDirections,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp us",
    lines: ["Order & reservations", "Replies within minutes"],
    href: whatsappLink("Hi Creamery Café!"),
  },
];

const socials = [
  { icon: Instagram, label: "Instagram", handle: siteConfig.instagramHandle, href: siteConfig.instagram },
  { icon: Facebook, label: "Facebook", handle: "Creamery Café Coimbatore", href: siteConfig.social.facebook },
  { icon: MapPin, label: "Google Maps", handle: "Creamery Café, Peelamedu", href: siteConfig.social.google },
];

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    const message = [
      "Hello Creamery Café! Enquiry from the website:",
      "",
      `Name: ${form.name}`,
      form.email ? `Email: ${form.email}` : "",
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <>
      <Seo
        title="Contact | Creamery Café — Peelamedu, Coimbatore"
        description="Get in touch with Creamery Café — call, message or find us at 124 Ram Lakshman Nagar, Peelamedu, Coimbatore. Open 11 AM to 11:30 PM, all seven days."
      />
      <PageHero
        eyebrow="Contact"
        title="Say"
        accent="hello"
        description="Questions, celebrations, feedback or just a craving — we're a message away, all seven days."
        image="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1600&q=80"
        crumb="Contact"
      />

      <section className="relative py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card, i) => (
              <Reveal key={card.label} delay={i * 0.07}>
                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col rounded-3xl border border-border/70 bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-caramel-400/40 hover:shadow-lifted"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-caramel-400/15 text-caramel-600 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <card.icon className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-semibold text-espresso-900">
                    {card.label}
                  </h2>
                  <p className="mt-2 font-semibold text-[0.95rem] text-espresso-800">
                    {card.lines[0]}
                  </p>
                  <p className="mt-0.5 text-[0.84rem] text-creamtext">
                    {card.lines[1]}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <div className="rounded-[2rem] border border-border/70 bg-card p-7 shadow-soft sm:p-10">
                <span className="eyebrow">Send a message</span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-espresso-900 sm:text-3xl">
                  We reply{" "}
                  <em className="font-normal italic text-caramel-500">fast</em>
                </h2>
                {sent ? (
                  <div className="mt-8 rounded-2xl bg-[#1FAF5A]/10 p-6 text-center">
                    <p className="font-display text-xl font-semibold text-[#178E49]">
                      Message opened in WhatsApp!
                    </p>
                    <p className="mt-2 text-[0.9rem] text-creamtext">
                      Just hit send in the chat — we'll be right there.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="ct-name">Name</Label>
                        <Input
                          id="ct-name"
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          placeholder="Your name"
                          required
                          autoComplete="name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ct-email">Email (optional)</Label>
                        <Input
                          id="ct-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="you@example.com"
                          autoComplete="email"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ct-message">Message</Label>
                      <Textarea
                        id="ct-message"
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        placeholder="Celebration planning, feedback, a missing shake from the old menu…"
                        required
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full sm:w-auto">
                      <Send className="h-4 w-4" />
                      Send via WhatsApp
                    </Button>
                  </form>
                )}
              </div>
            </Reveal>

            <div className="flex flex-col gap-6">
              <Reveal direction="left" delay={0.08}>
                <div className="rounded-[2rem] bg-espresso-900 p-7 text-cream-50 sm:p-9">
                  <h2 className="font-display text-2xl font-semibold">
                    Opening hours
                  </h2>
                  <p className="mt-2 text-[0.88rem] text-cream-200/60">
                    Serving warm from lunch to late night — every single day.
                  </p>
                  <div className="mt-6 space-y-3">
                    {siteConfig.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex items-center justify-between border-b border-white/10 pb-3 text-[0.92rem]"
                      >
                        <span className="text-cream-200/70">{h.day}</span>
                        <span className="font-semibold text-cream-100">
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 rounded-xl bg-caramel-400/10 px-4 py-3 text-[0.82rem] leading-relaxed text-caramel-300">
                    Kitchen closes 30 minutes before the café. Last shake at
                    11:30 PM sharp.
                  </p>
                </div>
              </Reveal>

              <Reveal direction="left" delay={0.16}>
                <div className="rounded-[2rem] border border-border/70 bg-card p-7 sm:p-9">
                  <h2 className="font-display text-2xl font-semibold text-espresso-900">
                    Find us online
                  </h2>
                  <div className="mt-6 space-y-4">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-2xl border border-border/60 px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel-400/40 hover:shadow-soft"
                      >
                        <span className="flex items-center gap-4">
                          <s.icon className="h-5 w-5 text-caramel-600" />
                          <span>
                            <span className="block text-[0.92rem] font-bold text-espresso-900">
                              {s.label}
                            </span>
                            <span className="block text-[0.8rem] text-creamtext">
                              {s.handle}
                            </span>
                          </span>
                        </span>
                        <span className="text-caramel-500 opacity-0 transition-opacity group-hover:opacity-100">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <GoogleMapSection />
    </>
  );
}