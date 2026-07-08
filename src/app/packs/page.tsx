import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { BoxCard } from "@/components/shop/PackCard";
import { boxes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Les Boxes — tout inclus, le cadeau parfait",
  description:
    "Box Découverte 15€, Box Soirée 27€, Box Rolling 22€, Box Complète 55€ : les kits BLENDIT tout inclus — fleurs, pré-rolls, matos et guide des blends.",
  alternates: { canonical: "/packs" },
};

export default function BoxesPage() {
  return (
    <>
      <PageHero
        eyebrow="Les boxes"
        title="Tout inclus. Rien à décider."
        accent={[1]}
        description="Quatre boîtes pensées comme des cadeaux — pour les autres ou pour toi. Fleurs, pré-rolls, matos et guide des blends : tu ouvres, c'est prêt."
      />
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {boxes.map((box, i) => (
            <BoxCard key={box.slug} box={box} index={i} />
          ))}
        </div>
      </div>
    </>
  );
}
