"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product, Review } from "@/lib/types";
import { getCategory } from "@/lib/products";
import { formatPrice, formatDate } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { track } from "@/lib/analytics";
import { Accordion, CTA, Stars } from "@/components/ui";
import { EASE, Reveal } from "@/components/motion";
import { TrustRow } from "@/components/TrustRow";

export function ProductDetail({ product, reviews }: { product: Product; reviews: Review[] }) {
  const { add } = useCart();
  const category = getCategory(product.category);
  const [imgIndex, setImgIndex] = useState(0);
  const [variantIndex, setVariantIndex] = useState(1); // Ta Recette par défaut
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [showStickyBar, setShowStickyBar] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    track("view_item", {
      items: [{ item_id: product.slug, item_name: product.name, price: variant.price }],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug]);

  // Barre d'achat sticky mobile : visible quand le CTA principal sort de l'écran
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variant = product.variants[variantIndex];
  const pricePerG = variant.price / variant.grams;

  const handleAdd = () => {
    add(
      {
        key: `${product.slug}-${variant.grams}`,
        name: `${product.name} — ${variant.name}`,
        detail: `Sachet ${variant.grams} g · 100% ${product.name}`,
        image: product.images[0],
        unitPrice: variant.price,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const onMove = (e: React.MouseEvent) => {
    const rect = imgRef.current?.getBoundingClientRect();
    if (!rect) return;
    setOrigin(
      `${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`
    );
  };

  return (
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      {/* Fil d'Ariane */}
      <nav aria-label="Fil d'Ariane" className="pt-28 text-[11px] text-mid sm:pt-32">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="link-underline">Accueil</Link></li>
          <li aria-hidden>/</li>
          <li><Link href="/boutique" className="link-underline">Les bacs</Link></li>
          <li aria-hidden>/</li>
          <li>
            <Link href={`/categorie/${product.category}`} className="link-underline">
              {category?.shortName}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-ink">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 py-10 lg:grid-cols-2 lg:gap-16">
        {/* ─── Galerie ─── */}
        <div>
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative aspect-square cursor-zoom-in overflow-hidden rounded-3xl border border-ink/8 bg-white"
            onMouseMove={onMove}
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={imgIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={product.images[imgIndex]}
                  alt={`${product.name} — photo produit, vue ${imgIndex + 1}`}
                  fill
                  priority={imgIndex === 0}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300"
                  style={{
                    transform: zoom ? "scale(1.9)" : "scale(1)",
                    transformOrigin: origin,
                  }}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
              {product.badges.map((b) => (
                <span
                  key={b}
                  className="rounded-full bg-ink/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-lime backdrop-blur-sm"
                >
                  {b}
                </span>
              ))}
            </div>
            <span className="absolute bottom-4 right-4 rounded-full bg-white/85 px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-ink/60 backdrop-blur-sm">
              Photo réelle du produit
            </span>
          </motion.div>

          {/* Miniatures */}
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setImgIndex(i)}
                aria-label={`Voir la photo ${i + 1}`}
                aria-current={imgIndex === i}
                className={`relative h-16 w-16 overflow-hidden rounded-xl border-2 transition-all duration-300 sm:h-20 sm:w-20 ${
                  imgIndex === i ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={img} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* ─── Infos ─── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          >
            <p className="eyebrow">
              {category?.emoji} {category?.name} · Fleur n°{String(productIndexLabel(product.slug)).padStart(2, "0")}
            </p>
            <h1 className="font-display mt-3 text-[clamp(32px,5vw,56px)] leading-[0.98] text-ink">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-mid">{product.subtitle}</p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
              <span className="flex items-center gap-2">
                <Stars rating={product.rating} className="text-ink" />
                <span className="text-mid">
                  {product.rating.toFixed(1)} · {product.reviewCount} avis
                </span>
              </span>
              <span
                className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.1em] ${
                  product.stock === "en-stock"
                    ? "bg-lime/30 text-ink"
                    : product.stock === "stock-faible"
                      ? "bg-ink text-lime"
                      : "bg-fog text-mid"
                }`}
              >
                {product.stock === "en-stock"
                  ? "En stock"
                  : product.stock === "stock-faible"
                    ? "Stock faible"
                    : "Épuisé"}
              </span>
            </div>

            {/* Data brute assumée */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <DataCell label="Profil" value={product.flavor} highlight />
              <DataCell label="Culture" value={product.culture} />
              <DataCell label="Certification" value="AB Bio 🇫🇷 Rhône-Alpes" />
            </div>

            <p className="mt-6 text-[13px] leading-relaxed text-mid">{product.description}</p>

            {/* Arômes */}
            <div className="mt-5 flex flex-wrap gap-2">
              {product.aromas.map((a) => (
                <span key={a} className="rounded-full border border-ink/12 px-3.5 py-1.5 text-[11px] text-ink/70">
                  {a}
                </span>
              ))}
            </div>

            {/* Formats — la nomenclature de la gamme */}
            <fieldset className="mt-8">
              <legend className="text-[10px] uppercase tracking-[0.18em] text-mid">
                Sachet 100% {product.name} — entier ou émietté
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {product.variants.map((v, i) => (
                  <button
                    key={v.grams}
                    onClick={() => setVariantIndex(i)}
                    aria-pressed={variantIndex === i}
                    className={`relative rounded-2xl border p-3 text-left transition-all duration-300 ${
                      variantIndex === i
                        ? "border-ink bg-ink text-chalk"
                        : "border-ink/12 bg-white text-ink hover:border-ink/40"
                    }`}
                  >
                    {v.best && (
                      <span className="font-display absolute -top-2 right-2 rounded-full bg-lime px-2 py-0.5 text-[8px] uppercase tracking-[0.08em] text-ink">
                        ⭐ N°1
                      </span>
                    )}
                    <span className="font-display block text-sm leading-tight">{v.name}</span>
                    <span className={`text-[10px] ${variantIndex === i ? "text-chalk/50" : "text-mid"}`}>
                      {v.grams} g
                    </span>
                    <span className="mt-1 block">
                      <span className={`font-display text-base ${variantIndex === i ? "text-lime" : "text-ink"}`}>
                        {formatPrice(v.price)}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              {product.indoor && (
                <p className="mt-2 text-[10px] text-mid">
                  Prix gamme + upgrade Indoor Bio (+{formatPrice(2)}/g) — le seul supplément de la maison.
                </p>
              )}
            </fieldset>

            {/* Quantité + ajout */}
            <div ref={ctaRef} className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex h-13 items-center rounded-full border border-ink/15 bg-white">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="font-display w-11 text-lg text-ink/60 transition-colors hover:text-ink"
                  aria-label="Diminuer la quantité"
                >
                  −
                </button>
                <span className="font-display w-8 text-center text-sm" aria-live="polite">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="font-display w-11 text-lg text-ink/60 transition-colors hover:text-ink"
                  aria-label="Augmenter la quantité"
                >
                  +
                </button>
              </div>

              <motion.button
                onClick={handleAdd}
                disabled={product.stock === "epuise"}
                whileTap={{ scale: 0.95 }}
                className={`font-display relative h-13 flex-1 overflow-hidden rounded-full px-8 text-sm transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                  added ? "bg-lime text-ink" : "bg-ink text-chalk hover:bg-ink-2"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={added ? "ok" : "add"}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center justify-center gap-2"
                  >
                    {added ? (
                      <>C&apos;est dans le panier ✓</>
                    ) : (
                      <>Ajouter — {formatPrice(variant.price * qty)}</>
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>

            <div className="mt-4">
              <TrustRow />
            </div>

            {/* CTA composer */}
            <div className="mt-5 rounded-2xl border border-lime/60 bg-lime/10 p-4">
              <p className="text-xs text-ink">
                <strong className="font-display">Ou mélange-la.</strong>{" "}
                Cette fleur entre dans un blend de plusieurs variétés — proportions libres.
              </p>
              <div className="mt-3">
                <CTA href={`/composer?fleur=${product.slug}`} variant="dark">
                  Composer avec {product.name} <span aria-hidden>→</span>
                </CTA>
              </div>
            </div>

            {/* Accordéon détails */}
            <div className="mt-8">
              <Accordion
                items={[
                  {
                    title: "Profil terpénique",
                    content: (
                      <ul className="space-y-2">
                        {product.terpenes.map((t) => (
                          <li key={t.name} className="flex gap-3">
                            <span className="font-display text-ink">{t.name}</span>
                            <span>— {t.note}</span>
                          </li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    title: "Le mot du producteur",
                    content: (
                      <p className="italic">
                        « {product.growerNote} » — Jungle Grower, cultivateur AB Bio,
                        Rhône-Alpes.
                      </p>
                    ),
                  },
                  {
                    title: "Comment la déguster",
                    content: (
                      <ul className="list-inside space-y-2">
                        {product.usage.map((u, i) => (
                          <li key={i}>· {u}</li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    title: "Composition & conformité",
                    content: (
                      <p>
                        Fleur de chanvre CBD. THC ≤ 0,3 % conformément à la réglementation
                        française. Culture {product.culture}, {product.origin} — producteur :
                        Jungle Grower, certification AB (Bio), fleurs 100 % naturelles, sans
                        terpènes ajoutés. Certificat d&apos;analyse disponible sur demande.
                        Produit réservé aux majeurs — ne se substitue à aucun traitement
                        médical. Femmes enceintes ou allaitantes : s&apos;abstenir.
                      </p>
                    ),
                  },
                ]}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── Barre d'achat sticky (mobile) ─── */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 px-4 py-3 backdrop-blur-lg lg:hidden"
            style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
          >
            <div className="mx-auto flex max-w-lg items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-display truncate text-sm text-ink">
                  {product.name} · {variant.name}
                </p>
                <p className="text-[10px] text-mid">
                  {variant.grams} g — {formatPrice(pricePerG)}/g
                </p>
              </div>
              <button
                onClick={handleAdd}
                disabled={product.stock === "epuise"}
                className={`font-display shrink-0 rounded-full px-5 py-3 text-xs transition-colors duration-300 active:scale-95 disabled:opacity-40 ${
                  added ? "bg-lime text-ink" : "bg-ink text-chalk"
                }`}
              >
                {added ? "Ajouté ✓" : `Ajouter — ${formatPrice(variant.price * qty)}`}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Avis ─── */}
      {reviews.length > 0 && (
        <section className="border-t border-ink/8 py-14" aria-label="Avis clients">
          <Reveal>
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              Ce qu&apos;en disent <span className="text-mid">ceux qui l&apos;ont goûtée</span>
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <figure className="h-full rounded-2xl border border-ink/8 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <Stars rating={r.rating} className="text-ink" />
                    <span className="text-[10px] text-mid">{formatDate(r.date)}</span>
                  </div>
                  <blockquote>
                    <p className="font-display mt-3 text-sm text-ink">« {r.title} »</p>
                    <p className="mt-2 text-xs leading-relaxed text-mid">{r.text}</p>
                  </blockquote>
                  <figcaption className="mt-4 text-[11px] text-ink/60">
                    {r.author} — {r.city} · Achat vérifié
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/** Position du bac au comptoir (1 à 9), pour l'eyebrow */
function productIndexLabel(slug: string): number {
  const order = [
    "lemon-haze-og",
    "orange-bud",
    "og-kush",
    "gorilla-glue",
    "purple-haze",
    "hawaiian-haze",
    "cherry-banana",
    "girl-scout-cookies",
    "bruce-banner",
  ];
  return order.indexOf(slug) + 1;
}

function DataCell({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl p-4 ${highlight ? "bg-ink text-chalk" : "border border-ink/10 bg-white"}`}>
      <p className={`text-[9px] uppercase tracking-[0.15em] ${highlight ? "text-chalk/50" : "text-mid"}`}>
        {label}
      </p>
      <p className={`font-display mt-1 text-sm leading-tight ${highlight ? "text-lime" : "text-ink"}`}>
        {value}
      </p>
    </div>
  );
}
