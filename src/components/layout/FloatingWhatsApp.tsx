import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/siteConfig";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ opacity: 0, scale: 0.6, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 24 }}
          transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          href={whatsappLink("Hi Creamery Café! I'd like to place an order.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-7 sm:right-7"
        >
          <span className="pointer-events-none hidden translate-x-2 rounded-full glass-light px-4 py-2 text-[0.82rem] font-bold text-espresso-900 opacity-0 shadow-soft transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            Order on WhatsApp
          </span>
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAF5A] text-white shadow-lifted transition-transform duration-300 group-hover:-translate-y-1">
            <span className="absolute inset-0 rounded-full bg-[#1FAF5A] opacity-60 animate-ping [animation-duration:2.4s]" />
            <MessageCircle className="relative h-6 w-6" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}