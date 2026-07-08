"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart";
import { boxes, signatures } from "@/lib/content";
import { getProduct } from "@/lib/products";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_RELAY, formatPrice } from "@/lib/utils";
import { CTA } from "@/components/ui";
import { EASE } from "@/components/motion";
import { TrustRow } from "@/components/TrustRow";

export default function PanierPage() {
  const { items, subtotal, discount, total, promoCode, applyPromo, removePromo, remove, setQuantity, count, add } =
    useCart();
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState(false);
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingGap = FREE_SHIPPING_THRESHOLD - subtotal;

  const submitCode = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyPromo(codeInput);
    setCodeError(!ok);
    if (ok) setCodeInput("");
  };

  // Cross-sell : la box N°1 + une signature absentes du panier
  const boxSuggestion = boxes.find(
    (b) => b.best && !items.some((i) => i.key === `box-${b.slug}`)
  );
  const blendSuggestion = signatures.find(
    (s) => !items.some((i) => i.key.startsWith(`signature-${s.slug}`))
  );

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-20 pt-32 sm:px-8 sm:pt-36">
      <p className="eyebrow">Ton panier</p>
      <h1 className="font-display mt-3 text-[clamp(32px,5vw,60px)] leading-[1] text-ink">
        {count > 0 ? (
          <>Bien composé. <span className="text-mid">Voyons ça.</span></>
        ) : (
          <>Encore <span className="text-mid">vide.</span></>
        )}
      </h1>

      {count === 0 ? (
        <div className="mt-10 rounded-3xl border border-ink/8 bg-white p-10 text-center sm:p-16">
          <p className="font-display text-xl text-ink">Ton goût attend encore son moment.</p>
          <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-mid">
            9 fleurs, 5 blends signature, un composeur. Il y a forcément une recette pour toi.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <CTA href="/composer" variant="lime">Composer mon blend <span aria-hidden>→</span></CTA>
            <CTA href="/boutique" variant="outline">Voir la boutique</CTA>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          {/* Lignes */}
          <ul className="divide-y divide-ink/8 rounded-3xl border border-ink/8 bg-white px-5 sm:px-7">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.li
                  key={item.key}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex gap-4 py-5 sm:gap-6"
                >
                  <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-fog/40">
                    <Image src={item.image} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-base text-ink">{item.name}</p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-mid">{item.detail}</p>
                      </div>
                      <p className="font-display whitespace-nowrap text-base text-ink">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex h-9 items-center rounded-full border border-ink/12">
                        <button
                          onClick={() => setQuantity(item.key, item.quantity - 1)}
                          className="w-9 text-ink/60 transition-colors hover:text-ink"
                          aria-label="Diminuer"
                        >
                          −
                        </button>
                        <span className="font-display w-6 text-center text-xs">{item.quantity}</span>
                        <button
                          onClick={() => setQuantity(item.key, item.quantity + 1)}
                          className="w-9 text-ink/60 transition-colors hover:text-ink"
                          aria-label="Augmenter"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => remove(item.key)}
                        className="link-underline text-[11px] text-mid transition-colors hover:text-ink"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {/* Récap */}
          <aside className="rounded-3xl bg-ink p-7 text-chalk sm:p-8">
            <h2 className="font-display text-xl">Le récap</h2>

            <div className="mt-5">
              <div className="flex justify-between text-[11px] text-chalk/60">
                <span>
                  {freeShipping
                    ? "Livraison offerte ✓"
                    : `Plus que ${formatPrice(shippingGap)} pour la livraison offerte`}
                </span>
                <span>{formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-chalk/10">
                <motion.div
                  className="h-full rounded-full bg-lime"
                  animate={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              </div>
            </div>

            {/* Code promo */}
            <div className="mt-5 border-t border-chalk/10 pt-5">
              {promoCode ? (
                <div className="flex items-center justify-between rounded-xl border border-lime/40 bg-lime/10 px-4 py-3 text-xs">
                  <span className="text-lime">
                    Code <strong className="font-display">{promoCode}</strong> appliqué
                  </span>
                  <button
                    onClick={removePromo}
                    className="text-chalk/50 transition-colors hover:text-chalk"
                    aria-label="Retirer le code promo"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <form onSubmit={submitCode} className="flex gap-2">
                  <label htmlFor="promo-code" className="sr-only">Code promo</label>
                  <input
                    id="promo-code"
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value);
                      setCodeError(false);
                    }}
                    placeholder="Code promo"
                    className={`h-11 flex-1 rounded-xl border bg-transparent px-4 text-xs uppercase text-chalk placeholder:normal-case placeholder:text-chalk/25 focus:outline-none ${
                      codeError ? "border-red-400/60" : "border-chalk/15 focus:border-lime"
                    }`}
                  />
                  <button
                    type="submit"
                    className="font-display rounded-xl border border-chalk/20 px-4 text-xs text-chalk transition-colors hover:border-lime hover:text-lime"
                  >
                    OK
                  </button>
                </form>
              )}
              {codeError && (
                <p className="mt-2 text-[10px] text-red-300">
                  Ce code ne nous dit rien. (Le bon arrive dans notre newsletter.)
                </p>
              )}
            </div>

            <dl className="mt-5 space-y-3 border-t border-chalk/10 pt-5 text-xs">
              <div className="flex justify-between">
                <dt className="text-chalk/50">Sous-total</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-lime">
                  <dt>Remise ({promoCode})</dt>
                  <dd>−{formatPrice(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-chalk/50">Livraison (point relais)</dt>
                <dd>{freeShipping ? "Offerte" : formatPrice(SHIPPING_RELAY)}</dd>
              </div>
              <div className="flex justify-between border-t border-chalk/10 pt-4 text-base">
                <dt className="font-display">Total</dt>
                <dd className="font-display text-lime">
                  {formatPrice(total + (freeShipping ? 0 : SHIPPING_RELAY))}
                </dd>
              </div>
            </dl>

            <div className="mt-7 grid gap-3">
              <CTA href="/paiement" variant="lime">
                Passer au paiement <span aria-hidden>→</span>
              </CTA>
              <Link
                href="/composer"
                className="text-center text-[11px] text-chalk/50 transition-colors hover:text-chalk"
              >
                ← Composer un autre blend
              </Link>
            </div>

            <div className="mt-6">
              <TrustRow dark />
            </div>
          </aside>
        </div>
      )}

      {/* Cross-sell — complète ta commande */}
      {count > 0 && (boxSuggestion || blendSuggestion) && (
        <section className="mt-14" aria-label="Suggestions">
          <p className="eyebrow">Complète ta commande</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {blendSuggestion && (
              <SuggestionCard
                image={getProduct(blendSuggestion.composition[0].productSlug)?.images[0] ?? ""}
                title={blendSuggestion.name}
                detail={`${blendSuggestion.flavorEmoji} ${blendSuggestion.flavor} — pré-roll Le Simple · 1 g`}
                price={blendSuggestion.fromPrice + 3}
                onAdd={() =>
                  add({
                    key: `signature-${blendSuggestion.slug}-le-simple`,
                    name: `${blendSuggestion.name} — Le Simple`,
                    detail: `Pré-roll 1 g · ${blendSuggestion.composition
                      .map((c) => `${getProduct(c.productSlug)?.name} ${c.percent}%`)
                      .join(" · ")}`,
                    image: getProduct(blendSuggestion.composition[0].productSlug)?.images[0] ?? "",
                    unitPrice: blendSuggestion.fromPrice + 3,
                  })
                }
              />
            )}
            {boxSuggestion && (
              <SuggestionCard
                image={boxSuggestion.image}
                title={boxSuggestion.name}
                detail={`📦 ${boxSuggestion.tagline} — le cadeau le plus offert`}
                price={boxSuggestion.price}
                onAdd={() =>
                  add({
                    key: `box-${boxSuggestion.slug}`,
                    name: boxSuggestion.name,
                    detail: boxSuggestion.tagline,
                    image: boxSuggestion.image,
                    unitPrice: boxSuggestion.price,
                  })
                }
              />
            )}
          </div>
        </section>
      )}
    </div>
  );
}

function SuggestionCard({
  image,
  title,
  detail,
  price,
  onAdd,
}: {
  image: string;
  title: string;
  detail: string;
  price: number;
  onAdd: () => void;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-ink/8 bg-white p-4">
      <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-fog/40">
        <Image src={image} alt="" fill sizes="64px" className="object-cover" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-sm text-ink">{title}</p>
        <p className="truncate text-[11px] text-mid">{detail}</p>
      </div>
      <button
        onClick={onAdd}
        className="font-display shrink-0 rounded-full bg-ink px-4 py-2.5 text-[11px] text-chalk transition-colors hover:bg-lime hover:text-ink active:scale-95"
      >
        + {formatPrice(price)}
      </button>
    </div>
  );
}
