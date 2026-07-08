"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Vérification de majorité — obligatoire pour un site CBD. */
export function AgeGate() {
  const [status, setStatus] = useState<"pending" | "granted" | "denied">("granted");

  useEffect(() => {
    try {
      setStatus(localStorage.getItem("blendit-age-ok") === "1" ? "granted" : "pending");
    } catch {
      setStatus("pending");
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem("blendit-age-ok", "1");
    } catch {
      /* noop */
    }
    setStatus("granted");
  };

  return (
    <AnimatePresence>
      {status !== "granted" && (
        <motion.div
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-ink/95 p-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-title"
        >
          <motion.div
            className="w-full max-w-md rounded-2xl border border-chalk/10 bg-ink-2 p-8 text-center sm:p-10"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-2xl text-chalk">
              BLEND<span className="text-lime">IT</span>
            </p>
            <div className="mx-auto mt-4 h-[2px] w-10 bg-lime" />
            <h2 id="age-gate-title" className="font-display mt-6 text-3xl text-chalk">
              T&apos;as 18 ans ?
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-chalk/50">
              Ce site vend des produits à base de CBD (THC ≤ 0,3 %) réservés aux
              personnes majeures. On préfère vérifier — sans rancune.
            </p>
            {status === "denied" ? (
              <p className="mt-6 rounded-lg border border-lime/30 bg-lime/10 p-4 text-xs text-lime">
                Reviens quand ce sera le cas. D&apos;ici là, prends soin de toi.
              </p>
            ) : (
              <div className="mt-8 grid gap-3">
                <button
                  onClick={accept}
                  className="font-display rounded-full bg-lime px-8 py-4 text-sm text-ink transition-transform duration-300 hover:scale-[1.02] active:scale-95"
                >
                  Oui, j&apos;entre
                </button>
                <button
                  onClick={() => setStatus("denied")}
                  className="rounded-full border border-chalk/15 px-8 py-3.5 text-xs text-chalk/60 transition-colors hover:border-chalk/40 hover:text-chalk"
                >
                  Pas encore
                </button>
              </div>
            )}
            <p className="mt-6 text-[10px] text-chalk/25">
              L&apos;abus de tout est dangereux pour la santé.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
