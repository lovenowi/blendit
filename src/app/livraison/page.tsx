import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Livraison & retours",
  description:
    "Expédition sous 24h ouvrées, livraison 48-72h en France métropolitaine, offerte dès 60€. Colis neutre, retours sous 14 jours sur produits non ouverts.",
  alternates: { canonical: "/livraison" },
};

export default function LivraisonPage() {
  return (
    <LegalPage
      eyebrow="Les règles du jeu"
      title="Livraison & retours"
      intro="Expédié à la main, emballé comme il faut, livré sans que ta boîte aux lettres raconte ta vie."
      sections={[
        {
          heading: "Délais d'expédition",
          paragraphs: [
            "Toute commande passée avant 14 h un jour ouvré part le jour même ; après 14 h, elle part le lendemain ouvré. Chaque commande est préparée à la main dans notre atelier lyonnais — pesée, scellée, contrôlée.",
            "Tu reçois un e-mail avec le numéro de suivi dès que le colis quitte l'atelier.",
          ],
        },
        {
          heading: "Modes et tarifs",
          paragraphs: [
            "Point relais : 4,90 € — livraison en 48 à 72 h dans le réseau national.",
            "Domicile : 6,90 € — livraison en 48 h, remise contre signature.",
            "Livraison offerte dès 60 € d'achat, quel que soit le mode choisi.",
            "Zones desservies : France métropolitaine, Belgique, Luxembourg. La Suisse arrive — la législation y est différente et on préfère faire les choses proprement.",
          ],
        },
        {
          heading: "Discrétion",
          paragraphs: [
            "Colis neutre, sans logo ni mention du contenu. L'expéditeur affiché est « BL Distribution ». Ce que tu commandes ne regarde que toi.",
          ],
        },
        {
          heading: "Retours",
          paragraphs: [
            "Tu disposes de 14 jours après réception pour changer d'avis, conformément au droit de rétractation. Les produits doivent être non ouverts, dans leur scellé d'origine — règle d'hygiène oblige, un sachet ouvert ne peut pas être repris.",
            "Pour lancer un retour : écris-nous via la page contact avec ton numéro de commande. Remboursement sous 14 jours après réception du retour, sur le moyen de paiement d'origine.",
          ],
        },
        {
          heading: "Colis endommagé ou perdu",
          paragraphs: [
            "Si le colis arrive abîmé, refuse-le ou émets des réserves auprès du livreur, puis contacte-nous sous 48 h avec photos. On renvoie ou on rembourse — sans t'envoyer un formulaire de 12 pages.",
          ],
        },
      ]}
    />
  );
}
