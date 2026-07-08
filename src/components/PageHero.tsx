"use client";

import { motion } from "framer-motion";
import { EASE } from "./motion";

/** En-tête sombre commun aux pages intérieures. */
export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  /** mots en citron (index base 0) */
  accent?: number[];
  description?: string;
  children?: React.ReactNode;
}) {
  const words = title.split(" ");
  return (
    <section className="relative overflow-hidden bg-ink pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-lime/10" />
      <div aria-hidden className="absolute -right-20 -top-20 h-96 w-96 rounded-full border border-lime/5" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="eyebrow text-lime"
        >
          {eyebrow}
        </motion.p>
        <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,6.5vw,80px)] leading-[0.98] text-chalk">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.1 + i * 0.05, duration: 0.7, ease: EASE }}
                className={`inline-block ${accent?.includes(i) ? "text-lime" : ""}`}
              >
                {w}
                {i < words.length - 1 ? " " : ""}
              </motion.span>
            </span>
          ))}
        </h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
            className="mt-5 max-w-xl text-[13px] leading-relaxed text-chalk/50"
          >
            {description}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
