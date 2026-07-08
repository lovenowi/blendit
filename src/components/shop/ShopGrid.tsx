"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, products } from "@/lib/products";
import type { CategorySlug } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

export function ShopGrid({ initialCategory }: { initialCategory?: CategorySlug }) {
  const [cat, setCat] = useState<CategorySlug | "toutes">(initialCategory ?? "toutes");
  const [usOnly, setUsOnly] = useState(false);

  const list = useMemo(
    () =>
      products.filter(
        (p) => (cat === "toutes" || p.category === cat) && (!usOnly || p.usGenetics)
      ),
    [cat, usOnly]
  );

  return (
    <div>
      {/* Filtres — les familles de goût */}
      <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer par famille de goût">
        <FilterChip active={cat === "toutes"} onClick={() => setCat("toutes")}>
          Les 9 fleurs
        </FilterChip>
        {categories.map((c) => (
          <FilterChip key={c.slug} active={cat === c.slug} onClick={() => setCat(c.slug)}>
            {c.emoji} {c.shortName}
          </FilterChip>
        ))}
        <FilterChip active={usOnly} onClick={() => setUsOnly(!usOnly)} accent>
          Génétiques US 🇺🇸
        </FilterChip>
      </div>

      {/* Grille */}
      <AnimatePresence mode="popLayout">
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <ProductCard product={p} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {list.length === 0 && (
        <p className="py-20 text-center text-sm text-mid">
          Rien dans cette famille pour l&apos;instant — reviens au prochain arrivage.
        </p>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
  accent = false,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.1em] transition-all duration-300 ${
        active
          ? accent
            ? "border-lime bg-lime text-ink"
            : "border-ink bg-ink text-chalk"
          : "border-ink/15 text-ink/60 hover:border-ink/40 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
