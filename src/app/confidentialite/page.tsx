import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment BLENDIT collecte, utilise et protège tes données personnelles. RGPD, droits, conservation — en français clair.",
  alternates: { canonical: "/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <LegalPage
      eyebrow="Les règles du jeu"
      title="Politique de confidentialité"
      intro="Tes données ne sont ni vendues, ni louées, ni « partagées avec nos 847 partenaires ». Voilà exactement ce qu'on collecte, et pourquoi."
      sections={[
        {
          heading: "Responsable de traitement",
          paragraphs: [
            "BLENDIT SAS (France) est responsable du traitement des données collectées sur blendit.fr. Contact : bonjour@blendit.fr.",
          ],
        },
        {
          heading: "Données collectées",
          paragraphs: [
            "Pour traiter une commande : identité (nom, prénom), coordonnées (e-mail, téléphone, adresse de livraison) et historique d'achats. Le paiement est traité par notre prestataire certifié — nous ne voyons jamais tes données bancaires.",
            "Pour la newsletter : ton adresse e-mail, uniquement si tu t'y inscris. Chaque envoi contient un lien de désinscription en un clic.",
            "En navigation : les stockages techniques strictement nécessaires (contenu du panier, confirmation de majorité, préférences de session), conservés dans ton navigateur. Aucun pistage publicitaire.",
          ],
        },
        {
          heading: "Finalités et bases légales",
          paragraphs: [
            "Exécution du contrat : traitement des commandes, livraison, service client, facturation.",
            "Obligation légale : vérification de la majorité, conservation des factures (10 ans), lutte contre la fraude.",
            "Consentement : newsletter et communications marketing — jamais sans ton accord explicite.",
          ],
        },
        {
          heading: "Durées de conservation",
          paragraphs: [
            "Données de compte : tant que le compte est actif, puis 3 ans après la dernière activité. Factures : 10 ans (obligation comptable). E-mail newsletter : jusqu'à ta désinscription.",
          ],
        },
        {
          heading: "Destinataires",
          paragraphs: [
            "Tes données sont accessibles à l'équipe BLENDIT et à nos sous-traitants strictement nécessaires : prestataire de paiement, transporteurs, hébergeur, outil d'e-mailing. Chacun est contractuellement tenu à la confidentialité et à la conformité RGPD. Aucune vente ni location de données, à personne, jamais.",
          ],
        },
        {
          heading: "Tes droits",
          paragraphs: [
            "Conformément au RGPD, tu disposes des droits d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de tes données. Pour les exercer : bonjour@blendit.fr — réponse sous 30 jours maximum.",
            "Si tu estimes que tes droits ne sont pas respectés, tu peux saisir la CNIL (cnil.fr).",
          ],
        },
        {
          heading: "Sécurité",
          paragraphs: [
            "Connexions chiffrées (TLS), accès restreints, prestataire de paiement certifié PCI-DSS, hébergement sécurisé. La sécurité parfaite n'existe pas, mais on prend le sujet au sérieux — comme le reste.",
          ],
        },
      ]}
    />
  );
}
