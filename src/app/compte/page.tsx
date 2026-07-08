"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { useUser } from "@/lib/auth";
import { useCart } from "@/lib/cart";
import { CTA } from "@/components/ui";
import { EASE } from "@/components/motion";
import { formatPrice } from "@/lib/utils";

export default function ComptePage() {
  const { user, loading, logout } = useUser();
  const { count, subtotal } = useCart();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/connexion");
  }, [loading, user, router]);

  if (loading || !user) return <div className="min-h-[70svh] bg-ink" />;

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-20 pt-32 sm:px-8 sm:pt-36">
      <p className="eyebrow">Ton espace</p>
      <h1 className="font-display mt-3 text-[clamp(32px,5vw,60px)] leading-[1] text-ink">
        Salut, <span className="text-mid">{user.firstname}.</span>
      </h1>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Card delay={0}>
          <p className="eyebrow">Panier en cours</p>
          <p className="font-display mt-3 text-3xl text-ink">
            {count} article{count > 1 ? "s" : ""}
          </p>
          <p className="mt-1 text-xs text-mid">{formatPrice(subtotal)} — prêt quand tu l&apos;es.</p>
          <div className="mt-5">
            <CTA href="/panier" variant="outline">Voir mon panier</CTA>
          </div>
        </Card>

        <Card delay={0.08}>
          <p className="eyebrow">Mes commandes</p>
          <p className="font-display mt-3 text-3xl text-ink">—</p>
          <p className="mt-1 text-xs leading-relaxed text-mid">
            Tes commandes apparaîtront ici, avec leur suivi. La première est
            toujours la plus mémorable.
          </p>
          <div className="mt-5">
            <CTA href="/boutique" variant="outline">Commander</CTA>
          </div>
        </Card>

        <Card delay={0.16}>
          <p className="eyebrow">Mes infos</p>
          <dl className="mt-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <dt className="text-mid">Prénom</dt>
              <dd className="text-ink">{user.firstname}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mid">E-mail</dt>
              <dd className="text-ink">{user.email}</dd>
            </div>
          </dl>
          <button
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="link-underline mt-6 text-[11px] text-mid transition-colors hover:text-ink"
          >
            Me déconnecter
          </button>
        </Card>
      </div>

      <div className="mt-10 rounded-3xl bg-ink p-8 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl text-chalk">
              La carte fidélité arrive <span className="text-lime">bientôt.</span>
            </p>
            <p className="mt-2 max-w-md text-xs text-chalk/50">
              Une commande = des points. Assez de points = un blend offert.
              Elle existera aussi dans Apple Wallet — on est comme ça.
            </p>
          </div>
          <a
            href="mailto:bonjour@blendit.fr"
            className="font-display rounded-full border border-chalk/20 px-6 py-3 text-xs text-chalk transition-colors hover:border-lime hover:text-lime"
          >
            Être prévenu·e
          </a>
        </div>
      </div>
    </div>
  );
}

function Card({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: EASE }}
      className="rounded-3xl border border-ink/8 bg-white p-7"
    >
      {children}
    </motion.div>
  );
}
