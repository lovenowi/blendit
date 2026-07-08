import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  BrandStory,
  ComposerBanner,
  ConceptSteps,
  FamiliesStrip,
  FaqTeaser,
  FeaturedProducts,
  FinalCTA,
  GammeSection,
  KeyNumbers,
  PromoMarquee,
  ReviewsSection,
  SignaturesShowcase,
} from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "BLENDIT — Le premier bar à CBD où tu composes ton blend",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PromoMarquee />
      <ConceptSteps />
      <FeaturedProducts />
      <SignaturesShowcase />
      <GammeSection />
      <KeyNumbers />
      <BrandStory />
      <ComposerBanner />
      <ReviewsSection />
      <FamiliesStrip />
      <FaqTeaser />
      <FinalCTA />
    </>
  );
}
