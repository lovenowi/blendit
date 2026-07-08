import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site blendit.fr — éditeur, hébergement, propriété intellectuelle.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      eyebrow="Les règles du jeu"
      title="Mentions légales"
      sections={[
        {
          heading: "Éditeur du site",
          paragraphs: [
            "Le site blendit.fr est édité par BLENDIT SAS, société par actions simplifiée en cours d'immatriculation au RCS, dont le siège social est situé en France (adresse complète communiquée sur demande et à l'immatriculation définitive).",
            "Directeur de la publication : le président de BLENDIT SAS. Contact : bonjour@blendit.fr.",
          ],
        },
        {
          heading: "Hébergement",
          paragraphs: [
            "Le site est hébergé par un prestataire d'hébergement cloud dont les coordonnées complètes seront renseignées à la mise en production (par exemple Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA).",
          ],
        },
        {
          heading: "Propriété intellectuelle",
          paragraphs: [
            "La marque BLENDIT, le logotype (dont le symbole ∞ dans la contreforme du B), la charte graphique, les textes et l'ensemble des éléments du site sont protégés par le droit de la propriété intellectuelle. Toute reproduction, même partielle, est interdite sans autorisation écrite préalable.",
            "Les photographies de produits sont la propriété de leurs auteurs respectifs (notamment Jungle Grower) et sont utilisées avec autorisation dans le cadre de la distribution de leurs produits.",
          ],
        },
        {
          heading: "Produits réglementés",
          paragraphs: [
            "Les produits vendus sur ce site contiennent du chanvre dont la teneur en THC est inférieure ou égale à 0,3 %, conformément à la réglementation française. La vente est interdite aux mineurs. L'abus de tout produit est dangereux pour la santé.",
          ],
        },
        {
          heading: "Cookies et traceurs",
          paragraphs: [
            "Le site utilise uniquement des stockages techniques nécessaires à son fonctionnement (panier, préférence de vérification d'âge, session). Aucun cookie publicitaire ou de pistage tiers n'est déposé. Voir la Politique de confidentialité pour le détail.",
          ],
        },
      ]}
    />
  );
}
