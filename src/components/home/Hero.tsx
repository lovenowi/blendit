"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedTitle, EASE } from "@/components/motion";
import { CTA } from "@/components/ui";

/**
 * Hero léger : pas de photo, typo maîtrisée, un seul CTA fort.
 * Centré, aéré, rapide — la promesse tient en trois lignes.
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[82svh] flex-col items-center justify-center overflow-hidden bg-ink px-5 pb-16 pt-32 text-center sm:pt-36">
      {/* Cercles décoratifs — écho du symbole ∞ */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/8"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/60" />
        </motion.div>
        <div className="absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/[0.04]" />
        <div className="absolute left-1/2 top-1/3 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-lime/[0.05] blur-[130px]" />
      </div>

      <div className="relative mx-auto w-full max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: EASE }}
          className="eyebrow justify-center text-lime"
        >
          Fleurs CBD bio françaises · Livrées chez toi
        </motion.p>

        <h1 className="font-display mt-6 text-[clamp(38px,7vw,84px)] leading-[0.98] text-chalk">
          <AnimatedTitle as="span" text="Le CBD à" className="block" />
          <AnimatedTitle as="span" text="ton goût." accent={[0, 1]} className="block" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6, ease: EASE }}
          className="mx-auto mt-6 max-w-md text-[13px] leading-relaxed text-chalk/50"
        >
          Compose ton propre mélange en 2 minutes : choisis tes fleurs, dose-les à
          ta façon, reçois un blend unique préparé rien que pour toi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.6, ease: EASE }}
          className="mt-9 flex flex-col items-center gap-4"
        >
          <CTA href="/composer" variant="lime">
            Composer mon blend <span aria-hidden>→</span>
          </CTA>
          <Link
            href="/boutique"
            className="link-underline text-[11px] uppercase tracking-[0.14em] text-chalk/50 transition-colors hover:text-chalk"
          >
            Ou parcourir les fleurs
          </Link>
        </motion.div>
      </div>

      {/* Ligne de réassurance discrète */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="relative mt-16 text-[10px] uppercase tracking-[0.2em] text-chalk/25"
      >
        Dès 4 € · Analyses fournies · Livraison offerte dès 60 € · Colis discret
      </motion.p>
    </section>
  );
}
