import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Les CGV de la boutique en ligne BLENDIT — commandes, prix, paiement, livraison, rétractation, garanties.",
  alternates: { canonical: "/cgv" },
};

export default function CgvPage() {
  return (
    <LegalPage
      eyebrow="Les règles du jeu"
      title="Conditions générales de vente"
      intro="La version lisible du contrat entre toi et nous. Le juridique peut être clair — la preuve."
      sections={[
        {
          heading: "Objet et champ d'application",
          paragraphs: [
            "Les présentes conditions générales de vente régissent les ventes conclues entre BLENDIT SAS (ci-après « BLENDIT »), société par actions simplifiée immatriculée en France, et toute personne physique majeure effectuant un achat sur le site blendit.fr (ci-après « le client »).",
            "Toute commande implique l'acceptation sans réserve des présentes CGV, accessibles à tout moment sur le site.",
          ],
        },
        {
          heading: "Produits",
          paragraphs: [
            "BLENDIT commercialise des fleurs et produits à base de chanvre dont la teneur en THC est inférieure ou égale à 0,3 %, conformément à la réglementation française en vigueur. Chaque lot est accompagné d'analyses de laboratoire, disponibles sur demande.",
            "Les produits sont réservés aux personnes majeures. Ils ne sont pas des médicaments, ne font l'objet d'aucune allégation thérapeutique et ne se substituent à aucun traitement. Ils sont déconseillés aux femmes enceintes ou allaitantes.",
            "Les photographies des produits proviennent de nos fournisseurs et sont aussi fidèles que possible ; de légères variations d'aspect entre lots peuvent exister — c'est une plante, pas un produit industriel.",
          ],
        },
        {
          heading: "Prix",
          paragraphs: [
            "Les prix sont indiqués en euros, toutes taxes comprises, hors frais de livraison. BLENDIT se réserve le droit de modifier ses prix à tout moment ; les produits sont facturés au tarif en vigueur au moment de la validation de la commande.",
            "Les prix barrés correspondent au prix pratiqué avant promotion sur le même produit et le même format.",
          ],
        },
        {
          heading: "Commande et vérification d'âge",
          paragraphs: [
            "La commande est validée après acceptation du paiement. Un e-mail de confirmation récapitulant la commande est envoyé au client.",
            "En passant commande, le client certifie être majeur. BLENDIT se réserve le droit de demander un justificatif d'identité avant expédition et d'annuler toute commande en cas de doute sur la majorité du client.",
          ],
        },
        {
          heading: "Paiement",
          paragraphs: [
            "Le règlement s'effectue par carte bancaire (Visa, Mastercard, CB), Apple Pay ou Google Pay, via un prestataire de paiement sécurisé certifié PCI-DSS. Les données bancaires ne transitent jamais par les serveurs de BLENDIT.",
            "La commande est expédiée après encaissement effectif du paiement.",
          ],
        },
        {
          heading: "Livraison",
          paragraphs: [
            "Les modalités, délais et tarifs de livraison sont détaillés sur la page Livraison & retours, qui fait partie intégrante des présentes CGV. En cas de retard de livraison supérieur à 7 jours ouvrés, le client peut annuler sa commande et obtenir remboursement intégral.",
          ],
        },
        {
          heading: "Droit de rétractation",
          paragraphs: [
            "Conformément aux articles L221-18 et suivants du Code de la consommation, le client dispose de 14 jours à compter de la réception pour exercer son droit de rétractation, sans avoir à motiver sa décision.",
            "Pour des raisons d'hygiène et de protection de la santé (article L221-28), le droit de rétractation ne peut être exercé que sur les produits non ouverts, dans leur scellé d'origine.",
          ],
        },
        {
          heading: "Garanties et responsabilité",
          paragraphs: [
            "Les produits bénéficient des garanties légales de conformité et des vices cachés. En cas de non-conformité, le client peut obtenir le remplacement ou le remboursement du produit.",
            "BLENDIT ne saurait être tenue responsable d'un usage des produits non conforme aux recommandations figurant sur les fiches produits, ni des conséquences d'une consommation par une personne mineure ou dans un contexte où la législation locale l'interdit.",
          ],
        },
        {
          heading: "Données personnelles",
          paragraphs: [
            "Le traitement des données personnelles du client est décrit dans la Politique de confidentialité, accessible sur le site.",
          ],
        },
        {
          heading: "Droit applicable et litiges",
          paragraphs: [
            "Les présentes CGV sont soumises au droit français. En cas de litige, le client peut recourir gratuitement au médiateur de la consommation dont relève BLENDIT, ou saisir la plateforme européenne de règlement en ligne des litiges. À défaut de résolution amiable, les tribunaux français compétents sont saisis.",
          ],
        },
      ]}
    />
  );
}
