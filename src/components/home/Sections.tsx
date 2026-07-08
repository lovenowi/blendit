"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, getFeaturedProducts, getProduct } from "@/lib/products";
import { reviews, faqItems, signatures } from "@/lib/content";
import { ProductCard } from "@/components/ProductCard";
import { GammeColumns } from "@/components/shop/GammeColumns";
import { Accordion, CTA, Marquee, SectionHead, Stars } from "@/components/ui";
import { Counter, Reveal, EASE } from "@/components/motion";
import { blurFor } from "@/lib/blur-data";
import { formatPrice } from "@/lib/utils";

/* ─────────── Bandeau défilant ─────────── */
export function PromoMarquee() {
  return (
    <Marquee
      items={[
        "Blends composés à la demande — jamais pré-emballés",
        "Livraison offerte dès 60 €",
        "Expédition sous 24 h ouvrées",
        "AB Bio Rhône-Alpes · THC ≤ 0,3 %",
        "Colis neutre, discrétion totale",
        "Pré-rolls roulés main dès 4 €",
      ]}
    />
  );
}

/* ─────────── Le concept en 5 étapes ─────────── */
const STEPS = [
  { n: "01", ico: "🌿", title: "Tes fleurs", desc: "Pioche parmi 9 fleurs bio, classées par famille de goût" },
  { n: "02", ico: "⚖️", title: "Ton dosage", desc: "Ajuste les proportions comme tu veux, en direct" },
  { n: "03", ico: "🌀", title: "Ton format", desc: "Pré-roll prêt à fumer ou sachet, à ta convenance" },
  { n: "04", ico: "📦", title: "On s'en occupe", desc: "Préparé à la main, scellé et expédié sous 24 h" },
  { n: "∞", ico: "🔄", title: "Ta recette", desc: "Enregistrée : recommande ton mélange en un clic" },
];

export function ConceptSteps() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
      <SectionHead eyebrow="Comment ça marche" title="Ton CBD sur mesure, en 2 minutes." accent={[3]}>
        <CTA href="/composer" variant="outline">
          Composer maintenant <span aria-hidden>→</span>
        </CTA>
      </SectionHead>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.07}>
            <div
              className={`h-full rounded-2xl border p-5 text-center transition-shadow duration-500 hover:shadow-[0_20px_50px_-20px_rgba(14,14,12,0.2)] ${
                i === 4 ? "border-lime/60 bg-lime/10" : "border-ink/8 bg-white"
              }`}
            >
              <p
                className="font-display text-3xl text-transparent"
                style={{ WebkitTextStroke: "1.5px #0E0E0C" }}
                aria-hidden
              >
                {s.n}
              </p>
              <p className="mt-2 text-2xl" aria-hidden>{s.ico}</p>
              <h3 className="font-display mt-2 text-base text-ink">{s.title}</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-mid">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─────────── Les bacs vedettes ─────────── */
export function FeaturedProducts() {
  const featured = getFeaturedProducts().slice(0, 4);
  return (
    <section className="bg-white py-20 sm:py-28" id="vedettes">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead eyebrow="Populaires" title="Les fleurs préférées des clients" accent={[4]}>
          <CTA href="/boutique" variant="outline">
            Toutes les fleurs <span aria-hidden>→</span>
          </CTA>
        </SectionHead>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── Les 5 signatures ─────────── */
export function SignaturesShowcase() {
  const [active, setActive] = useState(0);
  const blend = signatures[active];
  const firstProduct = getProduct(blend.composition[0].productSlug);

  return (
    <section className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead eyebrow="Les signatures" title="Pas envie de composer ? On l'a fait pour toi." accent={[5, 6, 7]} dark>
          <CTA href="/blends" variant="outline-light">
            Voir les 5 blends <span aria-hidden>→</span>
          </CTA>
        </SectionHead>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="divide-y divide-chalk/8 border-y border-chalk/8">
            {signatures.map((s, i) => (
              <Link
                key={s.slug}
                href="/blends"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center justify-between gap-4 py-5 sm:py-6"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="text-[11px] tracking-[0.2em] text-chalk/25">0{i + 1}</span>
                  <div>
                    <span
                      className={`font-display text-[clamp(22px,3.4vw,40px)] leading-none transition-colors duration-300 ${
                        active === i ? "text-lime" : "text-chalk"
                      }`}
                    >
                      {s.name}
                    </span>
                    <p className="mt-1 hidden text-[11px] text-chalk/35 sm:block">
                      {s.flavorEmoji} {s.flavor} — dès {formatPrice(s.fromPrice)}
                    </p>
                  </div>
                </div>
                <span
                  className={`font-display grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                    active === i ? "border-lime bg-lime text-ink" : "border-chalk/15 text-chalk/40"
                  }`}
                  aria-hidden
                >
                  →
                </span>
              </Link>
            ))}
          </div>

          {/* Aperçu du blend actif */}
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-3xl lg:block">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={firstProduct?.images[0] ?? "/products/echantillons.webp"}
                  alt={blend.name}
                  fill
                  sizes="(max-width: 1024px) 0px, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 top-0 flex h-2" aria-hidden>
                  {blend.stripe.map((s, i) => (
                    <div key={i} style={{ background: s.color, width: `${s.width}%` }} />
                  ))}
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-display text-2xl text-chalk">{blend.name}</p>
                  <p className="mt-1 text-[11px] text-chalk/60">
                    {blend.composition
                      .map((c) => `${getProduct(c.productSlug)?.name} ${c.percent}%`)
                      .join(" · ")}
                  </p>
                  <p className="font-display mt-2 text-lime">dès {formatPrice(blend.fromPrice)}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── La gamme ─────────── */
export function GammeSection() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
      <SectionHead eyebrow="La gamme" title="Prêt à fumer, au gramme, ou en cadeau." accent={[7]} />
      <GammeColumns />
    </section>
  );
}

/* ─────────── Chiffres clés ─────────── */
export function KeyNumbers() {
  const stats = [
    { value: 9, suffix: "", label: "fleurs bio françaises à mélanger comme tu veux" },
    { value: 2, suffix: " min", label: "pour composer ton blend, depuis ton canapé" },
    { value: 4, suffix: " €", label: "le premier pré-roll — sans minimum de commande" },
    { value: 0.3, suffix: " %", label: "de THC maximum : 100 % légal, analyses fournies", decimals: 1 },
  ];
  return (
    <section className="border-y border-ink/8 bg-white">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-ink/8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.08} className={i >= 2 ? "max-lg:border-t max-lg:border-ink/8" : ""}>
            <div className="p-7 sm:p-10">
              <Counter
                to={s.value}
                suffix={s.suffix}
                decimals={s.decimals ?? 0}
                className="font-display text-[clamp(34px,4.5vw,56px)] leading-none text-ink"
              />
              <p className="mt-3 text-[11px] leading-relaxed text-mid">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─────────── Histoire / manifesto ─────────── */
export function BrandStory() {
  return (
    <section className="mx-auto max-w-[1400px] overflow-x-clip px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">Pourquoi BLENDIT</p>
          <h2 className="font-display mt-3 text-[clamp(28px,4.2vw,52px)] leading-[1.02] text-ink">
            Enfin un CBD qui <span className="text-mid">te ressemble.</span>
          </h2>
          <div className="mt-6 max-w-lg space-y-4 text-[13px] leading-relaxed text-mid">
            <p>
              Marre des sachets standards vendus sur des promesses d&apos;effets ?
              Ici, tu choisis tes fleurs par leur goût — citrus, boisé, tropical, café —
              et tu crées un mélange qui n&apos;appartient qu&apos;à toi.
            </p>
            <p>
              Des fleurs <strong className="text-ink">bio cultivées en France</strong>,
              une <strong className="text-ink">origine affichée</strong> et des
              <strong className="text-ink"> analyses fournies</strong> sur chaque
              variété. Tu sais exactement ce que tu fumes.
            </p>
          </div>
          <div className="mt-8">
            <CTA href="/composer">Composer mon blend <span aria-hidden>→</span></CTA>
          </div>
        </div>

        <div className="relative">
          <Reveal className="relative z-10 mx-auto w-[82%] overflow-hidden rounded-3xl">
            <Image
              src="/360/cherry-x-banana/f00.webp"
              alt="Cherry & Banana — photo produit fond blanc"
              width={900}
              height={900}
              className="h-auto w-full object-cover"
            />
          </Reveal>
          <Reveal delay={0.15} y={50} className="absolute -bottom-8 -left-2 z-20 w-[46%] overflow-hidden rounded-2xl border-4 border-chalk sm:left-6">
            <Image
              src="/360/og-kush/f00.webp"
              alt="OG Kush — photo produit fond blanc"
              width={500}
              height={500}
              className="h-auto w-full object-cover"
            />
          </Reveal>
          <div aria-hidden className="absolute -right-6 -top-6 h-40 w-40 rounded-full border border-lime/40" />
          <div aria-hidden className="absolute -right-14 top-2 h-40 w-40 rounded-full border border-lime/20" />
        </div>
      </div>
    </section>
  );
}

/* ─────────── Bandeau composeur ─────────── */
export function ComposerBanner() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 sm:pb-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-14 sm:px-12 sm:py-20">
          <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-lime/10 blur-[100px]" />
          <div aria-hidden className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/10" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow text-lime">Le composeur</p>
              <h2 className="font-display mt-3 max-w-2xl text-[clamp(26px,4vw,48px)] leading-[1.05] text-chalk">
                Compose ton blend <span className="text-lime">en 2 minutes.</span>
              </h2>
              <p className="mt-4 max-w-md text-xs leading-relaxed text-chalk/50">
                Mélange jusqu&apos;à 9 fleurs, dose à ta façon, donne-lui ton nom.
                Un blend unique, préparé à la main rien que pour toi et livré chez toi.
              </p>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display text-3xl text-lime">dès {formatPrice(4)}</span>
                <span className="text-xs text-chalk/40">Le Shot · 0,5 g · roulé main</span>
              </div>
            </div>
            <CTA href="/composer" variant="lime">
              Composer mon blend <span aria-hidden>→</span>
            </CTA>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ─────────── Avis clients ─────────── */
export function ReviewsSection() {
  const featured = reviews.slice(0, 6);
  const linkFor = (ref: string) => {
    if (getProduct(ref)) return `/produit/${ref}`;
    if (signatures.some((s) => s.slug === ref)) return "/blends";
    return "/packs";
  };
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead eyebrow="Les avis" title="Ce qu'en disent nos clients" accent={[3]} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((r, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl border border-ink/8 bg-chalk p-6 sm:p-7">
                <Stars rating={r.rating} className="text-ink" />
                <blockquote className="mt-4 flex-1">
                  <p className="font-display text-base leading-snug text-ink">« {r.title} »</p>
                  <p className="mt-3 text-xs leading-relaxed text-mid">{r.text}</p>
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-between border-t border-ink/8 pt-4 text-[11px]">
                  <span className="text-ink">{r.author} — {r.city}</span>
                  <Link href={linkFor(r.ref)} className="link-underline text-mid">
                    Voir
                  </Link>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── Familles de goût (menu) ─────────── */
export function FamiliesStrip() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
      <SectionHead eyebrow="Par le goût" title="Trouve ton profil en un coup d'œil." accent={[2]} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, i) => (
          <Reveal key={cat.slug} delay={i * 0.08}>
            <Link
              href={`/categorie/${cat.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-3xl"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                placeholder={blurFor(cat.image) ? "blur" : "empty"}
                blurDataURL={blurFor(cat.image)}
                className="card-img object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <div
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ background: cat.accent }}
                aria-hidden
              />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-2xl" aria-hidden>{cat.emoji}</p>
                <p className="font-display mt-1 text-xl text-chalk group-hover:text-lime">
                  {cat.name}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-chalk/60">{cat.tagline}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─────────── FAQ (extrait) ─────────── */
export function FaqTeaser() {
  const subset = faqItems.slice(0, 5).map((f) => ({ title: f.question, content: f.answer }));
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="font-display mt-3 text-[clamp(28px,4vw,48px)] leading-[1.03] text-ink">
            Tout ce que tu veux <span className="text-mid">savoir.</span>
          </h2>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-mid">
            Légalité, qualité, livraison, retours — les réponses claires, avant même
            de passer commande.
          </p>
          <div className="mt-7">
            <CTA href="/faq" variant="outline">Toute la FAQ <span aria-hidden>→</span></CTA>
          </div>
        </div>
        <Reveal>
          <Accordion items={subset} />
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── CTA final ─────────── */
export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-center sm:py-32">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/10" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/5" />
      <div className="relative mx-auto max-w-3xl px-5">
        <Reveal>
          <p className="eyebrow justify-center text-lime">Pour commencer</p>
          <h2 className="font-display mt-4 text-[clamp(36px,7vw,84px)] leading-[0.98] text-chalk">
            Prêt à créer
            <br />
            <span className="text-lime">le tien ?</span>
          </h2>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <CTA href="/composer" variant="lime">
              Composer mon blend <span aria-hidden>→</span>
            </CTA>
            <CTA href="/blends" variant="outline-light">
              Voir les 5 signatures
            </CTA>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
