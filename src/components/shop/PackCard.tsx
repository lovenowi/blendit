"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import type { Box } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { blurFor } from "@/lib/blur-data";
import { useCart } from "@/lib/cart";
import { EASE } from "@/components/motion";

export function BoxCard({ box, index = 0 }: { box: Box; index?: number }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add({
      key: `box-${box.slug}`,
      name: box.name,
      detail: box.tagline,
      image: box.image,
      unitPrice: box.price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease: EASE }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white transition-shadow duration-500 hover:shadow-[0_30px_70px_-30px_rgba(14,14,12,0.3)]"
    >
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-b from-white to-fog/40">
        <Image
          src={box.image}
          alt={`${box.name} — packaging BLENDIT`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          placeholder={blurFor(box.image) ? "blur" : "empty"}
          blurDataURL={blurFor(box.image)}
          className="card-img object-cover"
        />
        {box.best && (
          <span className="font-display absolute left-4 top-4 rounded-full bg-lime px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-ink">
            ⭐ N°1 des ventes
          </span>
        )}
        <span className="font-display absolute bottom-4 right-4 rounded-full bg-ink/85 px-4 py-2 text-base text-lime backdrop-blur-sm">
          {formatPrice(box.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-2xl text-ink">{box.name}</h3>
        <p className="mt-1 text-xs text-mid">📦 {box.tagline}</p>
        <p className="mt-3 text-xs leading-relaxed text-mid">{box.description}</p>

        <ul className="mt-5 space-y-2 border-t border-ink/8 pt-4">
          {box.contents.map((c, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs text-ink/70">
              <span className="mt-0.5 text-lime" aria-hidden>→</span>
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="font-display text-2xl text-ink">{formatPrice(box.price)}</span>
          <button
            onClick={handleAdd}
            className={`font-display rounded-full px-5 py-3 text-xs transition-all duration-300 active:scale-95 ${
              added ? "bg-lime text-ink" : "bg-ink text-chalk hover:bg-lime hover:text-ink"
            }`}
          >
            {added ? "Ajoutée ✓" : "Ajouter la box"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
