"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { categories } from "@/lib/products";

export function Footer() {
  return (
    <footer className="bg-ink text-chalk">
      {/* Newsletter */}
      <div className="border-b border-chalk/8">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <p className="eyebrow text-chalk/40">La newsletter</p>
            <h2 className="font-display mt-3 text-[clamp(26px,3.6vw,44px)] leading-[1.05]">
              −10 % sur ta <span className="text-lime">première commande.</span>
            </h2>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-chalk/50">
              Abonne-toi et reçois <strong className="text-lime">ton code de −10 %</strong>,
              plus les nouveautés, les éditions limitées et des idées de blends.
              Une fois par mois, jamais plus.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Colonnes */}
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl tracking-[-0.06em]">
            BLEND<span className="text-lime">IT</span>
          </p>
          <p className="mt-4 max-w-[240px] text-[11px] leading-relaxed text-chalk/40">
            Le premier bar à CBD où tu composes ton blend. Fleurs sélectionnées,
            origine affichée, composées sur mesure.
          </p>
          <p className="mt-4 text-[11px] text-lime/70">Composé sur mesure, livré partout en France.</p>
        </div>

        <FooterCol
          title="La boutique"
          links={[
            { href: "/boutique", label: "Les 9 fleurs" },
            { href: "/composer", label: "Composer mon blend" },
            { href: "/blends", label: "Les 5 signatures" },
            { href: "/packs", label: "Les boxes" },
            ...categories.map((c) => ({ href: `/categorie/${c.slug}`, label: c.name })),
          ]}
        />
        <FooterCol
          title="Aide"
          links={[
            { href: "/faq", label: "FAQ" },
            { href: "/livraison", label: "Livraison & retours" },
            { href: "/compte", label: "Mon compte" },
          ]}
        />
        <FooterCol
          title="Les règles"
          links={[
            { href: "/cgv", label: "CGV" },
            { href: "/mentions-legales", label: "Mentions légales" },
            { href: "/confidentialite", label: "Confidentialité" },
          ]}
        />
      </div>

      {/* Bas de page */}
      <div className="border-t border-chalk/8">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-5 py-6 text-[10px] text-chalk/30 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} BLENDIT SAS — France</p>
          <p className="text-center">
            Produits réservés aux majeurs · THC ≤ 0,3 % · Ne se substitue pas à un traitement médical
          </p>
          <p>
            Fleurs cultivées par{" "}
            <a
              href="https://jungle-grower.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-chalk/50"
            >
              Jungle Grower
            </a>{" "}
            & partenaires
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <nav aria-label={title}>
      <p className="text-[10px] uppercase tracking-[0.2em] text-chalk/30">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              className="link-underline text-xs text-chalk/60 transition-colors hover:text-lime"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return done ? (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-lime/30 bg-lime/10 p-6 text-sm text-lime"
    >
      C&apos;est noté. Ton code de bienvenue :{" "}
      <strong className="font-display tracking-wide">BIENVENUE10</strong> (−10 % sur ta
      première commande, à saisir dans le panier). Vérifie tes spams, on ne sait jamais.
    </motion.p>
  ) : (
    <form
      className="flex flex-col gap-3 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes("@")) setDone(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Ton adresse e-mail
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="ton@email.fr"
        className="h-14 flex-1 rounded-full border border-chalk/15 bg-transparent px-6 text-sm text-chalk placeholder:text-chalk/25 focus:border-lime focus:outline-none"
      />
      <button
        type="submit"
        className="font-display group relative h-14 overflow-hidden rounded-full bg-lime px-8 text-sm text-ink"
      >
        <span className="relative z-10 transition-colors duration-300 group-hover:text-lime">
          S&apos;abonner
        </span>
        <span className="absolute inset-0 translate-y-full bg-chalk transition-transform duration-400 ease-out group-hover:translate-y-0 group-hover:bg-ink" />
      </button>
    </form>
  );
}
