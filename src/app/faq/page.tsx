import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FaqSections } from "@/components/FaqSections";
import { faqItems } from "@/lib/content";
import { jsonLdString } from "@/lib/utils";

export const metadata: Metadata = {
  title: "FAQ — on te répond cash",
  description:
    "Légalité du CBD, origine des fleurs, livraison, retours, différences CBD/CBG/CBN — toutes les réponses aux questions les plus fréquentes.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <PageHero
        eyebrow="Les questions"
        title="Tout ce qu'on nous demande. Sans détour."
        accent={[5]}
        description="Si ta question n'est pas là, écris-nous — on répond vite, et pas avec un robot."
      />
      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <FaqSections />
        <div className="mt-16 rounded-3xl bg-ink p-8 text-center sm:p-10">
          <p className="font-display text-xl text-chalk">
            Toujours pas de réponse ? <span className="text-lime">Ça arrive.</span>
          </p>
          <p className="mx-auto mt-2 max-w-sm text-xs text-chalk/50">
            Écris-nous à bonjour@blendit.fr — un humain de la maison te répond sous 24 h ouvrées.
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href="mailto:bonjour@blendit.fr"
              className="font-display inline-flex h-13 items-center rounded-full bg-lime px-8 text-sm text-ink transition-transform duration-300 hover:scale-[1.02] active:scale-95"
            >
              Nous écrire
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
