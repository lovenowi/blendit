"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart";
import { signatures } from "@/lib/content";
import { getProduct } from "@/lib/products";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/utils";
import { EASE } from "./motion";

/**
 * Mini-panier : slide-over qui s'ouvre à chaque ajout.
 * Progression livraison offerte + suggestion cross-sell + CTA paiement.
 */
export function MiniCart() {
  const { items, count, subtotal, discount, total, pulse, remove, setQuantity, add } = useCart();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const firstPulse = useRef(true);

  // Ouvre à chaque ajout — sauf sur les pages panier/paiement où ce serait redondant
  useEffect(() => {
    if (firstPulse.current) {
      firstPulse.current = false;
      return;
    }
    if (pulse > 0 && !["/panier", "/paiement"].includes(pathname)) setOpen(true);
  }, [pulse, pathname]);

  // Ferme à la navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const gap = FREE_SHIPPING_THRESHOLD - subtotal;

  // Cross-sell : une signature accessible pas encore dans le panier
  const suggestion = signatures.find(
    (s) => !items.some((i) => i.key.startsWith(`signature-${s.slug}`))
  );
  const suggestionProduct = suggestion ? getProduct(suggestion.composition[0].productSlug) : null;

  const addSuggestion = () => {
    if (!suggestion || !suggestionProduct) return;
    add({
      key: `signature-${suggestion.slug}-le-simple`,
      name: `${suggestion.name} — Le Simple`,
      detail: `Pré-roll 1 g · ${suggestion.composition
        .map((c) => `${getProduct(c.productSlug)?.name} ${c.percent}%`)
        .join(" · ")}`,
      image: suggestionProduct.images[0],
      unitPrice: suggestion.fromPrice + 3,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] bg-ink/60 backdrop-blur-sm"
            aria-label="Fermer le panier"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-y-0 right-0 z-[71] flex w-full max-w-md flex-col bg-chalk shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Panier"
          >
            {/* En-tête */}
            <div className="flex items-center justify-between border-b border-ink/8 px-6 py-4">
              <p className="font-display text-lg text-ink">
                Bien vu<span className="text-green-deep">.</span>{" "}
                <span className="text-mid">({count})</span>
              </p>
              <button
                onClick={() => setOpen(false)}
                className="font-display grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>

            {/* Progression livraison offerte */}
            <div className="border-b border-ink/8 px-6 py-4">
              <p className="text-[11px] text-mid">
                {freeShipping ? (
                  <span className="text-green-deep">Livraison offerte débloquée ✓</span>
                ) : (
                  <>
                    Plus que <strong className="text-ink">{formatPrice(gap)}</strong> pour la
                    livraison offerte
                  </>
                )}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-fog">
                <motion.div
                  className="h-full rounded-full bg-lime"
                  animate={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              </div>
            </div>

            {/* Lignes */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="space-y-4">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li
                      key={item.key}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
                      className="flex gap-3"
                    >
                      <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-fog/40">
                        <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display truncate text-sm text-ink">{item.name}</p>
                        <p className="truncate text-[10px] text-mid">{item.detail}</p>
                        <div className="mt-1.5 flex items-center justify-between">
                          <div className="flex h-7 items-center rounded-full border border-ink/12 text-xs">
                            <button
                              onClick={() => setQuantity(item.key, item.quantity - 1)}
                              className="w-7 text-ink/60 hover:text-ink"
                              aria-label="Diminuer"
                            >
                              −
                            </button>
                            <span className="font-display w-5 text-center text-[11px]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => setQuantity(item.key, item.quantity + 1)}
                              className="w-7 text-ink/60 hover:text-ink"
                              aria-label="Augmenter"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-display text-sm text-ink">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => remove(item.key)}
                        className="self-start text-[10px] text-mid transition-colors hover:text-ink"
                        aria-label={`Retirer ${item.name}`}
                      >
                        ✕
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              {/* Cross-sell */}
              {suggestion && suggestionProduct && (
                <div className="mt-6 rounded-2xl border border-lime/50 bg-lime/10 p-4">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-mid">
                    Va bien avec — dès {formatPrice(suggestion.fromPrice)}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={suggestionProduct.images[0]}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm text-ink">{suggestion.name}</p>
                      <p className="truncate text-[10px] text-mid">
                        {suggestion.flavorEmoji} {suggestion.flavor}
                      </p>
                    </div>
                    <button
                      onClick={addSuggestion}
                      className="font-display shrink-0 rounded-full bg-ink px-3.5 py-2 text-[10px] text-chalk transition-colors hover:bg-lime hover:text-ink"
                    >
                      + Le Simple · {formatPrice(suggestion.fromPrice + 3)}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Pied */}
            <div className="border-t border-ink/8 bg-white px-6 py-5">
              {discount > 0 && (
                <div className="mb-2 flex justify-between text-xs text-green-deep">
                  <span>Code promo appliqué</span>
                  <span>−{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-mid">Sous-total</span>
                <span className="font-display text-xl text-ink">{formatPrice(total)}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  href="/panier"
                  className="font-display grid h-12 place-items-center rounded-full border border-ink/20 text-xs text-ink transition-colors hover:border-ink"
                >
                  Voir le panier
                </Link>
                <Link
                  href="/paiement"
                  className="font-display grid h-12 place-items-center rounded-full bg-ink text-xs text-chalk transition-colors hover:bg-lime hover:text-ink"
                >
                  Commander →
                </Link>
              </div>
              <p className="mt-3 text-center text-[9px] text-mid">
                Expédition sous 24 h ouvrées · Colis neutre · Paiement sécurisé
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
