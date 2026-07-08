import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/lib/products";
import type { CategorySlug } from "@/lib/types";
import { PageHero } from "@/components/PageHero";
import { ShopGrid } from "@/components/shop/ShopGrid";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: `${category.name} — famille de goût`,
    description: category.description,
    alternates: { canonical: `/categorie/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <>
      <PageHero
        eyebrow={`La famille ${category.emoji}`}
        title={category.name}
        description={category.description}
      />
      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
        <ShopGrid initialCategory={category.slug as CategorySlug} />
      </div>
    </>
  );
}
