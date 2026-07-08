import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SignatureCard } from "@/components/shop/SignatureCard";
import { signatures } from "@/lib/content";
import { CTA } from "@/components/ui";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Les 5 Blends Signature — des noms qu'on retient",
  description:
    "Citrus, Exotique, Fumé, Moka, Zeste : cinq blends déjà équilibrés par BLENDIT, prêts à commander pour chaque envie. Dès 4€.",
  alternates: { canonical: "/blends" },
};

export default function BlendsPage() {
  return (
    <>
      <PageHero
        eyebrow="Les signatures"
        title="Pas envie de composer ? Commence par là."
        accent={[5]}
        description="Cinq mélanges déjà équilibrés par nos soins, pour chaque envie : Citrus, Exotique, Fumé, Moka, Zeste. Zéro prise de tête — tu choisis un nom, tu commandes. Dès 4 €."
      />
      <div className="bg-ink pb-16 sm:pb-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {signatures.map((blend, i) => (
              <SignatureCard key={blend.slug} blend={blend} index={i} />
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <div className="rounded-[28px] border border-ink/8 bg-white p-8 text-center sm:p-12">
            <p className="eyebrow justify-center">Et sinon</p>
            <h2 className="font-display mt-3 text-[clamp(24px,3.5vw,40px)] leading-[1.05] text-ink">
              Aucune ne te ressemble ? <span className="text-mid">Compose la tienne.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-mid">
              Les signatures sont nées comme ça : quelqu&apos;un a pointé, dosé, goûté —
              et le nom est resté. La prochaine, c&apos;est peut-être la tienne.
            </p>
            <div className="mt-7 flex justify-center">
              <CTA href="/composer" variant="lime">
                Composer mon blend <span aria-hidden>→</span>
              </CTA>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
