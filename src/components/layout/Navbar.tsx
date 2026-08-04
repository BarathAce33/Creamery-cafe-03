import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Menu, X } from "lucide-react";
import { navLinks, siteConfig, whatsappLink } from "@/config/siteConfig";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          scrolled ? "py-2.5" : "py-4"
        )}
      >
        <div className="container mx-auto max-w-7xl">
          <nav
            className={cn(
              "flex items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all duration-500 sm:px-5",
              scrolled
                ? "glass-light shadow-soft"
                : "bg-transparent border border-transparent"
            )}
            aria-label="Primary"
          >
            <Link
              to="/"
              className="flex items-center gap-3"
              aria-label="Creamery Café — home"
            >
              <span className="overflow-hidden rounded-full border border-caramel-400/30 bg-white/60 p-1 shadow-soft">
                <img
                  src={siteConfig.logo}
                  alt="Creamery Café logo"
                  width={40}
                  height={40}
                  loading="eager"
                  decoding="async"
                  className="h-9 w-9 rounded-full object-cover"
                />
              </span>
              <span className="leading-tight">
                <span
                  className={cn(
                    "block font-display text-lg font-semibold tracking-tight transition-colors",
                    scrolled ? "text-espresso-900" : "text-cream-50 text-glow-title"
                  )}
                >
                  Creamery
                </span>
                <span
                  className={cn(
                    "block text-[0.62rem] font-semibold uppercase tracking-[0.28em] transition-colors",
                    scrolled ? "text-caramel-600" : "text-caramel-300"
                  )}
                >
                  Café
                </span>
              </span>
            </Link>

            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className={({ isActive }) =>
                    cn(
                      "relative rounded-full px-4 py-2 text-[0.86rem] font-semibold transition-colors",
                      scrolled
                        ? "text-espresso-800 hover:text-caramel-700"
                        : "text-cream-100 hover:text-white",
                      isActive &&
                        (scrolled
                          ? "text-caramel-700 bg-caramel-400/10"
                          : "text-white bg-white/10")
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={whatsappLink(
                  "Hi Creamery Café! I'd like to place an order."
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-0.5",
                  scrolled
                    ? "bg-espresso-900 text-cream-50 hover:bg-espresso-800"
                    : "glass-dark text-cream-50 hover:bg-espresso-900"
                )}
              >
                <MessageCircle className="h-[18px] w-[18px]" />
              </a>
              <Link
                to="/reservations"
                className={cn(
                  "hidden h-10 items-center rounded-full px-5 text-[0.82rem] font-bold shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lifted sm:inline-flex",
                  scrolled
                    ? "bg-primary text-primary-foreground hover:bg-caramel-600"
                    : "bg-cream-50 text-espresso-900 hover:bg-white"
                )}
              >
                Book a Table
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden",
                  scrolled
                    ? "bg-espresso-900 text-cream-50"
                    : "glass-dark text-cream-50"
                )}
              >
                {open ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-30 flex flex-col bg-espresso-950/97 pb-10 pt-28 backdrop-blur-xl lg:hidden"
          >
            <nav
              className="container mx-auto flex flex-1 flex-col justify-start gap-2"
              aria-label="Mobile"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5 }}
                >
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      cn(
                        "group flex items-center justify-between rounded-2xl px-5 py-4 font-display text-2xl font-medium text-cream-100 transition-colors hover:bg-white/5",
                        isActive && "text-caramel-300"
                      )
                    }
                  >
                    {link.label}
                    <span className="h-2 w-2 rounded-full bg-caramel-400 opacity-0 transition-opacity group-hover:opacity-100" />
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.5 }}
                className="mt-6 flex flex-col gap-3 px-2"
              >
                <Link
                  to="/reservations"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Reserve a Table
                </Link>
                <a
                  href={whatsappLink("Hi Creamery Café! I'd like to place an order.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1FAF5A] text-white text-sm font-bold shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}