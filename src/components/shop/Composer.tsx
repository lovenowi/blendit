"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { INDOOR_UPGRADE, PREROLLS, getCategory, products } from "@/lib/products";
import {
  BASE_PER_GRAM,
  MAX_GRAMS,
  MIN_GRAMS,
  discountPct,
  formatName,
  perGramPrice,
  sachetPrice,
} from "@/lib/pricing";
import type { Product } from "@/lib/types";
import { blurFor } from "@/lib/blur-data";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { EASE } from "@/components/motion";
import { TrustRow } from "@/components/TrustRow";
import { PreRollSVG, SachetSVG } from "./PackagingVisuals";

export type ComposerMode = "preroll" | "sachet";

const accentOf = (p: Product) => getCategory(p.category)?.accent ?? "#C8F045";

export function Composer({
  initialFleur,
  initialMode = "preroll",
}: {
  initialFleur?: string;
  initialMode?: ComposerMode;
}) {
  const [mode, setMode] = useState<ComposerMode>(initialMode);

  return (
    <div>
      {/* Sélecteur de mode */}
      <div
        className="mx-auto grid max-w-xl grid-cols-2 gap-2 rounded-full border border-ink/10 bg-white p-2"
        role="tablist"
        aria-label="Choisir l'atelier"
      >
        <ModeTab
          active={mode === "preroll"}
          onClick={() => setMode("preroll")}
          icon="🌀"
          title="Pré-Roll"
          sub="roulé devant toi"
        />
        <ModeTab
          active={mode === "sachet"}
          onClick={() => setMode("sachet")}
          icon="🫙"
          title="Sachet au gramme"
          sub="2 à 20 g · dégressif"
        />
      </div>

      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {mode === "preroll" ? (
              <PrerollBuilder initialFleur={initialFleur} />
            ) : (
              <SachetBuilder initialFleur={initialFleur} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ModeTab({
  active,
  onClick,
  icon,
  title,
  sub,
}: {
  active: boolean;
  onClick: () => void;
  icon: string;
  title: string;
  sub: string;
}) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`flex items-center justify-center gap-3 rounded-full px-4 py-3 transition-all duration-300 ${
        active ? "bg-ink text-chalk" : "text-ink/60 hover:text-ink"
      }`}
    >
      <span className="text-xl" aria-hidden>{icon}</span>
      <span className="text-left">
        <span className={`font-display block text-sm leading-tight ${active ? "text-lime" : ""}`}>
          {title}
        </span>
        <span className={`block text-[10px] ${active ? "text-chalk/50" : "text-mid"}`}>{sub}</span>
      </span>
    </button>
  );
}

/* ════════════════════════ ATELIER PRÉ-ROLL ════════════════════════ */

function PrerollBuilder({ initialFleur }: { initialFleur?: string }) {
  const { add } = useCart();
  const [formatIndex, setFormatIndex] = useState(1); // Le Simple
  const [selected, setSelected] = useState<string[]>(() =>
    initialFleur && products.some((p) => p.slug === initialFleur) ? [initialFleur] : []
  );
  const [ratioA, setRatioA] = useState(50); // % de la 1re fleur en Duo
  const [rolling, setRolling] = useState(false);
  const [rolled, setRolled] = useState(false);

  const format = PREROLLS[formatIndex];
  const fleurs = selected
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean) as Product[];
  const isDuo = fleurs.length === 2;
  const hasIndoor = fleurs.some((f) => f.indoor);
  const price = (fleurs.length ? (isDuo ? format.duo : format.solo) : format.solo) +
    (hasIndoor ? INDOOR_UPGRADE : 0);

  const toggle = (slug: string) => {
    setSelected((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 2) return [prev[0], slug]; // remplace la 2e fleur
      return [...prev, slug];
    });
    setRatioA(50);
  };

  const layers = fleurs.map((f, i) => ({
    color: accentOf(f),
    pct: fleurs.length === 1 ? 100 : i === 0 ? ratioA : 100 - ratioA,
    name: f.name,
    emoji: f.emoji,
  }));

  const handleRoll = () => {
    if (!fleurs.length || rolling) return;
    setRolling(true);
    // Le temps du geste — on roule, on tasse, on tend
    setTimeout(() => {
      const compo = fleurs
        .map((f, i) => `${f.name} ${fleurs.length === 1 ? 100 : i === 0 ? ratioA : 100 - ratioA}%`)
        .join(" · ");
      add({
        key: `preroll|${format.slug}|${selected
          .map((s, i) => `${s}:${fleurs.length === 1 ? 100 : i === 0 ? ratioA : 100 - ratioA}`)
          .sort()
          .join("+")}`,
        name: `Pré-roll ${isDuo ? "Duo" : "Solo"} · ${format.name}`,
        detail: `${format.grams} g roulé main — ${compo}`,
        image: fleurs[0].images[0],
        unitPrice: price,
      });
      setRolling(false);
      setRolled(true);
      setTimeout(() => setRolled(false), 2000);
    }, 1400);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
      {/* ─── Le cône, en scène ─── */}
      <div className="relative flex min-h-[420px] flex-col items-center justify-center gap-5 overflow-hidden rounded-[28px] bg-ink p-6 sm:min-h-[500px] sm:p-8">
        <div aria-hidden className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/10" />
        <div aria-hidden className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/5" />

        <PreRollVisual
          format={format}
          layers={layers}
          price={price}
          rolling={rolling}
        />

        {/* Légende des couches */}
        {layers.length > 0 && (
          <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            {layers.map((l, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.08 }}
                className="flex items-center gap-1.5 text-[10px] text-chalk/70"
              >
                <span className="h-2.5 w-2.5 rounded-full border border-chalk/30" style={{ background: l.color }} />
                {l.emoji} {l.name} <span className="font-display text-lime">{l.pct}%</span>
              </motion.span>
            ))}
          </div>
        )}

        {/* Confirmation de roulage */}
        <AnimatePresence>
          {rolled && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="font-display absolute inset-x-0 bottom-6 mx-auto w-max rounded-full bg-lime px-6 py-3 text-sm text-ink"
            >
              Roulé et dans le panier ✓
            </motion.div>
          )}
          {rolling && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-x-0 bottom-6 mx-auto w-max rounded-full bg-chalk/10 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-chalk/70 backdrop-blur-sm"
            >
              On roule… on tasse… on tend
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── Les gestes ─── */}
      <div className="space-y-8">
        {/* 01 — la taille */}
        <section aria-labelledby="pr-size">
          <h2 id="pr-size" className="font-display flex items-baseline gap-3 text-lg text-ink">
            <span className="text-sm text-mid">01</span> Choisis ta taille
          </h2>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {PREROLLS.map((f, i) => (
              <button
                key={f.slug}
                onClick={() => setFormatIndex(i)}
                aria-pressed={formatIndex === i}
                className={`group relative flex flex-col items-center rounded-2xl border pb-3 pt-4 transition-all duration-300 ${
                  formatIndex === i
                    ? "border-ink bg-ink text-chalk"
                    : "border-ink/12 bg-white text-ink hover:border-ink/40"
                }`}
              >
                {f.best && (
                  <span className="font-display absolute -top-2 rounded-full bg-lime px-2 py-0.5 text-[8px] uppercase tracking-[0.08em] text-ink">
                    ⭐ N°1
                  </span>
                )}
                {/* Silhouette à l'échelle */}
                <span
                  className={`block w-[14px] rounded-t-[3px] transition-colors ${
                    formatIndex === i ? "bg-lime" : "bg-fog group-hover:bg-mid/40"
                  }`}
                  style={{
                    height: `${24 + i * 14}px`,
                    clipPath: "polygon(15% 0, 85% 0, 100% 100%, 0 100%)",
                  }}
                  aria-hidden
                />
                <span className="font-display mt-2 text-[11px] leading-tight">{f.name}</span>
                <span className={`text-[9px] ${formatIndex === i ? "text-chalk/50" : "text-mid"}`}>
                  {f.grams} g
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 02 — les bacs */}
        <section aria-labelledby="pr-fleurs">
          <h2 id="pr-fleurs" className="font-display flex items-baseline gap-3 text-lg text-ink">
            <span className="text-sm text-mid">02</span> Choisis tes fleurs
            <span className="text-xs font-normal text-mid">
              — {isDuo ? "Duo" : fleurs.length === 1 ? "Solo" : "1 ou 2 fleurs"}
            </span>
          </h2>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {products.map((p) => {
              const idx = selected.indexOf(p.slug);
              const isSel = idx >= 0;
              return (
                <button
                  key={p.slug}
                  onClick={() => toggle(p.slug)}
                  aria-pressed={isSel}
                  className={`group relative overflow-hidden rounded-xl border-2 text-left transition-all duration-300 ${
                    isSel ? "border-ink shadow-lg" : "border-transparent hover:border-ink/25"
                  }`}
                >
                  <span className="relative block aspect-[5/3] overflow-hidden bg-fog/40">
                    <Image
                      src={p.images[0]}
                      alt=""
                      fill
                      sizes="140px"
                      placeholder={blurFor(p.images[0]) ? "blur" : "empty"}
                      blurDataURL={blurFor(p.images[0])}
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {isSel && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="font-display absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full text-[10px] text-ink"
                        style={{ background: accentOf(p) }}
                      >
                        {idx + 1}
                      </motion.span>
                    )}
                    {p.indoor && (
                      <span className="absolute left-1.5 top-1.5 rounded-full bg-ink/85 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-lime">
                        +2€
                      </span>
                    )}
                  </span>
                  <span className="block bg-white px-2 py-1.5">
                    <span className="font-display block truncate text-[11px] text-ink">
                      {p.emoji} {p.name}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 03 — le dosage (Duo) */}
        <AnimatePresence>
          {isDuo && (
            <motion.section
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="overflow-hidden"
              aria-labelledby="pr-dose"
            >
              <h2 id="pr-dose" className="font-display flex items-baseline gap-3 text-lg text-ink">
                <span className="text-sm text-mid">03</span> Dose ton mélange
              </h2>
              <div className="mt-4 rounded-2xl border border-ink/8 bg-white p-5">
                <div className="flex justify-between text-xs">
                  <span className="font-display" style={{ color: accentOf(fleurs[0]) }}>
                    {fleurs[0].emoji} {fleurs[0].name} — {ratioA}%
                  </span>
                  <span className="font-display" style={{ color: accentOf(fleurs[1]) }}>
                    {100 - ratioA}% — {fleurs[1].name} {fleurs[1].emoji}
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  step={5}
                  value={ratioA}
                  onChange={(e) => setRatioA(Number(e.target.value))}
                  aria-label={`Part de ${fleurs[0].name} dans le mélange`}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full"
                  style={{
                    background: `linear-gradient(to right, ${accentOf(fleurs[0])} ${ratioA}%, ${accentOf(fleurs[1])} ${ratioA}%)`,
                    accentColor: "#0E0E0C",
                  }}
                />
                <p className="mt-2 text-[10px] text-mid">
                  Fais glisser — le cône se remplit en direct.
                </p>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* 04 — roulage */}
        <section aria-labelledby="pr-roll">
          <h2 id="pr-roll" className="font-display flex items-baseline gap-3 text-lg text-ink">
            <span className="text-sm text-mid">{isDuo ? "04" : "03"}</span> On le roule
          </h2>
          <div className="mt-4">
            <motion.button
              onClick={handleRoll}
              disabled={!fleurs.length || rolling}
              whileTap={{ scale: 0.95 }}
              className={`font-display h-13 w-full rounded-full px-8 text-sm transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                rolled ? "bg-lime text-ink" : "bg-ink text-chalk hover:bg-lime hover:text-ink"
              }`}
            >
              {rolling ? "On roule…" : rolled ? "Roulé ✓" : `Rouler mon pré-roll — ${formatPrice(price)}`}
            </motion.button>
          </div>
          {hasIndoor && (
            <p className="mt-2 text-[10px] text-mid">
              Upgrade Indoor Bio inclus : +{formatPrice(INDOOR_UPGRADE)} — le Bruce Banner se mérite.
            </p>
          )}
          {!fleurs.length && (
            <p className="mt-2 text-[10px] text-mid">Ouvre au moins un bac pour lancer le roulage.</p>
          )}
          <div className="mt-5">
            <TrustRow />
          </div>
        </section>
      </div>
    </div>
  );
}

/* Le pré-roll en scène — SVG fidèle au packshot, à l'échelle du format */
function PreRollVisual({
  format,
  layers,
  price,
  rolling,
}: {
  format: (typeof PREROLLS)[number];
  layers: { color: string; pct: number; name: string; emoji: string }[];
  price: number;
  rolling: boolean;
}) {
  const sizeIndex = PREROLLS.findIndex((p) => p.slug === format.slug);
  const height = 260 + sizeIndex * 45; // Le Shot → Le Grand, à l'échelle

  return (
    <motion.div
      className="relative"
      animate={
        rolling
          ? { rotate: [0, -6, 6, -4, 4, 0], y: [0, -8, 0] }
          : { rotate: 0, y: [0, -6, 0] }
      }
      transition={
        rolling
          ? { duration: 1.3, ease: "easeInOut" }
          : { duration: 4, repeat: Infinity, ease: "easeInOut" }
      }
    >
      <motion.div animate={{ height }} transition={{ duration: 0.5, ease: EASE }}>
        <PreRollSVG
          layers={layers}
          grams={format.grams}
          priceLabel={formatPrice(price)}
          className="h-full w-auto drop-shadow-2xl"
        />
      </motion.div>
    </motion.div>
  );
}

/* ════════════════════════ ATELIER SACHET AU GRAMME ════════════════════════ */

const MAX_SACHET_FLEURS = 10; // les 9 bacs + de la marge pour les arrivages

function distribute(count: number): number[] {
  const base = Math.floor(100 / count);
  const rest = 100 - base * count;
  return Array.from({ length: count }, (_, i) => base + (i < rest ? 1 : 0));
}

function SachetBuilder({ initialFleur }: { initialFleur?: string }) {
  const { add } = useCart();
  const [slots, setSlots] = useState<{ slug: string; percent: number }[]>(() =>
    initialFleur && products.some((p) => p.slug === initialFleur)
      ? [{ slug: initialFleur, percent: 100 }]
      : []
  );
  const [grams, setGrams] = useState(5);
  const [added, setAdded] = useState(false);

  const toggle = (slug: string) => {
    setSlots((prev) => {
      const exists = prev.some((s) => s.slug === slug);
      let next = exists
        ? prev.filter((s) => s.slug !== slug)
        : prev.length >= MAX_SACHET_FLEURS
          ? prev
          : [...prev, { slug, percent: 0 }];
      if (next.length === 0) return [];
      const parts = distribute(next.length);
      next = next.map((s, i) => ({ ...s, percent: parts[i] }));
      return next;
    });
  };

  const nudge = (slug: string, delta: number) => {
    setSlots((prev) => {
      if (prev.length < 2) return prev;
      const me = prev.find((s) => s.slug === slug);
      if (!me) return prev;
      const donor = [...prev.filter((s) => s.slug !== slug)].sort((a, b) => b.percent - a.percent)[0];
      if (delta > 0 && donor.percent - delta < 5) return prev;
      if (delta < 0 && me.percent + delta < 5) return prev;
      return prev.map((s) => {
        if (s.slug === slug) return { ...s, percent: s.percent + delta };
        if (s.slug === donor.slug) return { ...s, percent: s.percent - delta };
        return s;
      });
    });
  };

  const fleurs = slots.map((s) => ({
    slot: s,
    product: products.find((p) => p.slug === s.slug)!,
  }));
  const indoorShare = fleurs.find(({ product }) => product.indoor)?.slot.percent ?? 0;
  const price = sachetPrice(grams, slots.length ? indoorShare : 0);
  const perG = perGramPrice(grams);
  const discount = discountPct(grams);
  const preset = formatName(grams);

  const handleAdd = () => {
    if (!slots.length) return;
    const compo = fleurs
      .map(({ slot, product }) => `${product.name} ${slot.percent}%`)
      .join(" · ");
    add({
      key: `sachet|${grams}g|${slots.map((s) => `${s.slug}:${s.percent}`).sort().join("+")}`,
      name: preset ? `${preset} — blend perso` : `Sachet ${grams} g — blend perso`,
      detail: `Sachet ${grams} g${preset ? ` (${preset})` : ""} — ${compo}`,
      image: "/products/packaging-sachet.webp",
      unitPrice: price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <div className="space-y-9">
        {/* 01 — les bacs */}
        <section aria-labelledby="sa-fleurs">
          <h2 id="sa-fleurs" className="font-display flex items-baseline gap-3 text-xl text-ink">
            <span className="text-sm text-mid">01</span> Choisis tes fleurs
            <span className="text-xs font-normal text-mid">— mélange autant de fleurs que tu veux</span>
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {products.map((p) => {
              const selected = slots.some((s) => s.slug === p.slug);
              return (
                <button
                  key={p.slug}
                  onClick={() => toggle(p.slug)}
                  aria-pressed={selected}
                  className={`group relative overflow-hidden rounded-2xl border-2 text-left transition-all duration-300 ${
                    selected
                      ? "border-ink shadow-[0_12px_30px_-12px_rgba(14,14,12,0.4)]"
                      : "border-transparent hover:border-ink/30"
                  }`}
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-fog/40">
                    <Image
                      src={p.images[0]}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 50vw, 220px"
                      placeholder={blurFor(p.images[0]) ? "blur" : "empty"}
                      blurDataURL={blurFor(p.images[0])}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <AnimatePresence>
                      {selected && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="font-display absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-lime text-sm text-ink"
                        >
                          ✓
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {p.indoor && (
                      <span className="absolute left-2 top-2 rounded-full bg-ink/85 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-lime">
                        Indoor +2€/g
                      </span>
                    )}
                  </span>
                  <span className="block bg-white p-3">
                    <span className="font-display block text-sm text-ink">
                      {p.emoji} {p.name}
                    </span>
                    <span className="text-[10px] text-mid">{p.flavor}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 02 — doser */}
        <AnimatePresence>
          {slots.length >= 2 && (
            <motion.section
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="overflow-hidden"
              aria-labelledby="sa-dose"
            >
              <h2 id="sa-dose" className="font-display flex items-baseline gap-3 text-xl text-ink">
                <span className="text-sm text-mid">02</span> Dose tes proportions
              </h2>
              <div className="mt-5 space-y-3">
                {fleurs.map(({ slot, product }) => {
                  const accent = accentOf(product);
                  return (
                    <div
                      key={slot.slug}
                      className="flex items-center gap-4 rounded-2xl border border-ink/8 bg-white p-4"
                    >
                      <span
                        className="h-9 w-9 shrink-0 rounded-full border-2 border-white shadow"
                        style={{ background: accent }}
                        aria-hidden
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display truncate text-sm text-ink">
                          {product.emoji} {product.name}
                        </p>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-fog">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: accent }}
                            animate={{ width: `${slot.percent}%` }}
                            transition={{ duration: 0.4, ease: EASE }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => nudge(slot.slug, -5)}
                          className="font-display grid h-8 w-8 place-items-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                          aria-label={`Réduire la part de ${product.name}`}
                        >
                          −
                        </button>
                        <span className="font-display w-12 text-center text-base text-ink">
                          {slot.percent}%
                        </span>
                        <button
                          onClick={() => nudge(slot.slug, 5)}
                          className="font-display grid h-8 w-8 place-items-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                          aria-label={`Augmenter la part de ${product.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* 03 — la quantité au gramme */}
        <AnimatePresence>
          {slots.length > 0 && (
            <motion.section
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="overflow-hidden"
              aria-labelledby="sa-grams"
            >
              <h2 id="sa-grams" className="font-display flex items-baseline gap-3 text-xl text-ink">
                <span className="text-sm text-mid">0{slots.length >= 2 ? 3 : 2}</span> Choisis ta
                quantité
                <span className="text-xs font-normal text-mid">— le prix/g baisse jusqu&apos;à 20 g</span>
              </h2>
              <div className="mt-5 rounded-2xl border border-ink/8 bg-white p-6">
                <div className="flex items-baseline justify-between">
                  <p className="font-display text-3xl text-ink">
                    {grams} g
                    {preset && <span className="ml-2 text-sm text-mid">· {preset}</span>}
                  </p>
                  <p className="text-right">
                    <span className="font-display text-lg text-green-deep">
                      {formatPrice(perG)}/g
                    </span>
                    {discount > 0 && (
                      <span className="font-display ml-2 rounded-full bg-lime px-2.5 py-1 text-[10px] text-ink">
                        −{discount}% vs 2 g
                      </span>
                    )}
                  </p>
                </div>
                <input
                  type="range"
                  min={MIN_GRAMS}
                  max={MAX_GRAMS}
                  step={1}
                  value={grams}
                  onChange={(e) => setGrams(Number(e.target.value))}
                  aria-label="Quantité en grammes"
                  className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-fog"
                  style={{
                    background: `linear-gradient(to right, #C8F045 ${((grams - MIN_GRAMS) / (MAX_GRAMS - MIN_GRAMS)) * 100}%, #E0DDD6 ${((grams - MIN_GRAMS) / (MAX_GRAMS - MIN_GRAMS)) * 100}%)`,
                    accentColor: "#0E0E0C",
                  }}
                />
                {/* Presets nomenclature */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    { g: 2, n: "L'Essai" },
                    { g: 5, n: "Ta Recette ⭐" },
                    { g: 10, n: "Le Mois" },
                    { g: 20, n: "Le Stock" },
                  ].map((pr) => (
                    <button
                      key={pr.g}
                      onClick={() => setGrams(pr.g)}
                      aria-pressed={grams === pr.g}
                      className={`rounded-full border px-3.5 py-1.5 text-[10px] transition-all duration-300 ${
                        grams === pr.g
                          ? "border-ink bg-ink text-chalk"
                          : "border-ink/15 text-ink/60 hover:border-ink/40"
                      }`}
                    >
                      {pr.n} · {pr.g} g
                    </button>
                  ))}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* ─── Le sachet, en direct ─── */}
      <aside className="rounded-3xl bg-ink p-7 text-chalk sm:p-8 lg:sticky lg:top-24">
        <h2 className="font-display text-xl">
          Ton sachet<span className="text-lime">.</span>
        </h2>

        {slots.length === 0 ? (
          <p className="mt-4 text-xs leading-relaxed text-chalk/40">
            Ouvre un premier bac — ta recette se dessine ici, et le prix au gramme
            baisse à mesure que tu montes en quantité.
          </p>
        ) : (
          <>
            {/* Le doypack qui se remplit — fidèle au packaging réel */}
            <motion.div
              className="mx-auto mt-6 w-52"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <SachetSVG grams={grams} className="w-full drop-shadow-2xl" />
            </motion.div>

            {/* Barre de composition — écho des blends signature */}
            <div className="mt-6 flex h-2.5 overflow-hidden rounded-full" aria-hidden>
              {fleurs.map(({ slot, product }) => (
                <motion.div
                  key={slot.slug}
                  animate={{ width: `${slot.percent}%` }}
                  transition={{ duration: 0.4, ease: EASE }}
                  style={{ background: accentOf(product) }}
                />
              ))}
            </div>

            <ul className="mt-4 space-y-2">
              {fleurs.map(({ slot, product }) => (
                <li key={slot.slug} className="flex items-center justify-between text-xs">
                  <span className="text-chalk/70">
                    {product.emoji} {product.name}
                    {product.indoor && <span className="ml-1.5 text-lime">Indoor</span>}
                  </span>
                  <span className="font-display">{slot.percent}%</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-chalk/10 pt-4 text-xs">
              <div className="flex justify-between">
                <span className="text-chalk/50">{grams} g × {formatPrice(perG)}/g</span>
                {indoorShare > 0 && <span className="text-chalk/50">+ indoor {indoorShare}%</span>}
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-chalk/50">Prix</span>
                <motion.span
                  key={price}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  className="font-display text-3xl text-lime"
                >
                  {formatPrice(price)}
                </motion.span>
              </div>
            </div>

            <motion.button
              onClick={handleAdd}
              whileTap={{ scale: 0.96 }}
              className={`font-display mt-5 h-13 w-full rounded-full text-sm transition-colors duration-300 ${
                added ? "bg-chalk text-ink" : "bg-lime text-ink hover:bg-chalk"
              }`}
            >
              {added ? "Dans le panier ✓ — bien composé" : `Ajouter mon sachet — ${formatPrice(price)}`}
            </motion.button>

            <p className="mt-4 text-[10px] leading-relaxed text-chalk/30">
              Pesé, mélangé et scellé à la commande. Entier ou émietté — précise-le en
              note de commande si tu as une préférence.
            </p>
            <div className="mt-4">
              <TrustRow dark />
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
