import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GammeColumns } from "@/components/shop/GammeColumns";
import { SignatureCard } from "@/components/shop/SignatureCard";
import { Marquee, SectionHead, CTA } from "@/components/ui";
import { signatures } from "@/lib/content";

export const metadata: Metadata = {
  title: "Les incontournables — ce que tout le monde prend",
  description:
    "Le Simple à 7€, Ta Recette à 18€, la Box Soirée à 27€ : les best-sellers BLENDIT et les blends signature dès 4€. Idéal pour une première commande.",
  alternates: { canonical: "/promotions" },
};

export default function IncontournablesPage() {
  const top = signatures.filter((s) => ["citrus", "zeste"].includes(s.slug));
  return (
    <>
      <PageHero
        eyebrow="Les incontournables"
        title="Les valeurs sûres."
        accent={[1]}
        description="Tu hésites ? Commence par nos best-sellers : les formats les plus commandés et les blends qui plaisent à tous les coups, dès 4 €. Impossible de se tromper."
      />
      <Marquee
        items={[
          "Le Simple · 1 g — dès 7 €",
          "Ta Recette · 5 g — 18 €",
          "Box Soirée — 27 €",
          "Blends signature dès 4 €",
          "Livraison offerte dès 60 €",
        ]}
      />
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
        <SectionHead eyebrow="La gamme" title="Les ⭐ de chaque colonne" accent={[1]} />
        <GammeColumns />
      </div>
      <section className="bg-ink py-14 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <SectionHead eyebrow="Dès 4 €" title="Les signatures les plus accessibles" accent={[0]} dark>
            <CTA href="/blends" variant="outline-light">
              Les 5 signatures <span aria-hidden>→</span>
            </CTA>
          </SectionHead>
          <div className="grid gap-5 sm:grid-cols-2 lg:max-w-3xl lg:grid-cols-2">
            {top.map((blend, i) => (
              <SignatureCard key={blend.slug} blend={blend} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
