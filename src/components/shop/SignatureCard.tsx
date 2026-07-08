"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import type { SignatureBlend } from "@/lib/types";
import { PREROLLS, INDOOR_UPGRADE, getProduct } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { EASE } from "@/components/motion";

/**
 * Blend signature — commandable en pré-roll.
 * L'échelle de prix suit celle de la gamme : base (Le Shot) +3€ par palier.
 * L'upgrade indoor est déjà compté dans le prix « dès » du dossier.
 */
export function SignatureCard({ blend, index = 0 }: { blend: SignatureBlend; index?: number }) {
  const { add } = useCart();
  const [formatIndex, setFormatIndex] = useState(1); // Le Simple par défaut
  const [added, setAdded] = useState(false);

  const format = PREROLLS[formatIndex];
  const price = blend.fromPrice + formatIndex * 3;
  const hasIndoor = blend.composition.some((c) => getProduct(c.productSlug)?.indoor);
  const firstProduct = getProduct(blend.composition[0].productSlug);

  const handleAdd = () => {
    add({
      key: `signature-${blend.slug}-${format.slug}`,
      name: `${blend.name} — ${format.name}`,
      detail: `Pré-roll ${format.grams} g · ${blend.composition
        .map((c) => `${getProduct(c.productSlug)?.name} ${c.percent}%`)
        .join(" · ")}`,
      image: firstProduct?.images[0] ?? "/products/echantillons.webp",
      unitPrice: price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: (index % 5) * 0.08, ease: EASE }}
      className="flex flex-col overflow-hidden rounded-2xl border border-chalk/10 bg-ink-2 transition-shadow duration-500 hover:shadow-[0_24px_60px_-24px_rgba(200,240,69,0.15)]"
    >
      {/* Bande de composition */}
      <div className="flex h-1.5" aria-hidden>
        {blend.stripe.map((s, i) => (
          <div key={i} style={{ background: s.color, width: `${s.width}%` }} />
        ))}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[9px] uppercase tracking-[0.16em] text-chalk/30">
          0{index + 1} / 05 — Blend Signature
        </p>
        <h3 className="font-display mt-2 text-2xl text-chalk">{blend.name}</h3>
        <p className="font-display mt-1 text-xs" style={{ color: blend.flavorColor }}>
          {blend.flavorEmoji} {blend.flavor}
        </p>
        <p className="mt-3 text-[11px] leading-relaxed text-chalk/45">{blend.pitch}</p>

        {/* Composition */}
        <ul className="mt-4 space-y-1.5 border-t border-chalk/8 pt-3">
          {blend.composition.map((c) => {
            const p = getProduct(c.productSlug);
            if (!p) return null;
            return (
              <li key={c.productSlug} className="flex items-center justify-between text-[11px]">
                <Link
                  href={`/produit/${p.slug}`}
                  className="link-underline text-chalk/70 hover:text-lime"
                >
                  {p.emoji} {p.name}
                  {p.indoor && <span className="ml-1 text-lime">Indoor</span>}
                </Link>
                <span className="font-display text-chalk">{c.percent}%</span>
              </li>
            );
          })}
        </ul>

        {/* Format */}
        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Choisir le format">
          {PREROLLS.map((f, i) => (
            <button
              key={f.slug}
              onClick={() => setFormatIndex(i)}
              aria-pressed={formatIndex === i}
              className={`rounded-full border px-3 py-1.5 text-[10px] transition-all duration-300 ${
                formatIndex === i
                  ? "border-lime bg-lime text-ink"
                  : "border-chalk/15 text-chalk/60 hover:border-chalk/40"
              }`}
            >
              {f.name} · {formatPrice(blend.fromPrice + i * 3)}
            </button>
          ))}
        </div>
        {hasIndoor && (
          <p className="mt-2 text-[9px] text-chalk/30">Upgrade Indoor Bio inclus dans le prix.</p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] uppercase tracking-[0.12em] text-chalk/40">
              {format.name}
            </span>
            <span className="font-display text-2xl leading-none text-lime">
              {formatPrice(price)}
            </span>
          </div>
          <button
            onClick={handleAdd}
            className={`font-display mt-3 h-11 w-full rounded-full text-xs transition-all duration-300 active:scale-95 ${
              added ? "bg-chalk text-ink" : "bg-lime text-ink hover:bg-chalk"
            }`}
          >
            {added ? "Ajouté ✓" : "Commander"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
