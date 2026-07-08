"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart";
import { categories } from "@/lib/products";
import { EASE } from "./motion";

const NAV = [
  { href: "/boutique", label: "Boutique" },
  { href: "/composer", label: "Composer" },
  { href: "/blends", label: "Signatures" },
  { href: "/packs", label: "Boxes" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, pulse } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme le menu à chaque navigation
  useEffect(() => setOpen(false), [pathname]);

  // Bloque le scroll derrière le menu
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Barre citron 2px — la signature, toujours en haut */}
      <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-lime" />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "bg-ink/90 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-display text-xl tracking-[-0.06em] text-chalk"
            aria-label="BLENDIT — accueil"
          >
            BLEND<span className="text-lime">IT</span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
            {NAV.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`link-underline text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  pathname.startsWith(item.href) ? "text-lime" : "text-chalk/60 hover:text-chalk"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/composer"
              className="font-display hidden rounded-full bg-lime px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-ink transition-transform hover:scale-105 active:scale-95 md:block"
            >
              Composer
            </Link>
            <Link
              href="/connexion"
              className="hidden rounded-full border border-chalk/15 px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-chalk/70 transition-colors hover:border-lime hover:text-lime sm:block"
            >
              Compte
            </Link>

            <Link
              href="/panier"
              className="group relative flex items-center gap-2 rounded-full bg-chalk px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-lime"
              aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`}
            >
              Panier
              <motion.span
                key={pulse}
                initial={pulse > 0 ? { scale: 1.6 } : false}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
                className="font-display grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] text-lime"
              >
                {count}
              </motion.span>
            </Link>

            <button
              onClick={() => setOpen(!open)}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-chalk/15 transition-colors hover:border-lime"
              aria-expanded={open}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              <span
                className={`absolute h-[1.5px] w-4 bg-chalk transition-all duration-300 ${
                  open ? "rotate-45" : "-translate-y-[3.5px]"
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-4 bg-chalk transition-all duration-300 ${
                  open ? "-rotate-45" : "translate-y-[3.5px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* ─── Menu fullscreen ─── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-ink"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="mx-auto flex h-full max-w-[1400px] flex-col justify-between px-5 pb-8 pt-28 sm:px-8 lg:flex-row lg:items-center lg:pt-20">
              <nav className="flex flex-col gap-1" aria-label="Menu">
                {NAV.map((item, i) => (
                  <div key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "110%", transition: { duration: 0.3 } }}
                      transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        className="font-display group flex items-baseline gap-4 text-[clamp(34px,6.5vw,64px)] leading-[1.12] text-chalk transition-colors hover:text-lime"
                      >
                        <span className="text-[11px] tracking-[0.2em] text-chalk/30 group-hover:text-lime/60">
                          0{i + 1}
                        </span>
                        {item.label}
                      </Link>
                    </motion.div>
                  </div>
                ))}
              </nav>

              <motion.div
                className="mt-10 lg:mt-0 lg:w-[380px]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
              >
                <p className="eyebrow text-chalk/40">Les familles de goût</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categorie/${cat.slug}`}
                      className="group relative overflow-hidden rounded-xl border border-chalk/10 p-4 transition-colors hover:border-lime/50"
                    >
                      <Image
                        src={cat.image}
                        alt=""
                        fill
                        sizes="200px"
                        className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-20"
                      />
                      <p className="font-display relative text-sm text-chalk group-hover:text-lime">
                        {cat.emoji} {cat.shortName}
                      </p>
                      <p className="relative mt-1 line-clamp-1 text-[10px] text-chalk/40">
                        {cat.tagline}
                      </p>
                    </Link>
                  ))}
                </div>
                <p className="mt-8 text-[11px] leading-relaxed text-chalk/30">
                  Le premier bar à CBD où tu composes ton blend.
                  <br />
                  <span className="text-lime/60">Composé sur mesure, livré partout en France.</span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
