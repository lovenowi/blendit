"use client";

import Link from "next/link";
import { PREROLLS, SACHETS, INDOOR_UPGRADE } from "@/lib/products";
import { boxes } from "@/lib/content";
import { formatPrice } from "@/lib/utils";
import { Reveal } from "@/components/motion";

/** Les 3 colonnes de la gamme — la nomenclature du dossier, telle quelle. */
export function GammeColumns() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Reveal>
        <GammeCol
          icon="🌀"
          title="Les Pré-Rolls"
          subtitle="Roulés devant toi · Solo ou Duo"
          href="/composer?mode=preroll"
          cta="Rouler mon pré-roll"
          rows={PREROLLS.map((f) => ({
            name: `${f.name} · ${f.grams} g`,
            detail: `Solo ${formatPrice(f.solo)} · Duo ${formatPrice(f.duo)}`,
            best: f.best,
          }))}
          footnote={`+ Upgrade Indoor Bio (Bruce Banner) : +${formatPrice(INDOOR_UPGRADE)}/roll`}
        />
      </Reveal>
      <Reveal delay={0.08}>
        <GammeCol
          icon="🫙"
          title="Les Sachets"
          subtitle="Au gramme · Mélange jusqu'à 9 fleurs"
          href="/composer?mode=sachet"
          cta="Remplir mon sachet"
          rows={SACHETS.map((s) => ({
            name: `${s.name} · ${s.grams} g`,
            detail: `${formatPrice(s.price)} — ${s.note}`,
            best: s.best,
          }))}
          footnote="Vendu au gramme de 2 à 20 g — le prix/g baisse avec la quantité (jusqu'à −28 %)"
        />
      </Reveal>
      <Reveal delay={0.16}>
        <GammeCol
          icon="📦"
          title="Les Boxes"
          subtitle="Tout inclus · Cadeau parfait"
          href="/packs"
          cta="Voir les boxes"
          rows={boxes.map((b) => ({
            name: b.name,
            detail: `${formatPrice(b.price)} — ${b.tagline}`,
            best: b.best,
          }))}
        />
      </Reveal>
    </div>
  );
}

function GammeCol({
  icon,
  title,
  subtitle,
  rows,
  footnote,
  href,
  cta,
}: {
  icon: string;
  title: string;
  subtitle: string;
  rows: { name: string; detail: string; best?: boolean }[];
  footnote?: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-ink/8 bg-white p-6 sm:p-7">
      <p className="text-2xl" aria-hidden>{icon}</p>
      <h3 className="font-display mt-2 text-xl text-ink">{title}</h3>
      <p className="text-[11px] text-mid">{subtitle}</p>
      <ul className="mt-5 space-y-1.5">
        {rows.map((r) => (
          <li
            key={r.name}
            className={`flex items-baseline justify-between gap-3 rounded-lg px-3 py-2 text-xs ${
              r.best ? "bg-lime/20" : ""
            }`}
          >
            <span className="font-medium text-ink">
              {r.name}
              {r.best && (
                <span className="font-display ml-2 rounded-full bg-lime px-2 py-0.5 text-[8px] uppercase tracking-[0.08em] text-ink">
                  ⭐ N°1
                </span>
              )}
            </span>
            <span className="whitespace-nowrap text-[10px] text-mid">{r.detail}</span>
          </li>
        ))}
      </ul>
      {footnote && <p className="mt-3 rounded-lg bg-chalk px-3 py-2 text-[10px] text-mid">{footnote}</p>}
      <div className="mt-auto pt-5">
        <Link
          href={href}
          className="font-display link-underline text-xs text-ink hover:text-green-deep"
        >
          {cta} →
        </Link>
      </div>
    </div>
  );
}
