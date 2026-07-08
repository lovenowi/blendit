import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Composer, type ComposerMode } from "@/components/shop/Composer";

export const metadata: Metadata = {
  title: "Composer — roule ton pré-roll, remplis ton sachet",
  description:
    "L'atelier BLENDIT en ligne : roule ton pré-roll sur mesure (Solo ou Duo, 4 tailles) ou compose ton sachet au gramme — jusqu'à 9 fleurs mélangées, prix dégressif de 2 à 20 g.",
  alternates: { canonical: "/composer" },
};

interface Props {
  searchParams: Promise<{ fleur?: string; mode?: string }>;
}

export default async function ComposerPage({ searchParams }: Props) {
  const { fleur, mode } = await searchParams;
  const initialMode: ComposerMode = mode === "sachet" ? "sachet" : "preroll";
  return (
    <>
      <PageHero
        eyebrow="Composer"
        title="Crée ton blend unique."
        accent={[1]}
        description="Choisis tes fleurs, ajuste les doses, donne-lui ton nom : en 2 minutes, tu obtiens un mélange qui n'existe nulle part ailleurs. Pré-roll prêt à fumer ou sachet au gramme — préparé à la main et livré chez toi."
      />
      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
        <Composer initialFleur={fleur} initialMode={initialMode} />
      </div>
    </>
  );
}
