import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUp,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import { navLinks, siteConfig, whatsappLink } from "@/config/siteConfig";

export function Footer() {
  const [year] = useState(() => new Date().getFullYear());

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden bg-espresso-950 text-cream-200">
      <div className="texture-grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-caramel-600/10 blur-3xl" />

      <div className="relative container mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3.5" aria-label="Creamery Café — home">
              <span className="overflow-hidden rounded-full border border-caramel-400/30 bg-white/10 p-1">
                <img
                  src={siteConfig.logo}
                  alt="Creamery Café logo"
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full object-cover"
                />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-2xl font-semibold text-cream-50">
                  Creamery
                </span>
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-caramel-300">
                  Café
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-cream-200/60">
              A warm, handcrafted café in the heart of Peelamedu — premium
              milkshakes, artisanal coffee, ice creams and desserts, served
              with genuine happiness.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-cream-200/70">
              <span className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-caramel-400 text-caramel-400"
                  />
                ))}
              </span>
              <span className="font-semibold text-cream-50">Loved</span>
              <span>across Peelamedu</span>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream-100 transition-all duration-300 hover:-translate-y-1 hover:border-caramel-400/50 hover:text-caramel-300"
              >
                <Instagram className="h-[18px] w-[18px]" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream-100 transition-all duration-300 hover:-translate-y-1 hover:border-caramel-400/50 hover:text-caramel-300"
              >
                <Facebook className="h-[18px] w-[18px]" />
              </a>
              <a
                href={siteConfig.social.google}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps listing"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream-100 transition-all duration-300 hover:-translate-y-1 hover:border-caramel-400/50 hover:text-caramel-300"
              >
                <MapPin className="h-[18px] w-[18px]" />
              </a>
              <a
                href={whatsappLink("Hi Creamery Café!")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream-100 transition-all duration-300 hover:-translate-y-1 hover:border-caramel-400/50 hover:text-caramel-300"
              >
                <MessageCircle className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-semibold text-cream-50">
              Explore
            </h3>
            <ul className="mt-5 space-y-3.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-2 text-[0.92rem] text-cream-200/65 transition-colors hover:text-caramel-300"
                  >
                    <span className="h-px w-0 bg-caramel-400 transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold text-cream-50">
              Reach Us
            </h3>
            <ul className="mt-5 space-y-4 text-[0.92rem] text-cream-200/65">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-caramel-400" />
                <span>
                  {siteConfig.address}
                  <br />
                  {siteConfig.city}, {siteConfig.state} {siteConfig.pincode}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 transition-colors hover:text-caramel-300"
                >
                  <Phone className="h-[18px] w-[18px] shrink-0 text-caramel-400" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-caramel-300"
                >
                  <Mail className="h-[18px] w-[18px] shrink-0 text-caramel-400" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold text-cream-50">
              Opening Hours
            </h3>
            <ul className="mt-5 space-y-3 text-[0.92rem]">
              {siteConfig.hours.map((h) => (
                <li key={h.day} className="flex items-start justify-between gap-3">
                  <span className="flex items-center gap-2.5 text-cream-200/65">
                    <Clock className="h-[18px] w-[18px] text-caramel-400" />
                    {h.day}
                  </span>
                  <span className="text-cream-100">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl border border-caramel-400/20 bg-caramel-400/10 px-4 py-3 text-[0.82rem] leading-relaxed text-caramel-300">
              Open all 7 days · Walk-ins welcome, reservations preferred.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 text-[0.82rem] text-cream-200/50 sm:flex-row">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved. Handcrafted
            in Coimbatore.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-caramel-300"
            >
              {siteConfig.instagramHandle}
            </a>
            <a
              href={siteConfig.zomato}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-caramel-300"
            >
              Zomato
            </a>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cream-100 transition-all duration-300 hover:-translate-y-1 hover:border-caramel-400/50 hover:text-caramel-300"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}