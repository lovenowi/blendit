"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CTA } from "@/components/ui";
import { formatPrice } from "@/lib/utils";
import { EASE } from "@/components/motion";
import { useCart } from "@/lib/cart";

interface LastOrder {
  total: number;
  count: number;
  number: string;
}

export default function ConfirmationPage() {
  const [order, setOrder] = useState<LastOrder | null>(null);
  const { clear } = useCart();

  useEffect(() => {
    // Retour de Stripe Checkout : ?paid=1&n=…&t=…&c=…
    const params = new URLSearchParams(window.location.search);
    if (params.get("paid") === "1") {
      const number = params.get("n") ?? "BL-000000";
      const total = Number(params.get("t") ?? 0);
      const count = Number(params.get("c") ?? 0);
      setOrder({ number, total, count });
      clear(); // le paiement a réussi → on vide le panier
      window.history.replaceState({}, "", "/confirmation"); // nettoie l'URL
      return;
    }
    // Repli démo : la commande a été stockée avant la redirection
    try {
      const raw = sessionStorage.getItem("blendit-last-order");
      if (raw) setOrder(JSON.parse(raw) as LastOrder);
    } catch {
      /* noop */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative flex min-h-[90svh] items-center overflow-hidden bg-ink">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/10" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/5" />

      <div className="relative mx-auto w-full max-w-2xl px-5 py-32 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.2 }}
          className="font-display mx-auto grid h-20 w-20 place-items-center rounded-full bg-lime text-3xl text-ink"
          aria-hidden
        >
          ✓
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: EASE }}
          className="font-display mt-8 text-[clamp(32px,6vw,64px)] leading-[1] text-chalk"
        >
          C&apos;est parti. <span className="text-lime">Bien joué.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6, ease: EASE }}
        >
          <p className="mt-4 text-sm text-chalk/50">
            Ta commande est confirmée. On la prépare à la main et elle part sous
            24 h ouvrées, en colis neutre.
          </p>

          {order && (
            <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-chalk/10 bg-ink-2 p-6">
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-chalk/40">Commande</dt>
                  <dd className="font-display text-lime">{order.number}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-chalk/40">Articles</dt>
                  <dd className="text-chalk">{order.count}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-chalk/40">Total réglé</dt>
                  <dd className="font-display text-chalk">{formatPrice(order.total)}</dd>
                </div>
              </dl>
            </div>
          )}

          <p className="mt-6 text-[11px] text-chalk/30">
            Un e-mail de confirmation arrive — vérifie tes spams, on ne sait jamais.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <CTA href="/boutique" variant="lime">Reprendre la dégustation</CTA>
            <CTA href="/compte" variant="outline-light">Suivre ma commande</CTA>
          </div>

          <p className="mt-10 text-[11px] text-chalk/40">
            Une question ?{" "}
            <a href="mailto:bonjour@blendit.fr" className="link-underline text-lime/70">Écris-nous</a> —
            on répond vite, et pas avec un robot.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
