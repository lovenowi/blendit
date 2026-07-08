"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LETTERS = ["B", "L", "E", "N", "D", "I", "T"];

/** Loader d'ouverture — une fois par session, jamais au retour. */
export function Preloader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("blendit-loaded")) return;
      sessionStorage.setItem("blendit-loaded", "1");
    } catch {
      /* mode privé : on joue le loader quand même */
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    const t = setTimeout(() => setShow(false), 2100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="font-display flex text-[clamp(44px,9vw,110px)] leading-none text-chalk">
            {LETTERS.map((l, i) => (
              <motion.span
                key={i}
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.12 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={i >= 5 ? "text-lime" : undefined}
              >
                {l}
              </motion.span>
            ))}
          </div>
          <motion.div
            className="mt-6 h-[2px] w-[min(280px,60vw)] origin-left bg-lime"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.p
            className="mt-4 text-[10px] uppercase tracking-[0.3em] text-chalk/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            Compose ton blend
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
