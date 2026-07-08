import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ShopGrid } from "@/components/shop/ShopGrid";
import { SignatureCard } from "@/components/shop/SignatureCard";
import { GammeColumns } from "@/components/shop/GammeColumns";
import { signatures } from "@/lib/content";
import { CTA, SectionHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "La boutique — nos fleurs CBD",
  description:
    "Les 9 fleurs CBD BLENDIT (AB Bio, Rhône-Alpes), déclinées en pré-rolls, sachets au gramme et boxes, plus les 5 blends signature. Dès 4€.",
  alternates: { canonical: "/boutique" },
};

export default function BoutiquePage() {
  return (
    <>
      <PageHero
        eyebrow="La boutique"
        title="Nos fleurs CBD."
        accent={[0]}
        description="Neuf variétés cultivées en France (AB Bio, Rhône-Alpes), déclinées en pré-rolls, sachets au gramme et boxes. Achète-les seules ou compose ton propre blend."
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <CTA href="/composer" variant="lime">
            Composer mon blend <span aria-hidden>→</span>
          </CTA>
          <CTA href="#fleurs" variant="outline-light">
            Voir les fleurs
          </CTA>
        </div>
      </PageHero>

      {/* La gamme */}
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
        <SectionHead eyebrow="La gamme" title="Choisis le format qui te va." accent={[4]} />
        <GammeColumns />
        <p className="mt-4 text-center text-[11px] text-mid">
          Prêt à fumer, au gramme selon tes envies, ou en box cadeau — à toi de voir.
        </p>
      </section>

      {/* Les signatures */}
      <section className="bg-ink py-14 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <SectionHead eyebrow="Les signatures" title="Nos mélanges prêts à commander" accent={[3]} dark>
            <CTA href="/blends" variant="outline-light">
              Tout voir <span aria-hidden>→</span>
            </CTA>
          </SectionHead>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {signatures.map((blend, i) => (
              <SignatureCard key={blend.slug} blend={blend} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Les 9 fleurs */}
      <section id="fleurs" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20">
        <SectionHead eyebrow="Le catalogue" title="Les 9 fleurs" accent={[2]}>
          <p className="max-w-xs text-[11px] leading-relaxed text-mid">
            Toutes cultivées par Jungle Grower — AB Bio, Rhône-Alpes. Cinq génétiques
            US cultivées en France.
          </p>
        </SectionHead>
        <ShopGrid />
      </section>
    </>
  );
}
