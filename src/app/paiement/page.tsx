"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { useCart } from "@/lib/cart";
import { track } from "@/lib/analytics";
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_HOME,
  SHIPPING_RELAY,
  formatPrice,
} from "@/lib/utils";
import { EASE } from "@/components/motion";

type Delivery = "relais" | "domicile";

export default function PaiementPage() {
  const { items, subtotal, discount, promoCode, total: cartTotal, clear, count } = useCart();
  const router = useRouter();
  const [delivery, setDelivery] = useState<Delivery>("relais");
  const [processing, setProcessing] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);

  const shippingBase = delivery === "relais" ? SHIPPING_RELAY : SHIPPING_HOME;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : shippingBase;
  const total = cartTotal + shipping;

  // Le panier s'hydrate après le mount : on attend le premier count > 0
  const checkoutTracked = useRef(false);
  useEffect(() => {
    if (count > 0 && !checkoutTracked.current) {
      checkoutTracked.current = true;
      track("begin_checkout", { value: total, coupon: promoCode ?? undefined });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  // Repli démo (quand Stripe n'est pas configuré) : on simule la commande.
  const runDemo = (amount: number, orderNumber: string) => {
    try {
      sessionStorage.setItem(
        "blendit-last-order",
        JSON.stringify({ total: amount, count, number: orderNumber })
      );
    } catch {
      /* noop */
    }
    clear();
    router.push("/confirmation");
  };

  // Lance le paiement : le serveur recalcule les prix et crée la session Stripe.
  const completeOrder = async () => {
    if (processing || count === 0) return;
    setProcessing(true);
    setPayError(null);
    track("purchase", { value: total, coupon: promoCode ?? undefined, shipping });
    const val = (id: string) =>
      (document.getElementById(id) as HTMLInputElement | null)?.value?.trim() || undefined;
    const customer = {
      name: [val("field-firstname"), val("field-lastname")].filter(Boolean).join(" ") || undefined,
      email: val("field-email"),
      phone: val("field-phone"),
      address: val("field-address"),
      zip: val("field-zip"),
      city: val("field-city"),
      country: "FR",
    };
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ key: i.key, quantity: i.quantity })),
          delivery,
          promo: promoCode,
          customer,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Paiement indisponible.");
      if (data.url) {
        window.location.href = data.url as string; // redirection Stripe Checkout
        return;
      }
      // Repli démo
      runDemo(data.total ?? total, data.orderNumber ?? `BL-${Math.floor(100000 + Math.random() * 900000)}`);
    } catch (err) {
      setPayError(err instanceof Error ? err.message : "Paiement indisponible.");
      setProcessing(false);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    completeOrder();
  };

  if (count === 0 && !processing) {
    return (
      <div className="mx-auto max-w-lg px-5 pb-24 pt-40 text-center">
        <h1 className="font-display text-3xl text-ink">Rien à payer.</h1>
        <p className="mt-3 text-xs text-mid">
          Ton panier est vide — le paiement attendra que ton goût ait parlé.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-20 pt-32 sm:px-8 sm:pt-36">
      <p className="eyebrow">Étape finale</p>
      <h1 className="font-display mt-3 text-[clamp(32px,5vw,60px)] leading-[1] text-ink">
        Paiement. <span className="text-mid">Sans surprise.</span>
      </h1>
      <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[11px] text-mid">
        <span aria-hidden>👤</span> Commande en invité — aucun compte requis, aucune inscription forcée
      </p>

      <form onSubmit={submit} className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <div className="space-y-8">
          {/* Paiement express — 1 clic, livraison point relais par défaut */}
          <div className="rounded-3xl border border-ink/8 bg-white p-6 sm:p-8">
            <p className="font-display text-sm text-ink">⚡ Paiement express</p>
            <p className="mt-1 text-[11px] text-mid">
              Un clic, adresse et carte récupérées par ton wallet. Livraison point relais par défaut.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={completeOrder}
                disabled={processing}
                className="font-display flex h-13 items-center justify-center gap-1.5 rounded-full bg-ink text-base text-white transition-transform hover:scale-[1.01] active:scale-95 disabled:opacity-60"
                aria-label="Payer avec Apple Pay"
              >
                <span aria-hidden></span> Pay
              </button>
              <button
                type="button"
                onClick={completeOrder}
                disabled={processing}
                className="font-display flex h-13 items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-white text-base text-ink transition-transform hover:scale-[1.01] active:scale-95 disabled:opacity-60"
                aria-label="Payer avec Google Pay"
              >
                <span className="font-bold" aria-hidden>G</span> Pay
              </button>
            </div>
            <div className="mt-5 flex items-center gap-3" aria-hidden>
              <span className="h-px flex-1 bg-ink/8" />
              <span className="text-[10px] uppercase tracking-[0.15em] text-mid">ou par carte</span>
              <span className="h-px flex-1 bg-ink/8" />
            </div>
          </div>
          {/* Coordonnées */}
          <Fieldset legend="01 — Tes coordonnées">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Prénom" name="firstname" autoComplete="given-name" required />
              <Input label="Nom" name="lastname" autoComplete="family-name" required />
              <Input label="E-mail" name="email" type="email" autoComplete="email" required className="sm:col-span-2" />
              <Input label="Téléphone" name="phone" type="tel" autoComplete="tel" className="sm:col-span-2" />
            </div>
          </Fieldset>

          {/* Livraison */}
          <Fieldset legend="02 — La livraison">
            <div className="grid gap-3 sm:grid-cols-2">
              <DeliveryOption
                active={delivery === "relais"}
                onClick={() => setDelivery("relais")}
                title="Point relais"
                detail="48–72 h · réseau national"
                price={subtotal >= FREE_SHIPPING_THRESHOLD ? "Offerte" : formatPrice(SHIPPING_RELAY)}
              />
              <DeliveryOption
                active={delivery === "domicile"}
                onClick={() => setDelivery("domicile")}
                title="À domicile"
                detail="48 h · remise contre signature"
                price={subtotal >= FREE_SHIPPING_THRESHOLD ? "Offerte" : formatPrice(SHIPPING_HOME)}
              />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-[2fr_1fr]">
              <Input label="Adresse" name="address" autoComplete="street-address" required />
              <Input label="Code postal" name="zip" autoComplete="postal-code" required />
              <Input label="Ville" name="city" autoComplete="address-level2" required className="sm:col-span-2" />
            </div>
          </Fieldset>

          {/* Paiement */}
          <Fieldset legend="03 — Le paiement">
            <div className="grid gap-4">
              <Input label="Numéro de carte" name="card" inputMode="numeric" placeholder="4242 4242 4242 4242" required />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Expiration" name="exp" placeholder="MM/AA" required />
                <Input label="CVC" name="cvc" inputMode="numeric" placeholder="123" required />
              </div>
            </div>
            <p className="mt-4 text-[10px] leading-relaxed text-mid">
              Démo — aucune carte n&apos;est débitée. En production, ce formulaire est
              remplacé par un module de paiement certifié (les données ne transitent
              jamais par nos serveurs).
            </p>
          </Fieldset>
        </div>

        {/* Récap */}
        <aside className="rounded-3xl bg-ink p-7 text-chalk sm:p-8 lg:sticky lg:top-24">
          <h2 className="font-display text-xl">Ta commande</h2>
          <ul className="mt-5 space-y-3 border-b border-chalk/10 pb-5">
            {items.map((i) => (
              <li key={i.key} className="flex items-center gap-3 text-xs">
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                  <Image src={i.image} alt="" fill sizes="44px" className="object-cover" />
                </span>
                <span className="flex-1">
                  {i.name} × {i.quantity}
                </span>
                <span className="font-display">{formatPrice(i.unitPrice * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 text-xs">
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
              <dt className="text-chalk/50">Livraison</dt>
              <dd>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-chalk/50">Livraison estimée</dt>
              <dd className="text-lime">sous 48–72 h</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-chalk/50">Retours</dt>
              <dd>14 jours (produits scellés)</dd>
            </div>
            <div className="flex justify-between pt-3 text-base">
              <dt className="font-display">Total TTC</dt>
              <dd className="font-display text-lime">{formatPrice(total)}</dd>
            </div>
          </dl>

          <motion.button
            type="submit"
            disabled={processing}
            whileTap={{ scale: 0.97 }}
            className="font-display mt-7 flex h-13 w-full items-center justify-center gap-3 rounded-full bg-lime text-sm text-ink transition-opacity disabled:opacity-70"
          >
            {processing ? (
              <>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="h-4 w-4 rounded-full border-2 border-ink/30 border-t-ink"
                />
                Paiement en cours…
              </>
            ) : (
              <>Payer {formatPrice(total)}</>
            )}
          </motion.button>

          {payError && (
            <p className="mt-3 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-center text-[11px] text-red-300">
              {payError}
            </p>
          )}

          <p className="mt-5 text-center text-[10px] text-chalk/30">
            🔒 Paiement sécurisé par Stripe · Visa, Mastercard, CB, Apple Pay
          </p>
        </aside>
      </form>
    </div>
  );
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <motion.fieldset
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: EASE }}
      className="rounded-3xl border border-ink/8 bg-white p-6 sm:p-8"
    >
      <legend className="sr-only">{legend}</legend>
      <p className="font-display text-sm text-ink">{legend}</p>
      <div className="mt-5">{children}</div>
    </motion.fieldset>
  );
}

function Input({
  label,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; className?: string }) {
  const id = `field-${props.name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[10px] uppercase tracking-[0.15em] text-mid">
        {label}
        {props.required && <span className="text-ink"> *</span>}
      </label>
      <input
        id={id}
        {...props}
        className="mt-1.5 h-12 w-full rounded-xl border border-ink/12 bg-chalk/50 px-4 text-sm text-ink placeholder:text-mid/50 focus:border-ink focus:outline-none"
      />
    </div>
  );
}

function DeliveryOption({
  active,
  onClick,
  title,
  detail,
  price,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  detail: string;
  price: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
        active ? "border-ink bg-ink text-chalk" : "border-ink/12 hover:border-ink/40"
      }`}
    >
      <span className="flex items-center justify-between">
        <span className="font-display text-sm">{title}</span>
        <span className={`font-display text-xs ${active ? "text-lime" : "text-ink"}`}>{price}</span>
      </span>
      <span className={`mt-1 block text-[11px] ${active ? "text-chalk/50" : "text-mid"}`}>{detail}</span>
    </button>
  );
}
