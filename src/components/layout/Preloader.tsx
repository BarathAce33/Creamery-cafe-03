import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";

export function Preloader() {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-6 bg-espresso-950"
          exit={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }
          }
          aria-hidden="true"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="overflow-hidden rounded-full border border-caramel-400/30 p-1.5"
          >
            <img
              src={siteConfig.logo}
              alt=""
              width={72}
              height={72}
              loading="eager"
              className="h-16 w-16 rounded-full object-cover"
            />
          </motion.div>
          <div className="text-center">
            <p className="font-display text-xl font-semibold tracking-tight text-cream-50">
              Creamery
            </p>
            <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-caramel-300">
              Café
            </p>
          </div>
          <div className="h-[3px] w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-caramel-400"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}