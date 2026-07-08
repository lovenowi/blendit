"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "./motion";

/** Bandeau défilant — promo, arrivages. */
export function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div
      className={`overflow-hidden border-y py-3 ${
        dark ? "border-chalk/10 bg-ink text-chalk" : "border-ink/10 bg-lime text-ink"
      }`}
      aria-hidden
    >
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 text-[11px] uppercase tracking-[0.2em]">
            {item}
            <span className={dark ? "text-lime" : "text-ink/40"}>∞</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Bouton principal — remplissage inversé au survol. */
export function CTA({
  href,
  children,
  variant = "dark",
  onClick,
  type,
}: {
  href?: string;
  children: ReactNode;
  variant?: "dark" | "lime" | "outline" | "outline-light" | "chalk";
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const base =
    "font-display group relative inline-flex h-13 items-center justify-center gap-2 overflow-hidden rounded-full px-8 text-sm transition-transform duration-300 active:scale-95";
  const styles = {
    dark: "bg-ink text-chalk",
    lime: "bg-lime text-ink",
    outline: "border border-ink/20 text-ink hover:border-ink",
    "outline-light": "border border-chalk/25 text-chalk hover:border-chalk",
    chalk: "bg-chalk text-ink",
  }[variant];

  const overlay = {
    dark: "bg-lime",
    lime: "bg-ink",
    outline: "bg-ink",
    "outline-light": "bg-chalk",
    chalk: "bg-lime",
  }[variant];

  const hoverText = {
    dark: "group-hover:text-ink",
    lime: "group-hover:text-lime",
    outline: "group-hover:text-chalk",
    "outline-light": "group-hover:text-ink",
    chalk: "group-hover:text-ink",
  }[variant];

  const inner = (
    <>
      <span className={`relative z-10 flex items-center gap-2 transition-colors duration-300 ${hoverText}`}>
        {children}
      </span>
      <span
        className={`absolute inset-0 translate-y-[101%] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 ${overlay}`}
      />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${base} ${styles}`}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={`${base} ${styles}`}>
      {inner}
    </button>
  );
}

/** Accordéon accessible — FAQ, fiches produit. */
export function Accordion({
  items,
  dark = false,
}: {
  items: { title: string; content: ReactNode }[];
  dark?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={`divide-y rounded-2xl border ${dark ? "divide-chalk/10 border-chalk/10" : "divide-ink/8 border-ink/8 bg-white"}`}>
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className={`flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 ${
                dark ? "text-chalk" : "text-ink"
              }`}
            >
              <span className="font-display text-sm sm:text-base">{item.title}</span>
              <motion.span
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className={`font-display grid h-8 w-8 shrink-0 place-items-center rounded-full border text-base ${
                  open
                    ? "border-lime bg-lime text-ink"
                    : dark
                      ? "border-chalk/20 text-chalk/60"
                      : "border-ink/15 text-ink/60"
                }`}
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div
                    className={`px-5 pb-6 text-xs leading-relaxed sm:px-7 ${
                      dark ? "text-chalk/60" : "text-mid"
                    }`}
                  >
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/** Étoiles de notation. */
export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${rating} sur 5`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="13" height="13" viewBox="0 0 24 24" aria-hidden>
          <path
            d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.3l7.1-.7z"
            fill={s <= Math.round(rating) ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      ))}
    </span>
  );
}

/** En-tête de section standard. */
export function SectionHead({
  eyebrow,
  title,
  accent,
  dark = false,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: number[];
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
      <div className="max-w-2xl">
        <p className={`eyebrow ${dark ? "text-chalk/40" : ""}`}>{eyebrow}</p>
        <h2
          className={`font-display mt-3 text-[clamp(28px,4.2vw,52px)] leading-[1.02] ${
            dark ? "text-chalk" : "text-ink"
          }`}
        >
          {title.split(" ").map((w, i) => (
            <span key={i}>
              <span className={accent?.includes(i) ? "text-lime" : undefined}>{w}</span>
              {i < title.split(" ").length - 1 && " "}
            </span>
          ))}
        </h2>
      </div>
      {children}
    </div>
  );
}
