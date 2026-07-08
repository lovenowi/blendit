"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { getCategory, minPricePerGram, startingPrice } from "@/lib/products";
import { blurFor } from "@/lib/blur-data";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { EASE } from "./motion";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add } = useCart();
  const category = getCategory(product.category);
  const entry = product.variants[0]; // L'Essai · 2 g

  const addEntry = () =>
    add({
      key: `${product.slug}-${entry.grams}`,
      name: `${product.name} — ${entry.name}`,
      detail: `Sachet ${entry.grams} g · 100% ${product.name}`,
      image: product.images[0],
      unitPrice: entry.price,
    });

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: EASE }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/8 bg-white transition-shadow duration-500 hover:shadow-[0_24px_60px_-24px_rgba(14,14,12,0.25)]"
    >
      <Link
        href={`/produit/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-fog/40"
        aria-label={`${product.name} — ${product.subtitle}`}
      >
        <Image
          src={product.images[0]}
          alt={`${product.name}, fleur CBD ${product.culture} — photo produit`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          placeholder={blurFor(product.images[0]) ? "blur" : "empty"}
          blurDataURL={blurFor(product.images[0])}
          className="card-img object-cover"
        />
        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.indoor && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-lime">
              Indoor Bio
            </span>
          )}
          {product.usGenetics && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-ink">
              Génétique US 🇺🇸
            </span>
          )}
        </div>
        {product.stock === "stock-faible" && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] text-ink/70">
            Stock faible
          </span>
        )}
        {/* Voile hover */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-ink/85 px-4 py-3 backdrop-blur-sm transition-transform duration-500 ease-out group-hover:translate-y-0">
          <span className="text-[10px] uppercase tracking-[0.15em] text-chalk/70">
            {product.culture} · AB Bio 🇫🇷
          </span>
          <span className="font-display text-xs text-lime">{product.flavor}</span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-mid">
              {category?.emoji} {category?.name} · {product.culture}
            </p>
            <h3 className="font-display mt-1 text-lg leading-tight text-ink">
              <Link href={`/produit/${product.slug}`} className="after:absolute after:inset-0">
                {product.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-[11px] text-mid">{product.subtitle}</p>
          </div>
          <div className="text-right">
            <p className="font-display text-base text-ink">{formatPrice(startingPrice(product))}</p>
            <p className="text-[10px] text-mid">dès {formatPrice(minPricePerGram(product))}/g</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.aromas.slice(0, 3).map((a) => (
            <span
              key={a}
              className="rounded-full border border-ink/10 px-2.5 py-0.5 text-[10px] text-ink/60"
            >
              {a}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-[10px] text-mid" aria-label={`Note ${product.rating} sur 5`}>
            <span className="text-ink">★ {product.rating.toFixed(1)}</span> ({product.reviewCount})
          </span>
          <button
            onClick={addEntry}
            className="font-display relative z-10 rounded-full bg-ink px-4 py-2 text-[11px] text-chalk transition-all duration-300 hover:bg-lime hover:text-ink active:scale-90"
            aria-label={`Ajouter ${product.name} en sachet L'Essai 2 g au panier`}
          >
            + L&apos;Essai · 2 g
          </button>
        </div>
      </div>
    </motion.article>
  );
}
